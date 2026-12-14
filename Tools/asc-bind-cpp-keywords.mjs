#!/usr/bin/env node
/**
 * Binds organic App Store search keywords to Ortholinear's 3 Custom Product Pages.
 * Run this once v0.8.0 is READY_FOR_SALE (Apple validates CPP searchKeywords against
 * the currently live version's en-US keywords field).
 *
 * Usage:
 *   ASC_KEY_ID=... ASC_ISSUER_ID=... node Tools/asc-bind-cpp-keywords.mjs
 */
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const APP_ID = "6808996711";
const KEY_ID = process.env.ASC_KEY_ID;
const ISSUER = process.env.ASC_ISSUER_ID;
if (!KEY_ID || !ISSUER) {
  throw new Error("Set ASC_KEY_ID and ASC_ISSUER_ID environment variables.");
}
const KEY_PATH = process.env.ASC_KEY_PATH || path.join(os.homedir(), `.appstoreconnect/private_keys/AuthKey_${KEY_ID}.p8`);
const KEY_PEM = fs.readFileSync(KEY_PATH, "utf8");

function b64url(b) {
  return Buffer.from(b).toString("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}
function token() {
  const now = Math.floor(Date.now() / 1000);
  const data = `${b64url(JSON.stringify({ alg: "ES256", kid: KEY_ID, typ: "JWT" }))}.${b64url(JSON.stringify({ iss: ISSUER, iat: now, exp: now + 600, aud: "appstoreconnect-v1" }))}`;
  return `${data}.${b64url(crypto.sign("sha256", Buffer.from(data), { key: KEY_PEM, dsaEncoding: "ieee-p1363" }))}`;
}
async function asc(method, p, body) {
  const r = await fetch("https://api.appstoreconnect.apple.com" + p, {
    method,
    headers: { Authorization: `Bearer ${token()}`, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const t = await r.text();
  return { ok: r.ok, status: r.status, json: t ? JSON.parse(t) : {} };
}

const TARGETS = {
  "Ukrainian + English": ["ukrainian"],
  "Private & Offline": ["private", "offline"],
  "Ergonomic & Alt-Layouts": ["colemak", "dvorak", "ergonomic", "custom"],
};

const cpps = await asc("GET", `/v1/apps/${APP_ID}/appCustomProductPages?include=appCustomProductPageVersions&limit=10`);
if (!cpps.ok) throw new Error(JSON.stringify(cpps.json));

for (const cpp of cpps.json.data) {
  const name = cpp.attributes.name;
  const kws = TARGETS[name];
  if (!kws) continue;
  const verId = cpp.relationships.appCustomProductPageVersions.data[0].id;
  const locs = await asc("GET", `/v1/appCustomProductPageVersions/${verId}/appCustomProductPageLocalizations?limit=10`);
  const locId = locs.json.data[0].id;
  const res = await asc("POST", `/v1/appCustomProductPageLocalizations/${locId}/relationships/searchKeywords`, {
    data: kws.map((id) => ({ type: "appKeywords", id })),
  });
  console.log(`${name} (${kws.join(", ")}) -> ${res.status}`, res.ok ? "BOUND" : JSON.stringify(res.json.errors?.[0]?.detail || res.json));
}
