# Accounting Hub 品牌、官網與 Windows 發行

2026-12-28 · Sean 核准把原品牌官網及下載中心發布到 www.mnemox.ai，下載與 PWA 保持身分驗證。僅供合成資料試用。正式帳務、真人帳號及員工全面發行仍未開通。

## 入口與責任

| 網址（正式站規劃） | 用途 |
| --- | --- |
| https://www.mnemox.ai/accounting-hub | Mnemox 字標、可點選的帳冊城市、八個工作台、六步導覽、權限與 FAQ |
| https://www.mnemox.ai/accounting-hub/download | Windows x64 下載、PWA、領取試用帳號及檔案驗證指南。實際服務在受保護部署 |
| https://www.mnemox.ai/portfolio/accounting-hub | 從既有 /portfolio 的中英文卡片進入繁中案例與 37 秒無聲影片 |

由 Next.js beforeFiles rewrites 對應 public/hub-assets 下的三個 HTML 檔案。沿用官網的 www canonical，確認 apex 導往 www 且保留路徑再對外分享。三頁及專用公開靜態素材無需登入，獨立於 Clerk、交易站 UI 及分析 script。禁止將文件、安裝包、設定、帳戶及 token 放入此公開目錄。原有 dashboard 與 API 仍經原 middleware。案例在動態 slug 前處理，使用原生連結整頁載入。

## 產品與受眾

依 12 月 22 日的試辦方案與 RC8.1 隔離驗收，官網以「一個集團。一套營運中樞。」介紹跨部門平台。試辦原帳仍為唯一正式帳源，沒有代為匯款、銀行自動核實或取代總帳的承諾。

| 領域 | 官網標示 | 體驗與邊界 |
|---|---|---|
| 財務會計、經紀管理、法務用印、簽核中心 | 隔離試用 | 取自隔離版的部分操作。保留職責、文件版次與付款狀態，未接入實際身分及原件 |
| 集團經營、系統管理 | 原型展示 | 公司比較、角色與權限示意，未連結正式帳源或管理服務 |
| 影音製作、行政人資、整合總帳月結、藝人與檔期 | 規劃中 | 合成概念畫面，尚無交付日 |

網站保留 RC8.1 工作台的版型、色彩、導覽、篩選、表格與追蹤欄位。以獨立 HTML/CSS/JS 呈現，非原生應用或直接載入私有 React 元件。只在瀏覽器記憶體更動。沒有檔案上傳、帳密、持久化、內部 API 或銀行連線。

公開範例從一筆演出費切入。86,000 元拆為首期 32,000 元及尾款 54,000 元。首期示範先有原帳依據再回填 12,000 和 20,000 兩筆付款，尾款示範先有付款紀錄再回填原帳。兩期均須核對並完成，首期完成後整案仍未結清。六步定時導覽獨立於可操作的工作台，單獨點播，切換到其他分頁會停止。規劃中的月結概念帳套與其他資料集各自獨立。

