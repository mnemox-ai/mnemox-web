// Public demonstration only. All records and actions are local, synthetic fixtures.
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const modal = $("dialog"),
  stage = $(".workspace");
const fmt = (n) => n.toLocaleString("en-US");
const symbols = {
  group: "M3 20V4m0 16h18M7 16v-5m5 5V6m5 10V9",
  finance: "M3 5h18v15H3zM3 10h18M8 5v15m5-6h4m-4 3h4",
  agency:
    "M8 17a3 3 0 1 1-3-3h3zm0 0V5l12-2v12m-3-3h3v3a3 3 0 1 1-3-3zM8 9l12-2",
  film: "M3 7h13v12H3zM16 11l5-3v10l-5-3zM6 4h7",
  legal:
    "M12 3v18m-5 0h10M3 6h18M6 6l-4 9h8L6 6m12 0-4 9h8l-4-9M2 15q4 5 8 0m4 0q4 5 8 0",
  hr: "M15 20v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2m10-13a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M17 4q6 3 0 6m0 3q5 0 5 7",
  approve: "M6 4h2m8 0h3v17H5V4h1M9 2h6v5H9zm-1 12 3 3 5-6",
  admin: "M12 2 3 6v6q0 6 9 10 9-4 9-10V6zm-4 10 3 3 5-6",
};
Object.assign(paths, symbols);
const modules = {
  group: [
    "集團經營",
    "原型展示",
    "執行長",
    "集團經營總覽",
    "比較不同公司的收支與損益，切換月份或點進公司查看異常。",
  ],
  finance: [
    "財務會計",
    "隔離試用",
    "會計",
    "會計工作台",
    "確認收件、分期付款與原帳傳票，分別追蹤每一期和整件案件的進度。",
  ],
  agency: [
    "經紀管理",
    "隔離試用",
    "經紀承辦",
    "我的申請與待辦",
    "從演出案送審到分期請款，隨時查看申請進度。藝人檔期與分潤仍在規劃中。",
  ],
  film: [
    "影音製作",
    "規劃中",
    "製片",
    "製作專案",
    "依前製、拍攝及後製管理預算與支出，從專案追到個別製作項目。",
  ],
  legal: [
    "法務用印",
    "隔離試用",
    "法務",
    "法務工作台",
    "核對送審版本，分開保存原合約、用印申請和回傳文件。",
  ],
  hr: [
    "行政人資",
    "規劃中",
    "人資專員",
    "人事與報支",
    "依部門追蹤到職安排、費用報支與薪資覆核進度。",
  ],
  approve: [
    "簽核中心",
    "隔離試用",
    "部門主管",
    "部門簽核與歷程",
    "依職責查看簽核關卡和退補內容，確認文件版本與下一位經手人。",
  ],
  admin: [
    "系統管理",
    "原型展示",
    "系統管理員",
    "組織與權限",
    "檢視各角色的資料範圍與可用操作，查看具名帳號的權限異動。",
  ],
};
let current = "finance",
  month = 2,
  filter = 0,
  role = 0;
const status = (state) =>
  `<span class="status" data-state="${state}">${state}</span>`;
const nav = $("#modules");
nav.innerHTML = Object.entries(modules)
  .map(
    ([id, [name, state]]) =>
      `<button data-system="${id}" title="${state}">${icon(id)}${name}</button>`,
  )
  .join("");
