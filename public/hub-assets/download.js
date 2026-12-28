(() => {
  "use strict";
  const byId = (id) => document.getElementById(id);
  const types = {
    x64: byId("compat").textContent,
    arm: "目前沒有 ARM64 安裝檔，請使用網頁版。",
    other: "這個平台沒有專用安裝檔。你仍可從瀏覽器開啟工作區。",
    unknown:
      "請在 Windows「設定 → 系統 → 關於」確認系統類型，或直接使用網頁版。",
  };

  function render() {
    const platform = byId("platform").value;
    byId("compat").textContent = types[platform];
    byId("windows").hidden = platform !== "x64";
  }
  byId("platform").addEventListener("change", render);
  window.addEventListener("pageshow", render);
  render();
})();
