/**
 * Trusted server-side script to grant or revoke the `admin: true` Firebase custom claim
 * for an authorized user UID using a Firebase Service Account JSON.
 *
 * Usage (never commit or expose the service account file):
 *   set FIREBASE_SERVICE_ACCOUNT_PATH=C:\secure\service-account.json
 *   node scripts/setAdminClaim.mjs <USER_UID> [true|false]
 */

import crypto from "node:crypto";
import fs from "node:fs";
import { loadProjectEnv } from "./loadEnv.mjs";

loadProjectEnv();

const uid = process.argv[2];
const grantArg = process.argv[3] ?? "true";
const grantAdmin = grantArg !== "false";

const keyPath =
  process.env.FIREBASE_SERVICE_ACCOUNT_PATH || process.env.GOOGLE_APPLICATION_CREDENTIALS;

if (!uid || !keyPath) {
  console.error(
    "Usage: FIREBASE_SERVICE_ACCOUNT_PATH=/path/to/serviceAccount.json node scripts/setAdminClaim.mjs <UID> [true|false]"
  );
  process.exit(1);
}

const serviceAccount = JSON.parse(fs.readFileSync(keyPath, "utf8"));
const { project_id: projectId, client_email: clientEmail, private_key: privateKey } = serviceAccount;

if (!projectId || !clientEmail || !privateKey) {
  console.error("Invalid service account JSON: missing project_id, client_email, or private_key.");
  process.exit(1);
}

function base64Url(input) {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

async function getGoogleAccessToken() {
  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const payload = base64Url(
    JSON.stringify({
      iss: clientEmail,
      scope: "https://www.googleapis.com/auth/identitytoolkit https://www.googleapis.com/auth/cloud-platform",
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    })
  );
  const signingInput = `${header}.${payload}`;
  const signature = crypto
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
      assertion: `${signingInput}.${signature}`,
    }),
  });

  if (!res.ok) {
    throw new Error(`OAuth token request failed (${res.status}): ${await res.text()}`);
  }
  const data = await res.json();
  return data.access_token;
}

async function main() {
  const accessToken = await getGoogleAccessToken();
  const url = `https://identitytoolkit.googleapis.com/v1/projects/${projectId}/accounts:update`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      localId: uid,
      customAttributes: JSON.stringify({ admin: grantAdmin }),
    }),
  });

  if (!response.ok) {
    throw new Error(`IdentityToolkit error (${response.status}): ${await response.text()}`);
  }

  console.log(`Success: custom claim { admin: ${grantAdmin} } applied to UID ${uid} in project ${projectId}.`);
  console.log("Note: The user must refresh their ID token (sign out/in or click 'Re-check Claims') for it to take effect.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