function show(id) {
  concept = false;
  current = id;
  filter = id === "finance" ? 3 : 0;
  role = 0;
  draw();
}
$$("[data-system]").forEach(
  (el) =>
    (el.onclick = () => {
      show(el.dataset.system);
      if (el.matches("a")) $("#demo").focus({ preventScroll: true });
    }),
);
$("#demo").tabIndex = -1;
function detail(title, where, html, action = "返回工作台") {
  $("#dialog-content").innerHTML =
    `<div class="eyebrow">${where}　·　合成資料</div><h2 id="dialog-title">${title}</h2>${html}<button class="btn" id="back">${action}</button>`;
  $("#back").onclick = () => modal.close();
  if (!modal.open) modal.showModal();
  modal.scrollTo(0, 0);
  $("#dismiss").focus({ preventScroll: true });
}
$("#dismiss").onclick = () => modal.close();
modal.onclick = (e) => {
  const r = modal.getBoundingClientRect();
  if (
    e.target === modal &&
    (e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom)
  )
    modal.close();
};
function facts(pairs) {
  return (
    "<dl>" +
    pairs.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("") +
    "</dl>"
  );
}
function metrics(items, interactive = false) {
  return (
    '<div class="metrics">' +
    items
      .map(([k, v], i) => {
        const body = `<span>${k}</span><b>${v}</b>`;
        return interactive
          ? `<button data-filter="${i}" aria-pressed="${filter === i}">${body}</button>`
          : `<div>${body}</div>`;
      })
      .join("") +
    "</div>"
  );
}
// Adapted from RC8.1 office and Settlement. The walkthrough replays evidence in order, never posts data.
const first = [
  ["確認收件", "收到首期請款單，仍須核實切換前有無付款。"],
  ["核實未付款", "已核實首期尚未付款，未付金額為 32,000 元。"],
  ["回填原帳傳票", "核對原帳傳票 DEMO-01，金額 32,000 元。"],
  ["回填第一筆付款", "銀行紀錄 DEMO-A，金額 12,000 元。"],
  ["回填第二筆付款", "銀行紀錄 DEMO-B，金額 20,000 元。"],
  ["確認對帳", "兩筆付款合計 32,000 元，與首期傳票相符。"],
  ["確認本期完成", "首期已完成，整案尚有尾款 54,000 元。"],
];
const tail = [
  ["確認收件", "會計已收尾款請款單。"],
  ["核實未付款", "核實尾款未付金額 54,000 元。"],
  ["回填付款", "銀行紀錄 DEMO-C，金額 54,000 元。"],
  ["回填原帳傳票", "核對原帳傳票 DEMO-02，金額 54,000 元。"],
  ["確認對帳", "尾款與原帳傳票相符。"],
  ["確認本期完成", "兩期均已核對，整案已結清。"],
];
const terms = [
  { title: "音樂節演出費首期", code: "AH-0621", amount: 32000, events: first },
  { title: "音樂節演出費尾款", code: "AH-0622", amount: 54000, events: tail },
];
let revisions = [3, 0];
function state(i) {
  const term = terms[i],
    rev = revisions[i],
    closed = rev === term.events.length;
  const paid =
    rev < 2
      ? null
      : i
        ? rev >= 3
          ? 54000
          : 0
        : rev >= 5
          ? 32000
          : rev === 4
            ? 12000
            : 0;
  const posted = rev >= (i ? 4 : 3),
    matched = rev >= term.events.length - 1;
  const text = closed
    ? "本期完成"
    : matched
      ? "已對帳"
      : rev === 0
        ? "待收件"
        : paid === null
          ? "待核實"
          : paid < term.amount
            ? "待付款"
            : posted
              ? "待對帳"
              : "待回填傳票";
  return { ...term, paid, posted, matched, closed, rev, text };
}
function bill(i, step = false) {
  const s = state(i),
    done = terms.reduce((a, t, j) => a + (state(j).closed ? t.amount : 0), 0);
  const entries = s.events.slice(0, s.rev);
  detail(
    s.title,
    "會計追蹤",
    `<div class="ref">${s.code}　／　TWD ${fmt(s.amount)}</div>
 <div class="row settle-head"><b>${s.text}</b><b>${done === 86000 ? "整案已結清" : "整案未結清"}</b></div>
 ${facts([
   ["本期已付", s.paid === null ? "待核實" : fmt(s.paid)],
   ["本期未付", s.paid === null ? "待核實" : fmt(s.amount - s.paid)],
   ["原帳", s.posted ? "已入帳" : "待回填"],
   ["核對", s.matched ? "已對帳" : "待對帳"],
 ])}
 <p>整案已完成 ${fmt(done)} ／ 86,000 TWD。示範只回填合成紀錄，不會執行匯款或入帳。</p>
 <details class="history"><summary>原帳與銀行依據　${s.rev} 筆</summary>${entries.map(([a, b]) => `<p><b>${a}</b><br>${b}</p>`).join("") || "<p>尚未收件。</p>"}</details>
 <div class="next-evidence" role="status">${s.closed ? (done === 86000 ? "兩期均已完成。" : "這一期已完成，另一筆款項仍待處理。") : s.events[s.rev][1]}</div>
 ${s.closed ? (done < 86000 ? '<button id="other" class="btn blue">查看另一期</button>' : "") : `<button class="btn blue" id="advance">示範${s.events[s.rev][0]} ${icon("arrow")}</button>`}`,
  );
  if ($("#other")) $("#other").onclick = () => bill(1 - i);
  if ($("#advance"))
    $("#advance").onclick = () => {
      revisions[i]++;
      draw();
      bill(i, true);
    };
  if (step) ($("#advance") || $("#other") || $("#back")).focus();
}
function table(headers, items) {
  return `<div class="table8"><table><thead><tr>${headers.map((h) => `<th scope="col">${h}</th>`).join("")}<th scope="col">操作</th></tr></thead><tbody>${items.map(([key, ...cells]) => `<tr>${cells.map((cell, j) => `<td data-label="${headers[j]}">${j === 0 ? `<button class="link8" data-open="${key}">${cell}</button>` : cell}</td>`).join("")}<td><button class="light" data-open="${key}" aria-label="明細 · ${cells[0].split("<")[0]}">明細</button></td></tr>`).join("")}</tbody></table></div>`;
}
function finance() {
  const rows = terms.map((_, i) => state(i)),
    groups = [
      [],
      rows.filter((s) => !s.rev),
      rows.filter((s) => s.rev && !s.closed),
      rows,
    ];
  const labels = ["待我處理", "待收件", "會計追蹤", "全部"];
  return `<p class="disclaimer">原帳為唯一正式帳源　 ·　僅涵蓋本案已送出的請款</p>${metrics(
    labels.map((n, i) => [n, groups[i].length]),
    true,
  )}
 <div class="sheet"><div class="heading"><h4>${labels[filter]} <small>${groups[filter].length} 件</small></h4></div>
 ${
   groups[filter].length
     ? table(
         ["案件名稱 ／ 單號", "公司 ／ 部門", "申請人", "金額 TWD", "目前進度"],
         groups[filter].map((s) => [
           s.code,
           s.title + "<small>" + s.code + "</small>",
           "示例公司 ／ 經紀部",
           "演練承辦",
           fmt(s.amount),
           s.text + "<small>已決行</small>",
         ]),
       )
     : '<p class="nothing">目前沒有此類工作。<button class="link8" data-filter="3">查看全部請款</button></p>'
 }</div>`;
}
const companies = [
  ["示例演藝", [38, 42, 46], [32, 34, 38]],
  ["示例影像", [26, 28, 33], [21, 24, 26]],
  ["示例設計", [18, 19, 16], [16, 15, 18]],
];
function summary(i) {
  const income = companies.reduce((s, c) => s + c[1][i], 0),
    cost = companies.reduce((s, c) => s + c[2][i], 0);
  return [
    income,
    cost,
    income - cost,
    companies.filter((c) => c[1][i] < c[2][i]).length,
  ];
}
function group() {
  const [income, cost, net, loss] = summary(month);
  return `${metrics([
    ["本月收入", fmt(income * 10000)],
    ["本月費用", fmt(cost * 10000)],
    ["本月損益", fmt(net * 10000)],
    ["虧損公司", loss + " 家"],
  ])}
 <div class="columns"><div class="sheet"><div class="heading"><h4>月度比較</h4><small>收入 ／ 費用　·　萬元</small></div><div class="chart">${[
   0, 1, 2,
 ]
   .map(
     (i) =>
       `<button aria-label="${i + 4} 月，收入 ${summary(i)[0]} 萬，費用 ${summary(i)[1]} 萬" aria-pressed="${i === month}" data-month="${i}"><span>${summary(
         i,
       )
         .slice(0, 2)
         .map((v) => `<i style="height:${v}%"></i>`)
         .join("")}</span>${i + 4} 月</button>`,
   )
   .join("")}</div></div>
 <div class="sheet"><h4>獲利公司占比</h4><div class="gauge" style="--share:${(3 - loss) * 60}deg"><b>${Math.round(((3 - loss) * 100) / 3)}%</b></div><p>${3 - loss} ／ 3 家公司　·　未抵銷內部交易</p></div></div>
 <div class="sheet">${table(
   ["公司", "收入 TWD", "費用 TWD", "損益 TWD"],
   companies.map(([name, a, b], i) => [
     i,
     name,
     ...[a[month], b[month], a[month] - b[month]].map((v) => fmt(v * 10000)),
   ]),
 )}</div>`;
}
const fixtures = {
  agency: [
    "案件進度",
    ["案件", "文件", "送審進度"],
    [
      [
        "夏日音樂節",
        "演出合約 v2",
        "已完成用印",
        "演出場次",
        "夏日舞台 · 1 場",
        "簽呈、法務會辦及兩關決行均已完成。用印後的合約另存為回件，保留送審版本。",
      ],
      [
        "音樂節演出費首期",
        "請款單 AH-0621",
        "已決行",
        "請款金額",
        "32,000 元",
        "依合約分兩期請款，第一期已決行。請至財務會計查看最新付款進度。",
      ],
      [
        "音樂節演出費尾款",
        "請款單 AH-0622",
        "已決行",
        "請款金額",
        "54,000 元",
        "尾款另有獨立單號。完成演出驗收後，依合約條件辦理請款。",
      ],
    ],
  ],
  film: [
    "音樂節紀錄短片",
    ["製作階段", "預算 TWD", "已用 TWD"],
    [
      [
        "前製企劃",
        "24,000",
        "19,000",
        "工作內容",
        "分鏡與勘景",
        "規劃把勘景與腳本成本歸到前製，剩餘 5,000 元。",
      ],
      [
        "現場拍攝",
        "90,000",
        "72,000",
        "工作內容",
        "攝影與器材",
        "規劃依攝影組、收音組與器材租用查看成本，剩餘 18,000 元。",
      ],
      [
        "後期製作",
        "36,000",
        "14,000",
        "工作內容",
        "剪輯與調光",
        "規劃逐版追蹤驗收與請款，剩餘 22,000 元。",
      ],
    ],
  ],
  legal: [
    "夏日音樂節　／　文件版本",
    ["文件", "版本", "目前進度"],
    [
      [
        "演出合約",
        "v1",
        "退回補件",
        "退回事由",
        "補齊付款條件",
        "保留第一次送審版本。修改後的合約必須重新送審。",
      ],
      [
        "演出合約",
        "v2",
        "會辦完成",
        "審查項目",
        "首期與尾款",
        "首期 32,000 元、尾款 54,000 元。保留會辦行為與送審版本。",
      ],
      [
        "用印後合約",
        "回件 01",
        "已歸檔",
        "對應合約",
        "演出合約 v2",
        "保管人回傳用印文件，獨立保存。公開示範不提供簽名、公司原表或原始附件。",
      ],
    ],
  ],
  hr: [
    "本月人事工作",
    ["工作", "負責單位", "處理狀態"],
    [
      [
        "新人到職",
        "行政組",
        "待確認",
        "待辦",
        "確認設備與權限",
        "規劃讓人資追蹤交接清單，依職務申請工作區。",
      ],
      [
        "差旅報支",
        "經紀部",
        "待覆核",
        "費用類型",
        "交通與住宿",
        "規劃將費用歸回案件與部門，逐項核對報支附件。",
      ],
      [
        "薪資覆核",
        "人資組",
        "準備中",
        "資料範圍",
        "機密",
        "規劃依授權分開管理薪資與一般報支。此處不展示任何個人薪資。",
      ],
    ],
  ],
  approve: [
    "夏日音樂節　／　簽核歷程",
    ["處理關卡", "文件版本", "狀態"],
    [
      [
        "部門審核",
        "簽呈 v2",
        "已通過",
        "審核人",
        "部門主管",
        "確認案件需求與預算。主管自提時免部門自審。",
      ],
      [
        "法務會辦",
        "演出合約 v2",
        "已通過",
        "經手人",
        "法務專員",
        "確認送審合約與用印需求，保留本次核對的版本。",
      ],
      [
        "總經理前簽",
        "簽呈 v2",
        "已前簽",
        "經手人",
        "總經理",
        "完成前簽後才交給董事長最終決行。",
      ],
      [
        "董事長決行",
        "簽呈 v2",
        "已決行",
        "經手人",
        "董事長",
        "決行完成後進入後續作業。決行紀錄不代表已付款。",
      ],
    ],
  ],
  admin: [
    "組織與權限",
    ["角色", "可見範圍", "主要工作"],
    [
      [
        "經紀承辦",
        "本人案件",
        "建立申請",
        "範圍",
        "本人",
        "依授權查看個人送件及退補，不列出其他承辦的私有案件。",
      ],
      [
        "部門主管",
        "經紀部",
        "部門審核",
        "範圍",
        "所屬部門",
        "主管可查看授權部門，仍需按案件和權限進行核決。",
      ],
      [
        "會計",
        "示例公司",
        "核對與追蹤",
        "範圍",
        "單一法人",
        "可跨所屬公司部門核對，並未自動取得其他公司權限。",
      ],
      [
        "集團主管",
        "授權公司",
        "經營總覽",
        "範圍",
        "集團",
        "集團檢視、核准權與帳號管理分開授權。",
      ],
    ],
  ],
};
function department() {
  const [title, headers, rows] = fixtures[current];
  const data = {
    agency: [
      ["進行中案件", 1],
      ["用印回件", 1],
      ["請款單", 2],
      ["核准金額", "86,000"],
    ],
    film: [
      ["製作預算", "150,000"],
      ["已用金額", "105,000"],
      ["剩餘預算", "45,000"],
      ["執行率", "70%"],
    ],
    legal: [
      ["合約版本", 2],
      ["退補次數", 1],
      ["會辦完成", 1],
      ["用印回件", 1],
    ],
    hr: [
      ["到職安排", 1],
      ["差旅報支", 1],
      ["薪資覆核", 1],
      ["全部工作", 3],
    ],
    approve: [
      ["部門審核", 1],
      ["法務會辦", 1],
      ["已前簽", 1],
      ["已決行", 1],
    ],
    admin: [
      ["示例角色", 4],
      ["個人範圍", 1],
      ["部門範圍", 1],
      ["法人與集團", 2],
    ],
  };
  return (
    metrics(data[current]) +
    `<div class="sheet"><h4>${title}</h4>${table(
      headers,
      rows.map((row, i) => [i, ...row.slice(0, 3)]),
    )}</div>`
  );
}
// Additional workspaces illustrate the product direction, separately from the pilot.
let concept = false;
const futureViews = {
  finance: {
    title: "月結與總帳",
    button: "總帳與月結",
    subtitle: "單一公司　／　6 月示例帳簿",
    hint: "規劃把科目餘額、傳票與報表放在同一個月結流程。選擇科目查看分錄。此獨立概念帳套不寫入原帳。",
    labels: ["科目名稱", "本月借方", "本月貸方", "期末餘額"],
    rows: [
      ["銀行存款", "180,000", "60,000", "借 120,000"],
      ["應收帳款", "210,000", "180,000", "借 30,000"],
      ["應付帳款", "60,000", "90,000", "貸 30,000"],
      ["演出收入", "0", "210,000", "貸 210,000"],
      ["製作費用", "90,000", "0", "借 90,000"],
    ],
    records: [
      ["演出收款", "借 180,000", "支付製作費", "貸 60,000"],
      ["演出收入認列", "借 210,000", "演出收款", "貸 180,000"],
      ["製作費用認列", "貸 90,000", "支付製作費", "借 60,000"],
      ["演出收入認列", "貸 210,000", "對方科目", "應收帳款"],
      ["製作費用認列", "借 90,000", "對方科目", "應付帳款"],
    ],
    metrics: [
      ["本月收入", "210,000"],
      ["本月費用", "90,000"],
      ["本月損益", "120,000"],
      ["應收未收", "30,000"],
    ],
    note: "月結試算　／　期初為零，借貸發生額各 540,000 元。僅示意科目追溯。",
  },
  agency: {
    title: "演出檔期",
    button: "藝人與檔期",
    subtitle: "經紀部　／　檔期安排",
    hint: "規劃按藝人、場次與製作需求安排工作。打開場次，查看與經紀、影音團隊的交接項目。",
    labels: ["場次", "演出人員", "日期", "進度"],
    rows: [
      ["夏日舞台彩排", "演出組 A", "06 / 12", "已完成"],
      ["夏日音樂節", "演出組 A", "06 / 13", "已完成"],
      ["錄音室演出", "演出組 B", "06 / 28", "待確認"],
    ],
    records: [
      ["集合時間", "14:00", "工作項目", "舞台與收音測試"],
      ["集合時間", "16:00", "工作項目", "演出及現場紀錄"],
      ["預留時段", "13:00 – 17:00", "待辦", "確認錄音室與交通"],
    ],
    metrics: [
      ["演出組別", 2],
      ["本月場次", 3],
      ["已完成", 2],
      ["待確認", 1],
    ],
    note: "所有演出組別與檔期皆為虛構示例。",
  },
};
function futureScreen() {
  const plan = futureViews[current];
  return (
    metrics(plan.metrics) +
    '<div class="sheet"><h4>' +
    plan.subtitle +
    "</h4>" +
    table(
      plan.labels,
      plan.rows.map((r, i) => ["plan-" + i, ...r]),
    ) +
    "<p>" +
    plan.note +
    "</p></div>"
  );
}