- [鉅盛會計世家](https://www.datasun.com.tw/ehome-series/eaccounting/)介紹多公司、多部門及 Office 整合。先展示公司與期間，避免讓人從功能清單自行推論適用情境。
- [Xero 對帳](https://www.xero.com/us/accounting-software/reconcile-bank-transactions/)與 [Excel 版本歷程](https://support.microsoft.com/zh-tw/excel/restore-a-previous-version-of-an-excel-file)分別提供交易核對與版本回溯的參考。示例以同案不同期的單號串起付款、原帳與核對紀錄。
- [VS Code 下載頁](https://code.visualstudio.com/download)將作業系統與架構分開。Windows 入口可手選平台，不猜測裝置、不提供不存在的其他版本。
- 方向 A 帳冊之城交代公司間關係，B 單據查詢快速回答尾款，C 發行中心適合 IT。選 A 為入口，在頁內用 B 的方式逐筆查閱，在獨立路徑實作 C。
- 試點量測應按角色記錄找對公司、找對原件及分清本期與整案結清的成功率與時間，保留失敗案例，禁止把合成示範寫成實績。

## 品牌規格

沿用原始 mnemox-logo.webp，不更改比例、綠色字母或反轉色。藍色書脊 A 用作網站 favicon，圖形四周留出至少四分之一圖高。下載頁和工作台用桌面既有折角圖示協助辨識，未替換 Windows 程式圖示。主色 #144FE7 用於行動和焦點層級，#0B1833 用於標題，#4E5F78 用於內文，#FFFFFF 為紙面。待收付和結清附文字，不能只用色彩。

英文 Manrope、中文 Noto Sans TC 以本機 WOFF2 子集提供，隨附 OFL。增字後應更新字集並測 fallback。原創主圖採 1536 × 1024，圖內不疊長文。city.js 依同一組座標繪製登階人物、飛機、圖表、窗光及天橋光線。支援手動暫停、系統減少動態、離開可見範圍時停止。分享圖使用 1200 × 630。

## 發行步驟

1. 網站與安裝檔分開放行。先在官網分支執行 npm ci、npm run build、node --test tests/accounting-hub.test.mjs，以 localhost 開啟 production server 驗證。站內原有服務需 Clerk、Supabase、Turso 等環境變數，測試只用隔離值。驗 public 路由不發出登入請求，並回歸 /portfolio、/dashboard、API 與 sitemap。
2. 取得網站公開授權後走 mnemox-web PR 與 Vercel preview。確認部署保護層、桌機／手機、Open Graph、裸域轉址、HTTP 狀態、下載無檔、登入邊界。合併 main 前核對 Git SHA 和變更範圍。正式域名逐路徑重測，既有監控觀察 404、5xx 與載入錯誤。出錯先將 Vercel 切回上一個驗證過的 deployment。
3. Windows 候選版採專案規劃的 Tauri 2、NSIS x64。以獨立 App ID、AppData、捷徑和合成環境演練。乾淨機器檢查 Windows 支援版號、WebView2、安裝空間、首次登入、升級、移除、回退及保留資料。多人功能另做雙機、撤權、角色與隔離測試。
4. 公司核准發行者與憑證後，對主程式及最後產出的安裝檔做 Authenticode 簽章與可信時間戳。CI 用 SignTool verify /pa /all /v /tw，警告或錯誤均停止。核對預期發行者與時間戳，對簽章後的最終檔另算 SHA-256。參考 [Tauri](https://v2.tauri.app/distribute/sign/windows/)、[Microsoft SignTool](https://learn.microsoft.com/en-us/windows/win32/seccrypto/signtool) 與 [SmartScreen](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/smartscreen-reputation)。簽章後仍可能出現警示，應停止並交 IT 檢查。
5. 首發建議只供授權組織。將已核准的檔放私有版本化儲存，另建受保護的伺服器下載端點，逐次檢查帳號、組織、版本、簽章驗證及撤銷狀態，再產生短效 URL。公開頁只呈現核准版本、日期、系統需求、大小、發行者、雜湊與更新說明。資料缺失或過期，維持無檔。當前程式沒有任何可藉 query 或前端開關啟動的下載通道。
6. 下載故障或撤銷時先關閉伺服器授權、撤下檔案並查驗已發出的網址失效。只回復已驗證且仍受支援的版本。紀錄版本與結果，不記原件、金額、檔名、token 或下載 URL。發行驗收另含拒絕、過期、撤回及監控演練。

## 上線檢查

| 項目 | 結論 | 本版範圍 |
|---|---|---|
| 異常處理 | ✅ | 無安裝檔時維持關閉，無結果和不支援架構皆有說明 |
| 權限 | ✅ | 三個公開頁無私有功能。原 dashboard 及 API matcher 仍生效。實機登入未驗 |
| 資料保護 | ✅ | 公開資產白名單、純合成資料、CSP 禁止 connect 和 form 送出 |
| 資料一致性 | ✅ | 整數計算，付款與原帳分開追蹤，重新整理還原 |
| 可觀測性 | 🟡 | 本機有 HTTP 與瀏覽器證據。部署後須驗 Vercel logs、404/5xx 警報與撤回演練 |

官網使用四個城市入口和八個系統頁籤。下載中心僅導向固定的受保護試用入口及工作區，不附通行參數或憑證。案例影片採本機渲染，不預先載入。未簽章安裝包與測試環境檔案未入包。按 web/tests/accounting-hub.test.mjs 核對白名單。

## 2026-12-28 官網上線範圍

E08 的 Windows 安裝器為 11,552 位元組，採用自簽憑證，未建立 Windows 信任。檔案不進此 repo。受邀者經 Vercel 驗證後，方可從受保護的下載服務取得檔案、領取合成帳號及啟用工作區。官網不讀取登入狀態、不提供任何帳密，不啟用正式帳務。受保護服務自身仍執行限時、用量與權限檢查。

此輪入口於 2026-12-29 17:42 台灣時間自動隱藏。用量提前達限時服務可提前結束。靜態頁面只顯示已核准的時段，不能判斷伺服器剩餘用量。新版本同步更新 download.js、download.html 和測試，核對受保護目的地、發行日期、SHA-256、大小與期限。回滾只撤銷本次官網部署，不變更其他產品或資料庫。

pending: 實體雙機與全流程安裝、更新、正式身分及資料復原驗收。
