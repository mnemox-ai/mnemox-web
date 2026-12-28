(() => {
  "use strict";

  // One immutable, externally authenticated preview. Never send auth data from this page.
  const release = Object.freeze({
    version: "E08",
    portal: "https://accounting-hub-pilot-e1e9tu56g-source-code.vercel.app/",
    app: "https://accounting-hub-pilot-jawq34nhb-source-code.vercel.app/",
    file: "AccountingHub-E08-Setup.exe",
    end: "2026-12-29T17:42:00+08:00",
  });
  const byId = (id) => document.getElementById(id);
  const types = {
    x64: byId("compat").textContent,
    arm: "目前沒有 ARM64 安裝檔，請使用網頁版。",
    other: "這個平台沒有專用安裝檔。你仍可從瀏覽器開啟工作區。",
    unknown:
      "請在 Windows「設定 → 系統 → 關於」確認系統類型，或直接使用網頁版。",
  };
  const until = Date.parse(release.end);
  const destinations = {
    windows: release.portal + release.file,
    pwa: release.app,
    enrollment: release.portal,
  };
  function render() {
    const active = Date.now() < until;
    const platform = byId("platform").value;
    byId("compat").textContent = types[platform];
    for (const [id, url] of Object.entries(destinations)) {
      const link = byId(id);
      const show = active && (id !== "windows" || platform === "x64");
      if (show) link.href = url;
      else link.removeAttribute("href");
      link.hidden = !show;
    }
    byId("access").hidden = !active;
    byId("fallback").hidden = active;
    byId("choice").textContent = active ? "選擇使用方式" : "本輪試用已結束";
    byId("window").textContent = active
      ? "開放至 2026/12/29 17:42（台灣時間），用量達限時提前結束。"
      : "下載及登入入口已關閉。你仍可瀏覽產品導覽和合成案例。";
  }
  for (const id of Object.keys(destinations)) {
    byId(id).addEventListener("click", (e) => {
      if (Date.now() >= until) {
        e.preventDefault();
        render();
      }
    });
  }
  byId("platform").addEventListener("change", render);
  window.addEventListener("pageshow", render);
  document.addEventListener("visibilitychange", render);
  render();
  if (Date.now() < until)
    window.setTimeout(render, Math.max(1, until - Date.now() + 1));
})();
