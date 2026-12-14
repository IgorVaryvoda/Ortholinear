#!/usr/bin/env node
/**
 * Prepares Ortholinear v0.8.0 in App Store Connect:
 * 1. Creates iOS version 0.8.0 (or reuses existing PREPARE_FOR_SUBMISSION version).
 * 2. Updates en-US + all 17 localized listings in docs/listing/*.json (including en-GB, en-CA, en-AU, es-MX)
 *    with Marketing URL pointing to https://www.varyvoda.com/ortholinear/.
 * 3. Uploads newly framed goldie 6.9" iPhone screenshots (new Slot #1 Big Keys + Slot #2 Privacy triad)
 *    across all 18 locales.
 * 4. Creates 3 Custom Product Pages (CPPs) with persona-matched screenshot orderings:
 *    - Ukrainian + English (ukrainian, ukrainian keyboard)
 *    - Private & Offline (private, offline, no full access)
 *    - Ergonomic & Alt-Layouts (colemak, dvorak, workman, ergonomic, custom, layout)
 *
 * Uses built-in Node crypto + fetch (zero dependencies).
 * Usage: node Tools/asc-v080-prep.mjs [--skip-screenshots] [--skip-cpps]
 */
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const APP_ID = "6808996711";
const IAP_ID = "6819696774";
const VERSION_STRING = "0.8.0";
const REPO = "https://github.com/IgorVaryvoda/Ortholinear";
const MARKETING_URL = "https://www.varyvoda.com/ortholinear/";
const KEY_ID = process.env.ASC_KEY_ID;
const ISSUER = process.env.ASC_ISSUER_ID;
if (!KEY_ID || !ISSUER) {
  throw new Error("Set ASC_KEY_ID and ASC_ISSUER_ID environment variables.");
}
const KEY_PATH = process.env.ASC_KEY_PATH || path.join(os.homedir(), `.appstoreconnect/private_keys/AuthKey_${KEY_ID}.p8`);
const KEY_PEM = fs.readFileSync(KEY_PATH, "utf8");

const SKIP_SCREENSHOTS = process.argv.includes("--skip-screenshots");
const SKIP_CPPS = process.argv.includes("--skip-cpps");

function b64url(buf) {
  return Buffer.from(buf).toString("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}

function makeToken() {
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: "ES256", kid: KEY_ID, typ: "JWT" }));
  const payload = b64url(JSON.stringify({ iss: ISSUER, iat: now, exp: now + 600, aud: "appstoreconnect-v1" }));
  const data = `${header}.${payload}`;
  const sig = crypto.sign("sha256", Buffer.from(data), { key: KEY_PEM, dsaEncoding: "ieee-p1363" });
  return `${data}.${b64url(sig)}`;
}

