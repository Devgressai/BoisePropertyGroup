#!/usr/bin/env node
/**
 * Generates the homepage photographs (2026-12-16 green reskin).
 *
 * These are ILLUSTRATIVE images. The people in them do not exist, the houses
 * are not properties we bought and none is a view of a named place. On the
 * site they carry plain descriptive alt text and no caption, name, title or
 * location. Never caption one as a seller, a member of staff, a purchase or a
 * Boise landmark. See "Reskin, 2026-12-16" in docs/design/REDESIGN-2026-11.md.
 *
 * Output is non-deterministic: every run makes new pictures. Candidates are
 * written to --out (default: a folder outside the repo), reviewed by eye, and
 * the chosen file is copied to public/images/home/ by hand.
 *
 * Usage:
 *   GEMINI_API_KEY=... node scripts/design/generate-home-images.mjs --out /tmp/x [--only hero-couple] [--n 2]
 *
 * `sharp` is resolved from node_modules, where Next installs it.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const args = process.argv.slice(2);
const arg = (k, d) => {
  const i = args.indexOf(k);
  return i >= 0 ? args[i + 1] : d;
};
const OUT = path.resolve(arg("--out", "./.image-candidates"));
const ONLY = arg("--only", "");
const N = Number(arg("--n", "0"));
const KEY = process.env.GEMINI_API_KEY;
const MODELS = ["gemini-3-pro-image", "gemini-3.1-flash-image"];

const NO_TEXT = " No text, no signs, no house numbers, no watermark, no logo anywhere in the frame.";

const IMAGES = [
  {
    name: "hero-couple",
    aspect: "16:9",
    width: 2400,
    quality: 84,
    n: 3,
    prompt:
      "Photorealistic wide lifestyle photograph, tack sharp, natural colour. A happy couple in their late fifties " +
      "stand close together on a bright green front lawn, smiling warmly at the camera, framed from the knees up. " +
      "The man wears a light blue chambray shirt, the woman a soft sage-green sweater. Behind them is a well-kept, " +
      "ordinary single-story ranch-style house from the 1970s with pale cream horizontal siding, white trim, a " +
      "low-pitched grey shingle roof, a small covered front entry and an attached garage, with mature shade trees " +
      "beside it, under a clear bright blue sky. Composition: the couple and the house occupy the right two-thirds " +
      "of the frame, the couple standing at roughly the right third; the left third is open lawn and sky, " +
      "uncluttered, so text can be overlaid there. Bright natural daylight, soft shadows, cheerful and relaxed." +
      NO_TEXT,
  },
  {
    name: "people-kitchen",
    aspect: "4:3",
    width: 1400,
    quality: 82,
    n: 2,
    prompt:
      "Photorealistic candid lifestyle photograph. A cheerful woman in her sixties with short grey hair and her " +
      "adult son in his thirties sit side by side at a bright kitchen table, both smiling and relaxed as they look " +
      "over a few sheets of paper together; two coffee mugs on the table. A sunlit window behind them, white " +
      "cabinets, a green houseplant. Warm natural daylight, shallow depth of field, genuine expressions. The " +
      "papers are turned away so nothing on them can be read." +
      NO_TEXT,
  },
  {
    name: "people-moving",
    aspect: "4:3",
    width: 1400,
    quality: 82,
    n: 2,
    prompt:
      "Photorealistic candid lifestyle photograph on a bright sunny day. A happy couple in their thirties carry " +
      "plain cardboard moving boxes down the front walkway of a modest single-story house, laughing together. She " +
      "is a Latina woman in a green t-shirt and jeans, he wears a grey t-shirt. Green lawn, clear blue sky, a leafy " +
      "tree. Natural light, vivid but realistic colour, genuine joy. The boxes are plain with no printing." +
      NO_TEXT,
  },
  {
    name: "buy-house",
    aspect: "4:3",
    width: 1200,
    quality: 80,
    n: 1,
    prompt:
      "Photorealistic real-estate style exterior photograph of an ordinary older single-story ranch house from the " +
      "1960s: a little dated but tidy, pale yellow lap siding, white trim, a single-car garage, a concrete " +
      "driveway, a mature tree and a mowed front lawn. Bright sunny day, deep blue sky with a few light clouds. " +
      "Eye-level view from the street. No people, no cars." +
      NO_TEXT,
  },
  {
    name: "buy-manufactured",
    aspect: "4:3",
    width: 1200,
    quality: 80,
    n: 1,
    prompt:
      "Photorealistic exterior photograph of a clean double-wide manufactured home on its own grassy lot: light " +
      "grey siding, white skirting, a small wooden front deck with steps, a gravel driveway, a few trees. Bright " +
      "sunny day, blue sky. Eye-level view. No people, no vehicles." +
      NO_TEXT,
  },
  {
    name: "buy-land",
    aspect: "4:3",
    width: 1200,
    quality: 80,
    n: 1,
    prompt:
      "Photorealistic landscape photograph of a vacant, flat, grassy parcel of land at the edge of a town: green " +
      "and golden grass, a simple wire-and-post fence line along one side, a gravel access road, a row of trees in " +
      "the distance. Bright sunny day, big blue sky with a few white clouds. No buildings in the foreground, no " +
      "people, no mountains." +
      NO_TEXT,
  },
  {
    name: "buy-commercial",
    aspect: "4:3",
    width: 1200,
    quality: 80,
    n: 1,
    prompt:
      "Photorealistic exterior photograph of a small two-story garden-style apartment building with eight units: " +
      "tan brick and cream siding, exterior stairs and a walkway with railings, a small empty parking area in " +
      "front and a strip of lawn with a tree. Bright sunny day, blue sky. Eye-level view from the parking area. " +
      "No people, no cars." +
      NO_TEXT,
  },
];

async function generate(model, img) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${KEY}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: img.prompt }] }],
      generationConfig: {
        responseModalities: ["TEXT", "IMAGE"],
        imageConfig: { aspectRatio: img.aspect, imageSize: "2K" },
      },
    }),
  });
  if (!res.ok) throw new Error(`${model} ${res.status}: ${(await res.text()).slice(0, 200)}`);
  const json = await res.json();
  const part = (json.candidates?.[0]?.content?.parts ?? []).find((p) => p.inlineData?.data);
  if (!part) throw new Error(`${model}: no image in response (${JSON.stringify(json).slice(0, 200)})`);
  return Buffer.from(part.inlineData.data, "base64");
}

async function one(img, i) {
  const file = path.join(OUT, `${img.name}-${i + 1}.webp`);
  let lastErr;
  for (const model of MODELS) {
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const raw = await generate(model, img);
        const meta = await sharp(raw).metadata();
        await sharp(raw).resize({ width: img.width, withoutEnlargement: true }).webp({ quality: img.quality }).toFile(file);
        const out = await sharp(file).metadata();
        console.log(`[ok] ${path.basename(file)} ${model} ${meta.width}x${meta.height} -> ${out.width}x${out.height} ${(fs.statSync(file).size / 1024) | 0}KB`);
        return;
      } catch (e) {
        lastErr = e;
        await new Promise((r) => setTimeout(r, 2500 * (attempt + 1)));
      }
    }
  }
  console.error(`[fail] ${img.name}-${i + 1}: ${String(lastErr).slice(0, 300)}`);
}

if (!KEY) {
  console.error("GEMINI_API_KEY is not set.");
  process.exit(1);
}
fs.mkdirSync(OUT, { recursive: true });
const jobs = [];
for (const img of IMAGES) {
  if (ONLY && img.name !== ONLY) continue;
  for (let i = 0; i < (N || img.n); i++) jobs.push(one(img, i));
}
await Promise.all(jobs);