function draw() {
  const [name, stateName, person, title, desc] = modules[current];
  const actors =
    current === "group"
      ? ["執行長", "董事長"]
      : current === "approve"
        ? ["部門主管", "總經理", "董事長"]
        : [person];
  const who = actors[role];
  const titleText = concept
    ? futureViews[current].title
    : role && current === "group"
      ? "集團財務總覽"
      : role && current === "approve"
        ? who + "簽核與歷程"
        : title;
  $$("#modules button").forEach((b) =>
    b.setAttribute("aria-pressed", b.dataset.system === current),
  );
  $("#module-intro").innerHTML =
    status(concept ? "規劃中" : stateName) +
    `<p>${concept ? futureViews[current].hint : desc}</p>` +
    (futureViews[current]
      ? `<button id="future-toggle" aria-pressed="${concept}">${concept ? "回到隔離試用" : "看" + futureViews[current].button + "規劃"} ${icon("arrow")}</button>`
      : "");
  if ($("#future-toggle"))
    $("#future-toggle").onclick = () => {
      concept = !concept;
      draw();
      $("#future-toggle").focus({ preventScroll: true });
    };
  stage.innerHTML = `<div class="rbar"><strong><img src="/hub-assets/desktop.ico" width="30" height="30" alt="">Accounting<em>Hub</em></strong><div class="rc-current">${concept ? futureViews[current].button : current === "group" ? "集團總覽" : current === "admin" ? "組織與權限" : stateName === "規劃中" ? name : "簽核中心"}</div>
 <span class="rc-flag">${concept || stateName === "規劃中" ? "概念畫面" : "互動示範"} · 合成資料</span><span class="ava">${who[0]}</span>${actors.length > 1 ? `<select aria-label="示範角色" id="persona">${actors.map((item, i) => `<option value="${i}" ${i === role ? "selected" : ""}>${item}</option>`).join("")}</select>` : `<b>${who}</b>`}</div>
 <div class="rcmain"><div class="intro8"><div><h3>${titleText}</h3><div class="crumb">${current === "group" ? "示例集團　／　3 家公司　·　TWD" : "示例公司　／　" + name}</div></div><span>2026 年 ${current === "group" ? month + 4 : 6} 月</span></div>
 ${role && current === "group" ? '<div class="notice">決行追蹤　·　夏日音樂節兩期請款均已決行。<button class="link8" data-to="approve">查看簽核歷程</button></div>' : ""}
 ${current === "approve" ? `<div class="notice">我的關卡　·　${["核對需求與預算", "已完成前簽", "已完成最終決行"][role]}</div>` : ""}
 ${concept ? futureScreen() : current === "finance" ? finance() : current === "group" ? group() : department()}</div>`;
}
stage.onchange = (e) => {
  if (e.target.id === "persona") {
    role = +e.target.value;
    draw();
    $("#persona").focus({ preventScroll: true });
  }
};
stage.onclick = (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const { filter: f, open, month: m, to } = btn.dataset;
  if (to) return show(to);
  if (f !== undefined || m !== undefined) {
    if (f !== undefined) filter = +f;
    else month = +m;
    draw();
    $(
      f !== undefined
        ? '[data-filter="' + f + '"]'
        : '[data-month="' + m + '"]',
    ).focus({ preventScroll: true });
    return;
  }
  if (concept) {
    const plan = futureViews[current],
      idx = Number(open.split("-")[1]);
    const [title, , , amount] = plan.rows[idx],
      [label1, value1, label2, value2] = plan.records[idx];
    return detail(
      title,
      plan.button + "規劃",
      facts([
        [plan.labels[3], amount],
        [label1, value1],
        [label2, value2],
      ]) +
        "<p>" +
        plan.note +
        "</p>",
    );
  }
  if (current === "finance")
    return bill(terms.findIndex((s) => s.code === open));
  if (current === "group") {
    const [name, a, b] = companies[+open];
    return detail(
      name,
      "公司收支",
      facts([
        ["期間", "2026 年 " + (month + 4) + " 月"],
        ["收入", fmt(a[month] * 10000)],
        ["費用", fmt(b[month] * 10000)],
        ["損益", fmt((a[month] - b[month]) * 10000)],
      ]) + "<p>單位為新臺幣。示例損益為當月收入減費用，未抵銷公司間交易。</p>",
    );
  }
  const [, headers, rows] = fixtures[current],
    r = rows[+open];
  detail(
    r[0],
    modules[current][0],
    facts([
      [headers[1], r[1]],
      [headers[2], r[2]],
      [r[3], r[4]],
    ]) +
      "<p>" +
      r[5] +
      "</p>",
  );
};
const expand = $("#expand");
expand.onclick = () => {
  const large = document.body.classList.toggle("large");
  expand.innerHTML =
    icon(large ? "shrink" : "expand") + (large ? "返回產品頁" : "放大體驗");
  $("#demo").scrollIntoView();
};
document.addEventListener("keydown", (e) => {
  if (
    e.key === "Escape" &&
    !modal.open &&
    document.body.classList.contains("large")
  )
    expand.click();
});
$("#reset").onclick = () => {
  month = 2;
  revisions = [3, 0];
  show("finance");
  $("#demo").scrollIntoView();
};
show("finance");

