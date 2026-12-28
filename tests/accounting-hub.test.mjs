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
      html.replace(
        'href="https://accounting-hub-employee.vercel.app/windows/AccountingHub-Setup.exe"',
        "",
      ),
      /<(form|iframe)\b|\shref="[^"]*\.(exe|msi|zip)|\sdownload(?:\s|=|>)/i,
    );
    for (const [, asset] of html.matchAll(
      /(?:src|href)="\/hub-assets\/([^"]+)"/g,
    ))
      assert.ok(allowed.includes(asset), asset);
  }
  const download = read("download.html");
  assert.match(download, /id="access">/);
  assert.match(download, /3,242,240 位元組/);
  assert.match(download, /1\.1\.2 · Windows x64/);
  assert.match(download, /WebView2 Runtime/);
  assert.match(download, /下一步/);
  assert.match(download, /建立桌面捷徑/);
  assert.match(download, /開始安裝/);
  assert.doesNotMatch(download, /改用預設瀏覽器|以 Edge\s+視窗開啟/);
  assert.ok(
    download.includes(
      "49EC8B7EBEB72F8E5DB643E88945FFB9C2A62C4E49517F8467724CC56C1C61D8",
    ),
  );
  const js = read("download.js");
  const links = [
    ...download.matchAll(/id="(windows|pwa|enrollment)"\s+href="([^"]+)"/g),
  ].map((m) => [m[1], m[2]]);
  assert.deepEqual(links, [
    [
      "windows",
      "https://accounting-hub-employee.vercel.app/windows/AccountingHub-Setup.exe",
    ],
    ["pwa", "https://accounting-hub-employee.vercel.app/"],
    ["enrollment", "https://accounting-hub-employee.vercel.app/activate"],
  ]);
  assert.doesNotMatch(
    download + js,
    /accounting-hub-pilot|E08|試用|Date\.now|Date\.parse|_vercel_share|bypass|[?&]token|location\.(?:search|hash)|fetch\(/i,
  );
  assert.doesNotMatch(js, /https?:|\.href|setAttribute/);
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
