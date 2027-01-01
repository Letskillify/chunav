/**
 * Single source of truth for homepage categories, routing slugs,
 * Firestore category values, and Admin Panel selector options.
 */

export const HOME_CATEGORIES = [
  { id: 1, name: "BJP", adminLabel: "BJP (बीजेपी)", icon: "/images/optimized/BJP.webp", slug: "बीजेपी", firebaseValue: "बीजेपी" },
  { id: 2, name: "कांग्रेस", adminLabel: "कांग्रेस", icon: "/images/congress.png", slug: "कांग्रेस", firebaseValue: "कांग्रेस" },
  { id: 8, name: "अन्य पार्टियां", adminLabel: "अन्य पार्टियां (अन्य)", icon: "/images/other_parties.svg", slug: "अन्य", firebaseValue: "अन्य" },
  { id: 3, name: "RJD", adminLabel: "RJD (आरडीजे)", icon: "/images/optimized/Rdj.webp", slug: "आरडीजे-पार्टी", firebaseValue: "आरडीजे" },
  { id: 4, name: "JD(U)", adminLabel: "JD(U) (जेडीयू)", icon: "/images/optimized/jdu.webp", slug: "जेडीयू-पार्टी", firebaseValue: "जेडीयू" },
  { id: 5, name: "LJP", adminLabel: "LJP", icon: "/images/ljp.svg", slug: "LJP", firebaseValue: "LJP" },
  { id: 6, name: "BSP", adminLabel: "BSP", icon: "/images/bsp.svg", slug: "BSP", firebaseValue: "BSP" },
  { id: 7, name: "SP", adminLabel: "SP", icon: "/images/sp.svg", slug: "SP", firebaseValue: "SP" },
  { id: 9, name: "जैन सामग्री", adminLabel: "जैन सामग्री", icon: "/images/optimized/jain.webp", slug: "जैन-सामग्री", firebaseValue: "जैन" },
  { id: 10, name: "धार्मिक सामग्री", adminLabel: "धार्मिक सामग्री", icon: "/images/optimized/dharmik.webp", slug: "धार्मिक-सामग्री", firebaseValue: "धार्मिक" },
  { id: 11, name: "साड़ियाँ", adminLabel: "साड़ियाँ", icon: "/images/optimized/shadiya.webp", slug: "साड़ियाँ", firebaseValue: "साड़ियाँ" },
  { id: 12, name: "शाल", adminLabel: "शाल", icon: "/images/optimized/shaal.webp", slug: "शाल", firebaseValue: "शाल" },
  { id: 13, name: "टोपी", adminLabel: "टोपी", icon: "/images/optimized/cap.webp", slug: "टोपी", firebaseValue: "टोपी" },
  { id: 14, name: "Samajwadi Party", adminLabel: "Samajwadi Party (समाजवादी पार्टी)", icon: "/images/samajwadi_party.svg", slug: "samajwadi-party", firebaseValue: "Samajwadi Party" },
  { id: 15, name: "VIP Khes", adminLabel: "VIP Khes", icon: "/images/vip_khes.svg", slug: "vip-khes", firebaseValue: "VIP Khes" },
  { id: 16, name: "Shivsena Tir Kaman", adminLabel: "Shivsena Tir Kaman (शिवसेना तीर-कमान)", icon: "/images/shivsena_tir_kaman.png", slug: "shivsena-tir-kaman", firebaseValue: "शिवसेना (तीर-कमान)" },
  { id: 17, name: "Shivsena UBT Mashal", adminLabel: "Shivsena UBT Mashal (शिवसेना UBT)", icon: "/images/shivsena_ubt_mashal.png", slug: "shivsena-ubt-mashal", firebaseValue: "शिवसेना UBT" },
  { id: 18, name: "NCP Ghadi", adminLabel: "NCP Ghadi (NCP घड़ी)", icon: "/images/ncp_ghadi.png", slug: "ncp-ghadi", firebaseValue: "NCP Ghadi" },
  { id: 19, name: "NCP Sharad Pawar Tutari", adminLabel: "NCP Sharad Pawar Tutari (NCP शरद पवार)", icon: "/images/ncp_sharad_tutari.png", slug: "ncp-sharad-pawar-tutari", firebaseValue: "NCP शरद पवार" },
];