// Explicit playback only. This timeline is independent of editable demonstration state.
const chapters = [
  [
    "建立案件",
    "經紀承辦",
    "把付款條件寫進案件",
    "承辦建立音樂節演出案，附上報價與合約，註明分兩期請款。",
    "案件預算",
    "86,000",
    "首期 32,000",
    "尾款 54,000",
    "agency",
  ],
  [
    "送出簽核",
    "部門主管",
    "每個關卡都知道要看什麼",
    "主管確認預算，法務核對合約。送審文件若有異動，退回補件後重新送審。",
    "簽呈版本",
    "v2",
    "主管審核通過",
    "法務會辦完成",
    "approve",
  ],
  [
    "完成用印",
    "法務與保管人",
    "保留送審與用印兩個版本",
    "總經理前簽、董事長決行後，保管人將已用印文件歸檔。原送審版本仍可追溯。",
    "文件歸檔",
    "2 份",
    "送審合約 v2",
    "用印回件 01",
    "legal",
  ],
  [
    "分期請款",
    "經紀承辦",
    "同一個案子，兩張請款單",
    "分期提出請款，由會計覆核。每張請款完成所需簽核和最終決行後，再交會計收件。",
    "本案請款合計",
    "86,000",
    "AH-0621　32,000",
    "AH-0622　54,000",
    "agency",
  ],
  [
    "核對首期",
    "會計",
    "兩筆付款，對應一張傳票",
    "會計以原帳傳票核對兩筆付款。首期核對完成後，整案仍有 54,000 元尾款。",
    "本期已付",
    "32,000",
    "第一筆 12,000",
    "第二筆 20,000",
    "finance",
  ],
  [
    "整案結清",
    "會計",
    "確認最後一筆也有依據",
    "尾款完成後，會計分別回填付款與原帳依據，確認對帳無誤，兩期才都能結清。",
    "整案已完成",
    "86,000",
    "首期已結清",
    "尾款已結清",
    "finance",
  ],
];
let step = 0,
  timer = null;
