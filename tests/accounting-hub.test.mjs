import { test } from "node:test";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import assert from "node:assert/strict";

const dir = new URL("../public/hub-assets/", import.meta.url);
const read = (file) => readFileSync(new URL(file, dir), "utf8");
const routes = {
  "/accounting-hub": "index.html",
  "/accounting-hub/download": "download.html",
  "/portfolio/accounting-hub": "case.html",
};

test("only public site assets are packaged, never a desktop installer or source workbook", () => {
  const allowed = [
    ...Object.values(routes),
    "app.js",
    "city.js",
    "download.js",
    "icons.js",
    "style.css",
    "city.webp",
    "desktop.ico",
    "mark.svg",
    "mnemox-logo.webp",
    "share.png",
    "workspace.png",
    "tour.mp4",
    "en.woff2",
    "tc.woff2",
    "manrope-OFL.txt",
    "notosanstc-OFL.txt",
  ];
  assert.deepEqual(readdirSync(dir).sort(), allowed.sort());
  for (const [path, file] of Object.entries(routes)) {
    const html = read(file);
    assert.ok(html.includes("https://www.mnemox.ai" + path + '"'));
    assert.ok(html.includes("connect-src 'none'"));
    assert.doesNotMatch(
      html,
      /<(form|iframe)\b|\shref="[^"]*\.(exe|msi|zip)|\sdownload(?:\s|=|>)/i,
    );
    for (const [, asset] of html.matchAll(
      /(?:src|href)="\/hub-assets\/([^"]+)"/g,
    ))
      assert.ok(allowed.includes(asset), asset);
  }
  const download = read("download.html");
  assert.match(download, /id="access" hidden/);
  assert.match(download, /11,552 位元組/);
  assert.ok(
    download.includes(
      "24203E9F3764F451DC3F47EE2D7D4BDEF7E12D8480336310C83766F2F6052CEF",
    ),
  );
  const js = read("download.js");
  assert.deepEqual(js.match(/https:\/\/[^"]+/g), [
    "https://accounting-hub-pilot-e1e9tu56g-source-code.vercel.app/",
    "https://accounting-hub-pilot-jawq34nhb-source-code.vercel.app/",
  ]);
  assert.ok(js.includes('file: "AccountingHub-E08-Setup.exe"'));
  assert.ok(js.includes('end: "2026-12-29T17:42:00+08:00"'));
  assert.doesNotMatch(
    js,
    /_vercel_share|bypass|[?&]token|location\.(?:search|hash)|fetch\(/i,
  );
});

const manifest = new URL(
  "../.next/server/middleware-manifest.json",
  import.meta.url,
);
test(
  "production matcher isolates public pages while retaining dashboard and API coverage",
  { skip: !existsSync(manifest) },
  () => {
    const matchers = JSON.parse(readFileSync(manifest, "utf8")).middleware["/"]
      .matchers;
    const covered = (p) => matchers.some((m) => new RegExp(m.regexp).test(p));
    for (const p of Object.keys(routes)) assert.equal(covered(p), false, p);
    for (const p of [
      "/dashboard",
      "/dashboard/child",
      "/api/pulse",
      "/accounting-hub/private",
      "/portfolio",
    ])
      assert.equal(covered(p), true, p);
    const rewrites = JSON.parse(
      readFileSync(
        new URL("../.next/routes-manifest.json", import.meta.url),
        "utf8",
      ),
    ).rewrites.beforeFiles;
    for (const [path, file] of Object.entries(routes))
      assert.ok(
        rewrites.some(
          (r) => r.source === path && r.destination === "/hub-assets/" + file,
        ),
      );
  },
);