export const EXTRA_CATEGORIES = [
  { name: "समारोह", adminLabel: "समारोह", firebaseValue: "समारोह" },
  { name: "तिरंगा", adminLabel: "तिरंगा", firebaseValue: "तिरंगा" },
  { name: "महाराष्ट्र", adminLabel: "महाराष्ट्र", firebaseValue: "महाराष्ट्र" },
];

export const ALL_ADMIN_CATEGORIES = [...HOME_CATEGORIES, ...EXTRA_CATEGORIES];

export const PRODUCT_ITEM_CATEGORIES = [
  "झंडा",
  "बैनर",
  "पोस्टर",
  "स्टिकर",
  "टोपी",
  "टी-शर्ट",
  "बैज",
  "कस्टम प्रिंटिंग",
  "कॉम्बो पैक",
  "अन्य",
];

/**
 * Resolves a route slug or category string to the canonical Firestore category value
 * and any known aliases.
 */
export function resolveCategoryTargets(rawSlug) {
  if (!rawSlug) return [];
  const clean = rawSlug.trim();
  const matchedHome = HOME_CATEGORIES.find(
    (c) => c.slug === clean || c.firebaseValue === clean || c.name === clean
  );

  const legacyAliases = {
    "कांग्रेस-पार्टी": ["कांग्रेस"],
    "Samajwadi Party": ["Samajwadi Party", "समाजवादी पार्टी", "samajwadi-party", "SP"],
    "VIP Khes": ["VIP Khes", "VIP खेस", "vip-khes"],
    "SP": ["SP", "Samajwadi Party", "समाजवादी पार्टी"],
    "जैन": ["जैन", "जैन सामग्री", "जैन-सामग्री"],
    "धार्मिक": ["धार्मिक", "धार्मिक सामग्री", "धार्मिक-सामग्री"],
    "आरडीजे": ["आरडीजे", "RJD", "आरडीजे-पार्टी"],
    "जेडीयू": ["जेडीयू", "JD(U)", "जेडीयू-पार्टी"],
    "बीजेपी": ["बीजेपी", "BJP"],
    "शिवसेना (तीर-कमान)": ["शिवसेना (तीर-कमान)", "Shivsena Tir Kaman", "shivsena-tir-kaman", "तीर-कमान", "शिवसेना"],
    "शिवसेना UBT": ["शिवसेना UBT", "Shivsena UBT Mashal", "shivsena-ubt-mashal", "मशाल"],
    "NCP Ghadi": ["NCP Ghadi", "ncp-ghadi", "NCP घड़ी", "घड़ी"],
    "NCP शरद पवार": ["NCP शरद पवार", "NCP Sharad Pawar Tutari", "ncp-sharad-pawar-tutari", "NCP Sharad Panwar Tutari", "तुतारी"],
  };

  if (matchedHome) {
    return Array.from(
      new Set([
        matchedHome.firebaseValue,
        matchedHome.name,
        matchedHome.slug,
        ...(legacyAliases[matchedHome.firebaseValue] || []),
      ])
    );
  }

  return Array.from(new Set([clean, ...(legacyAliases[clean] || [])]));
}

export function getCategoryDisplayLabel(firebaseValue) {
  if (!firebaseValue) return "सामान्य";
  const match = ALL_ADMIN_CATEGORIES.find(
    (c) => c.firebaseValue === firebaseValue || c.name === firebaseValue || c.slug === firebaseValue
  );
  return match ? match.adminLabel : firebaseValue;
}
