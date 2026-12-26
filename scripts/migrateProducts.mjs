/**
 * Safe, idempotent Firestore migration script for existing `products` documents.
 * Checks for:
 *  - Missing `createdAt`
 *  - Missing or inconsistent `category`
 *  - Missing `searchKeywords`
 *
 * Usage:
 *   set FIREBASE_SERVICE_ACCOUNT_PATH=C:\secure\service-account.json
 *   node scripts/migrateProducts.mjs            (Dry-run + JSON backup)
 *   node scripts/migrateProducts.mjs --apply    (Applies missing fields safely)
 *   node scripts/migrateProducts.mjs --rollback backup-file.json
 */

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { loadProjectEnv } from "./loadEnv.mjs";

loadProjectEnv();

const APPLY = process.argv.includes("--apply");
const ROLLBACK_IDX = process.argv.indexOf("--rollback");
const ROLLBACK_FILE = ROLLBACK_IDX !== -1 ? process.argv[ROLLBACK_IDX + 1] : null;

const keyPath =
  process.env.FIREBASE_SERVICE_ACCOUNT_PATH || process.env.GOOGLE_APPLICATION_CREDENTIALS;

if (!keyPath) {
  console.error("Set FIREBASE_SERVICE_ACCOUNT_PATH=/path/to/service-account.json before running.");
  process.exit(1);
}

const serviceAccount = JSON.parse(fs.readFileSync(keyPath, "utf8"));
const { project_id: projectId, client_email: clientEmail, private_key: privateKey } = serviceAccount;

const CATEGORY_NORMALIZATION = {
  BJP: "बीजेपी",
  Congress: "कांग्रेस",
  RJD: "आरडीजे",
  "JD(U)": "जेडीयू",
  "Samajwadi Party": "Samajwadi Party",
  "समाजवादी पार्टी": "Samajwadi Party",
  "VIP खेस": "VIP Khes",
};

function buildSearchKeywords(fields) {
  const raw = [
    fields.name || "",
    fields.category || "",
    fields.product_category || "",
    fields.description || "",
  ]
    .join(" ")
    .toLowerCase();

  const tokens = raw
    .split(/[\s,./()\-_|:;]+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2);

  return Array.from(new Set(tokens)).slice(0, 40);
}

function base64Url(input) {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

async function getAccessToken() {
  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const payload = base64Url(
    JSON.stringify({
      iss: clientEmail,
      scope: "https://www.googleapis.com/auth/datastore",
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    })
  );
  const signingInput = `${header}.${payload}`;
  const sig = crypto
    .createSign("RSA-SHA256")
    .update(signingInput)
    .sign(privateKey, "base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${signingInput}.${sig}`,
    }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(JSON.stringify(data));
  return data.access_token;
}

function fromFirestoreValue(val) {
  if (!val) return undefined;
  if ("stringValue" in val) return val.stringValue;
  if ("booleanValue" in val) return val.booleanValue;
  if ("timestampValue" in val) return val.timestampValue;
  if ("integerValue" in val) return Number(val.integerValue);
  if ("doubleValue" in val) return Number(val.doubleValue);
  if ("arrayValue" in val) return (val.arrayValue.values || []).map(fromFirestoreValue);
  return undefined;
}

function toFirestoreValue(val) {
  if (typeof val === "string") return { stringValue: val };
  if (typeof val === "boolean") return { booleanValue: val };
  if (Array.isArray(val)) return { arrayValue: { values: val.map(toFirestoreValue) } };
  if (val instanceof Date) return { timestampValue: val.toISOString() };
  return { stringValue: String(val) };
}

async function listAllProducts(token) {
  const docs = [];
  let pageToken = "";
  const baseUrl = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/products`;

  do {
    const url = `${baseUrl}?pageSize=200${pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : ""}`;
    const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
    const data = await res.json();
    if (!res.ok) throw new Error(JSON.stringify(data));
    if (Array.isArray(data.documents)) docs.push(...data.documents);
    pageToken = data.nextPageToken || "";
  } while (pageToken);

  return docs;
}

async function patchDocFields(token, docName, updates) {
  const fieldPaths = Object.keys(updates)
    .map((k) => `updateMask.fieldPaths=${encodeURIComponent(k)}`)
    .join("&");
  const fieldsPayload = {};
  for (const [k, v] of Object.entries(updates)) {
    fieldsPayload[k] = toFirestoreValue(v);
  }
  const url = `https://firestore.googleapis.com/v1/${docName}?${fieldPaths}`;
  const res = await fetch(url, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ fields: fieldsPayload }),
  });
  if (!res.ok) throw new Error(await res.text());
}

async function main() {
  const token = await getAccessToken();

  if (ROLLBACK_FILE) {
    const backup = JSON.parse(fs.readFileSync(ROLLBACK_FILE, "utf8"));
    for (const entry of backup) {
      await patchDocFields(token, entry.name, entry.previousFields);
    }
    console.log(`Rolled back ${backup.length} documents from ${ROLLBACK_FILE}.`);
    return;
  }

  const rawDocs = await listAllProducts(token);
  const plan = [];

  for (const d of rawDocs) {
    const fields = {};
    for (const [k, v] of Object.entries(d.fields || {})) {
      fields[k] = fromFirestoreValue(v);
    }

    const updates = {};
    if (!fields.createdAt) {
      updates.createdAt = new Date(d.createTime || Date.now());
    }
    if (!fields.category) {
      updates.category = "अन्य";
    } else if (CATEGORY_NORMALIZATION[fields.category] && CATEGORY_NORMALIZATION[fields.category] !== fields.category) {
      updates.category = CATEGORY_NORMALIZATION[fields.category];
    }
    if (!Array.isArray(fields.searchKeywords) || fields.searchKeywords.length === 0) {
      updates.searchKeywords = buildSearchKeywords({ ...fields, ...updates });
    }

    if (Object.keys(updates).length > 0) {
      plan.push({
        name: d.name,
        id: path.basename(d.name),
        previousFields: Object.fromEntries(
          Object.keys(updates).map((k) => [k, fields[k] ?? ""])
        ),
        updates,
      });
    }
  }

  console.log(`Scanned ${rawDocs.length} product docs. ${plan.length} docs need migration.`);
  if (plan.length === 0) return;

  const backupFile = `products-migration-backup-${Date.now()}.json`;
  fs.writeFileSync(backupFile, JSON.stringify(plan, null, 2));
  console.log(`Saved rollback backup: ${backupFile}`);

  if (!APPLY) {
    console.log("Dry-run only. Re-run with --apply to write changes.");
    return;
  }

  for (const item of plan) {
    await patchDocFields(token, item.name, item.updates);
  }
  console.log(`Successfully migrated ${plan.length} product documents.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