async function asc(method, apiPath, body) {
  const url = apiPath.startsWith("http") ? apiPath : `https://api.appstoreconnect.apple.com${apiPath}`;
  const res = await fetch(url, {
    method,
    headers: {
      Authorization: `Bearer ${makeToken()}`,
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  const json = text ? JSON.parse(text) : {};
  if (!res.ok) {
    throw new Error(`${method} ${apiPath} -> ${res.status}: ${text.slice(0, 600)}`);
  }
  return json;
}

async function byLocale(apiPath) {
  const res = await asc("GET", `${apiPath}?limit=200`);
  return Object.fromEntries(res.data.map((item) => [item.attributes.locale, item.id]));
}

async function upsert(kind, existing, parentRel, parentType, parentId, locale, attributes) {
  if (existing[locale]) {
    await asc("PATCH", `/v1/${kind}/${existing[locale]}`, {
      data: { type: kind, id: existing[locale], attributes },
    });
    return "updated";
  }
  const created = await asc("POST", `/v1/${kind}`, {
    data: {
      type: kind,
      attributes: { locale, ...attributes },
      relationships: { [parentRel]: { data: { type: parentType, id: parentId } } },
    },
  });
  existing[locale] = created.data.id;
  return "created";
}

function parseEnUsFromMarkdown() {
  const md = fs.readFileSync(path.join(ROOT, "docs/APP-STORE.md"), "utf8");
  const grabField = (label) => {
    const m = md.match(new RegExp(`^- ${label}:\\s*(.+)$`, "m"));
    if (!m) throw new Error(`Missing ${label} in docs/APP-STORE.md`);
    return m[1].trim();
  };
  const grabSection = (heading) => {
    const escaped = heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const m = md.match(new RegExp(`## ${escaped}\\n\\n([\\s\\S]*?)(?=\\n## |$)`));
    if (!m) throw new Error(`Missing section ## ${heading} in docs/APP-STORE.md`);
    return m[1].trim();
  };
  return {
    name: grabField("Name"),
    subtitle: grabField("Subtitle"),
    keywords: grabField("Keywords"),
    promotionalText: grabSection("Promotional text"),
    description: grabSection("Description"),
    whatsNew: grabSection("What’s New in 0.8.0"),
    iapName: "Ortholinear Pro",
    iapDescription: "Flicks, colorways, navigation, expansions, layers",
  };
}

async function uploadScreenshotFiles(parentType, parentRel, parentId, displayType, files) {
  const setsRes = await asc("GET", `/v1/${parentType}/${parentId}/appScreenshotSets?limit=50`);
  let shotSet = setsRes.data.find((x) => x.attributes.screenshotDisplayType === displayType)?.id;
  if (shotSet) {
    const existingShots = await asc("GET", `/v1/appScreenshotSets/${shotSet}/appScreenshots?limit=50`);
    for (const old of existingShots.data) {
      await asc("DELETE", `/v1/appScreenshots/${old.id}`);
    }
  } else {
    const created = await asc("POST", "/v1/appScreenshotSets", {
      data: {
        type: "appScreenshotSets",
        attributes: { screenshotDisplayType: displayType },
        relationships: { [parentRel]: { data: { type: parentType, id: parentId } } },
      },
    });
    shotSet = created.data.id;
  }

  for (const file of files) {
    const buf = fs.readFileSync(file);
    const md5 = crypto.createHash("md5").update(buf).digest("hex");
    const reserved = await asc("POST", "/v1/appScreenshots", {
      data: {
        type: "appScreenshots",
        attributes: { fileName: path.basename(file), fileSize: buf.length },
        relationships: { appScreenshotSet: { data: { type: "appScreenshotSets", id: shotSet } } },
      },
    });
    for (const op of reserved.data.attributes.uploadOperations) {
      const chunk = buf.subarray(op.offset, op.offset + op.length);
      const headers = Object.fromEntries(op.requestHeaders.map((h) => [h.name, h.value]));
      const putRes = await fetch(op.url, { method: op.method, headers, body: chunk });
      if (!putRes.ok) throw new Error(`Upload chunk failed for ${path.basename(file)}: ${putRes.status}`);
    }
    await asc("PATCH", `/v1/appScreenshots/${reserved.data.id}`, {
      data: {
        type: "appScreenshots",
        id: reserved.data.id,
        attributes: { uploaded: true, sourceFileChecksum: md5 },
      },
    });
  }
  return files.length;
}

async function ensureVersion() {
  const versions = (await asc("GET", `/v1/apps/${APP_ID}/appStoreVersions?filter[platform]=IOS&limit=10`)).data;
  const editable = new Set(["PREPARE_FOR_SUBMISSION", "DEVELOPER_REJECTED", "REJECTED", "METADATA_REJECTED"]);
  let version = versions.find((v) => editable.has(v.attributes.appStoreState));
  if (!version) {
    console.log(`Creating iOS App Store version ${VERSION_STRING}...`);
    const created = await asc("POST", "/v1/appStoreVersions", {
      data: {
        type: "appStoreVersions",
        attributes: { platform: "IOS", versionString: VERSION_STRING, releaseType: "AFTER_APPROVAL" },
        relationships: { app: { data: { type: "apps", id: APP_ID } } },
      },
    });
    version = created.data;
  } else if (version.attributes.versionString !== VERSION_STRING) {
    console.log(`Updating editable version ${version.attributes.versionString} -> ${VERSION_STRING}...`);
    await asc("PATCH", `/v1/appStoreVersions/${version.id}`, {
      data: { type: "appStoreVersions", id: version.id, attributes: { versionString: VERSION_STRING } },
    });
  }
  console.log(`Using version ${VERSION_STRING} (${version.id}, ${version.attributes.appStoreState})`);
  return version;
}

async function ensureCpps() {
  const existing = (await asc("GET", `/v1/apps/${APP_ID}/appCustomProductPages?limit=50`)).data;
  const byName = Object.fromEntries(existing.map((c) => [c.attributes.name, c]));
  const shotsRoot = path.join(ROOT, "goldie/out/screenshots/iphone-6.9");

  const specs = [
    {
      name: "Ukrainian + English",
      promo: "Ukrainian and English keyboard with big straight-row keys. Hold г for ґ, offline glide typing, no Full Access, no tracking.",
      files: [
        path.join(shotsRoot, "uk/01-type.png"),
        path.join(shotsRoot, "en-US/02-private.png"),
        path.join(shotsRoot, "en-US/06-languages.png"),
        path.join(shotsRoot, "en-US/03-suggest.png"),
        path.join(shotsRoot, "en-US/05-settings.png"),
        path.join(shotsRoot, "en-US/04-themes.png"),
      ],
    },
    {
      name: "Private & Offline",
      promo: "100% offline iPhone & iPad keyboard with No Full Access, zero network requests, zero tracking, and MIT open-source code.",
      files: [
        path.join(shotsRoot, "en-US/02-private.png"),
        path.join(shotsRoot, "en-US/01-type.png"),
        path.join(shotsRoot, "en-US/03-suggest.png"),
        path.join(shotsRoot, "en-US/05-settings.png"),
        path.join(shotsRoot, "en-US/04-themes.png"),
        path.join(shotsRoot, "en-US/06-languages.png"),
      ],
    },
    {
      name: "Ergonomic & Alt-Layouts",
      promo: "Straight ortholinear grid with Colemak, Colemak-DH, Dvorak, Workman, free Layout Workshop, and Pro flicks/keycaps (one-time).",
      files: [
        path.join(shotsRoot, "en-US/04-themes.png"),
        path.join(shotsRoot, "en-US/05-settings.png"),
        path.join(shotsRoot, "en-US/01-type.png"),
        path.join(shotsRoot, "en-US/02-private.png"),
        path.join(shotsRoot, "en-US/06-languages.png"),
        path.join(shotsRoot, "en-US/03-suggest.png"),
      ],
    },
  ];

  const results = [];
  for (const spec of specs) {
    let cpp = byName[spec.name];
    let locId;
    if (!cpp) {
      const created = await asc("POST", "/v1/appCustomProductPages", {
        data: {
          type: "appCustomProductPages",
          attributes: { name: spec.name },
          relationships: {
            app: { data: { type: "apps", id: APP_ID } },
            appCustomProductPageVersions: {
              data: [{ type: "appCustomProductPageVersions", id: "${v1}" }],
            },
          },
        },
        included: [
          {
            type: "appCustomProductPageVersions",
            id: "${v1}",
            relationships: {
              appCustomProductPageLocalizations: {
                data: [{ type: "appCustomProductPageLocalizations", id: "${l1}" }],
              },
            },
          },
          {
            type: "appCustomProductPageLocalizations",
            id: "${l1}",
            attributes: { locale: "en-US", promotionalText: spec.promo },
          },
        ],
      });
      cpp = created.data;
      const versions = (await asc("GET", `/v1/appCustomProductPages/${cpp.id}/appCustomProductPageVersions?limit=10`)).data;
      const locs = (await asc("GET", `/v1/appCustomProductPageVersions/${versions[0].id}/appCustomProductPageLocalizations?limit=10`)).data;
      locId = locs[0].id;
      console.log(`Created CPP "${spec.name}" -> id=${cpp.id} url=${cpp.attributes.url}`);
    } else {
      const versions = (await asc("GET", `/v1/appCustomProductPages/${cpp.id}/appCustomProductPageVersions?limit=10`)).data;
      const locs = (await asc("GET", `/v1/appCustomProductPageVersions/${versions[0].id}/appCustomProductPageLocalizations?limit=10`)).data;
      locId = locs[0].id;
      console.log(`Reusing CPP "${spec.name}" -> id=${cpp.id} url=${cpp.attributes.url}`);
    }
    const existingFiles = spec.files.filter((f) => fs.existsSync(f));
    if (!SKIP_SCREENSHOTS && existingFiles.length) {
      const uploaded = await uploadScreenshotFiles(
        "appCustomProductPageLocalizations",
        "appCustomProductPageLocalization",
        locId,
        "APP_IPHONE_67",
        existingFiles
      );
      console.log(`  uploaded ${uploaded} screenshots to CPP "${spec.name}"`);
    }
    results.push({ name: spec.name, id: cpp.id, url: cpp.attributes.url });
  }
  return results;
}

async function main() {
  const listings = { "en-US": parseEnUsFromMarkdown() };
  const dir = path.join(ROOT, "docs/listing");
  for (const fn of fs.readdirSync(dir).sort()) {
    if (!fn.endsWith(".json")) continue;
    const locale = fn.slice(0, -5);
    listings[locale] = JSON.parse(fs.readFileSync(path.join(dir, fn), "utf8"));
  }

  const version = await ensureVersion();
  const infos = (await asc("GET", `/v1/apps/${APP_ID}/appInfos`)).data;
  const info = infos.find((i) => i.attributes.state !== "READY_FOR_DISTRIBUTION") || infos[0];
  console.log(`Using appInfo ${info.id} (${info.attributes.state})`);

  const infoLocs = await byLocale(`/v1/appInfos/${info.id}/appInfoLocalizations`);
  let versionLocs = await byLocale(`/v1/appStoreVersions/${version.id}/appStoreVersionLocalizations`);
  const iapLocs = await byLocale(`/v2/inAppPurchases/${IAP_ID}/inAppPurchaseLocalizations`);

  for (const [locale, listing] of Object.entries(listings)) {
    const infoAction = await upsert("appInfoLocalizations", infoLocs, "appInfo", "appInfos", info.id, locale, {
      name: listing.name,
      subtitle: listing.subtitle,
      privacyPolicyUrl: `${REPO}/blob/main/PRIVACY.md`,
    });
    versionLocs = await byLocale(`/v1/appStoreVersions/${version.id}/appStoreVersionLocalizations`);
    const verAction = await upsert("appStoreVersionLocalizations", versionLocs, "appStoreVersion", "appStoreVersions", version.id, locale, {
      description: listing.description,
      keywords: listing.keywords,
      promotionalText: listing.promotionalText,
      whatsNew: listing.whatsNew,
      supportUrl: `${REPO}/blob/main/SUPPORT.md`,
      marketingUrl: MARKETING_URL,
    });
    let iapAction = "kept";
    if (!iapLocs[locale] && listing.iapName && listing.iapDescription) {
      iapAction = await upsert("inAppPurchaseLocalizations", iapLocs, "inAppPurchaseV2", "inAppPurchases", IAP_ID, locale, {
        name: listing.iapName,
        description: listing.iapDescription,
      });
    }
    let shotSummary = "";
    if (!SKIP_SCREENSHOTS) {
      const folder = path.join(ROOT, "goldie/out/screenshots/iphone-6.9", locale);
      if (fs.existsSync(folder)) {
        const files = fs.readdirSync(folder).filter((f) => f.endsWith(".png")).sort().map((f) => path.join(folder, f));
        if (files.length) {
          const count = await uploadScreenshotFiles(
            "appStoreVersionLocalizations",
            "appStoreVersionLocalization",
            versionLocs[locale],
            "APP_IPHONE_67",
            files
          );
          shotSummary = `, ${count} iPhone shots`;
        }
      }
    }
    console.log(`  ${locale}: info=${infoAction}, ver=${verAction}, iap=${iapAction}${shotSummary}`);
  }

  if (!SKIP_CPPS) {
    const cpps = await ensureCpps();
    console.log("\n=== CPP Summary ===");
    for (const c of cpps) console.log(`  ${c.name}: ${c.url}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