const play = $("#play-tour"),
  steps = $("#chapters");
steps.innerHTML = chapters
  .map(
    ([title], i) =>
      `<button data-step="${i}"><span>0${i + 1}</span>${title}${icon("arrow")}</button>`,
  )
  .join("");
function renderStory() {
  document
    .querySelector("#story")
    .style.setProperty("--progress", (step + 1) * 15 + "%");
  const [, actor, title, copy, label, total, a, b, system] = chapters[step];
  $$("#chapters button").forEach((btn, i) =>
    btn.setAttribute("aria-pressed", step === i),
  );
  $("#story").innerHTML =
    `<div class="row"><b>${actor}</b><small>夏日音樂節　 /　 TWD</small></div><h3>${title}</h3><p>${copy}</p>
 <div class="tour-record"><div><small>${label}</small><strong>${total}</strong></div><div><span>${a}</span><span>${b}</span></div></div>
 <a href="#demo" class="jump">探索${modules[system][0]} ${icon("up")}</a>`;
  $(".jump").onclick = () => {
    stop();
    show(system);
  };
  $("#counter").textContent = "0" + (step + 1) + "　/　06";
  $("#prev").disabled = step === 0;
  $("#next").textContent = step === 5 ? "從頭開始" : "下一步";
}
function stop() {
  clearInterval(timer);
  timer = null;
  play.innerHTML =
    icon("play") +
    (step === 5 ? "重新播放" : step ? "繼續播放" : "播放導覽　36 秒");
}
function start() {
  if (step === 5) step = 0;
  renderStory();
  play.innerHTML = '<span aria-hidden="true">Ⅱ</span> 暫停導覽';
  timer = setInterval(() => {
    if (step === 5) return stop();
    step++;
    renderStory();
  }, 6000);
}
function goStep(i) {
  step = i;
  stop();
  renderStory();
}
steps.onclick = (e) => {
  const b = e.target.closest("button");
  if (b) goStep(+b.dataset.step);
};
$("#prev").onclick = () => goStep(Math.max(0, step - 1));
$("#next").onclick = () => goStep((step + 1) % 6);
play.onclick = () => (timer ? stop() : start());
$("#watch").onclick = () => {
  stop();
  step = 0;
  start();
};
document.addEventListener("visibilitychange", () => {
  if (document.hidden) stop();
});
new IntersectionObserver(([e]) => {
  if (!e.isIntersecting && timer && step > 0) stop();
}).observe($("#workflow"));
goStep(0);
