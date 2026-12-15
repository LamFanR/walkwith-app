# 同行 WalkWith — 長者中醫出行與陪診 App (v4)

## ⬇️ 手機測試：一按即下載

### 👉 **[撳呢度下載 WalkWith.html](https://lamfanr.github.io/walkwith-app/)**

打開上面的連結，撳頁面中間紅色大掣「**下載 WalkWith**」，就會下載一個 `WalkWith.html`（約 1MB，內含 9,009 位註冊中醫名冊）。
之後喺手機「下載」資料夾撳返個檔案，就會用瀏覽器打開 —— **唔使裝 App、唔使註冊、冇網絡都用得**，資料只留喺部電話。

> 直接開啟（唔想下載）：<https://lamfanr.github.io/walkwith-app/offline/index.html>

---

## 這個 Repo 有什麼

| 內容 | 路徑 | 說明 |
|---|---|---|
| 手機離線測試版 | [`offline/index.html`](./offline/index.html) | 單一 HTML、零外部資源，長者版＋家人版全流程可試 |
| 下載頁 | [`index.html`](./index.html) | GitHub Pages 首頁，一按下載 |
| Expo / React Native 原始碼 | `App.tsx`、`src/` | v4 Print Design System，28 個畫面 |
| 設計 token | [`src/theme.ts`](./src/theme.ts) | ink `#16211D`、paper `#EDEAE1`、card `#FAF8F2`、vermilion `#A33427`；按鈕 96px＋8px slab、資料列 84px |
| 共用線條圖示 | [`src/ui/WalkWithIcon.tsx`](./src/ui/WalkWithIcon.tsx) | 32 個 24×24 SVG 圖示，已接入 `Btn` 與 `TabBar` |
| 契約測試 | [`tests/offline-contract.test.mjs`](./tests/offline-contract.test.mjs) | 6 項測試：離線零外部依賴、流程齊全、車費先確認、v4 token、圖示整合 |

## 離線測試版包含什麼

**長者版**：廣東話語音引導 → 自己揀醫師（診金／無障礙設施一眼睇清）→ 預約接載（**先睇車費明細，再確認**）→ 行程與司機車牌 → 費用明細 → 付款收據 → 診後紀錄／覆診紀錄 → 評分；另有「搵陪診員」、「唔識撳？發訊息求助」、通知中心、大字與語音設定、清除本機資料。

**家人版**：總覽、實時追蹤、一站式代約（同樣先睇車費）、診後費用與陪診報告、求助通知處理。

## 本機執行

```bash
# 1. 離線契約與設計系統測試
node --test tests/offline-contract.test.mjs     # 預期 6/6 通過

# 2. Expo 專案
npm install
npx expo start
```

## 注意

示範版本：醫師、車輛、收費、司機全部係假資料，不會連接真實醫療、付款或電話服務。所有紀錄只儲存在使用者裝置。

## 圖示來源

介面圖示採用 **Google Material Symbols（Outlined）** 官方 PNG 圖示，以 CSS mask 方式在單一 HTML 內嵌（base64），因此保持零外部請求、離線可用。
授權：Apache License 2.0 — <https://github.com/google/material-design-icons>

底部常駐欄依 v4 設計稿：**只有「AI助手」是紅色圓形主按鈕**，「打電話」用淺綠色圓角方塊，「首頁」選中時用淺粉紅圓角方塊，其餘為無底色線性圖示。

## 政府數據：香港註冊中醫名冊

「搵醫師」頁面已接入**香港中醫藥管理委員會**的《註冊中醫名冊》撮取資料：

| 項目 | 內容 |
|---|---|
| 紀錄數目 | 9,009 筆（其中現有註冊 7,194 筆，其餘為已屆滿） |
| 欄位 | 註冊編號、姓名、執業地址、註冊屆滿日期、經緯度（街道級配對） |
| 搜尋 | 中文姓名、地址關鍵字、註冊編號（即時篩選，輸入唔會跳走焦點） |
| 篩選 | 性別（女／男／未確定）、地區（香港島／九龍／新界）、只看現有註冊 |
| 排序 | 「用我位置排序」以 Haversine 計算距離（需要瀏覽器定位權限，HTTPS 較可靠） |
| 效能 | 每次只渲染 20 張卡，其餘「載入更多」，9,009 筆不會一次塞進 DOM |

**兩個資料限制，介面已如實標示：**

1. **政府名冊不含性別欄位。** 性別是按中文名字的常用字推測（例如「玲／儀／婷」偏女，「雄／強／輝」偏男），全數 9,009 筆中約 1,293 筆無法判斷，會歸入「未確定」，不會硬塞進男或女。要確認請向診所查詢。
2. **名冊不含診金、應診時間、診所設施。** 所以醫師卡只顯示註冊資料與地址，預約頁標明「診金以診所為準」，車費明細仍是示範估算。

## 地圖

- **上網時**：醫師詳情／行程頁顯示真實街道圖（Esri World Street Map 圖磚，執行時才組裝 URL），右下角有「放大全屏 ↗」，開啟全屏地圖 overlay（標題、地址、「手指可四向拖動地圖」、紅色「關閉地圖」按鈕），可拖動平移。
- **離線時**：圖磚載入失敗會自動退回示範路線圖，並標明「離線／未載入：示範路線圖」，其餘功能不受影響。
- 圖磚屬第三方服務，需要網絡；授權標示「© Esri · HERE · Garmin · OSM」已固定顯示在地圖上。

## 品牌

定版標誌：朱紅方印內反白「同」字，配深綠襯線字標 WalkWith。所有 SVG 已轉 outline（無活字）。

- `brand/WalkWith_Logo_Primary.svg` — 主標誌（2400×1200）
- `brand/WalkWith_Logo_Reverse.svg` — 深底反白
- `brand/WalkWith_Logo_Mono.svg` — 單色
- `brand/WalkWith_Logo_Compact.svg` — 橫式短版（app header 用）
- `brand/WalkWith_Logo_Icon.svg` — app icon／favicon（16px 仍辨識）

App 內以 base64 內嵌 Icon 作 favicon（零外部請求）；手機下載頁 header 用反白版。

## 開場流程（A1–A7）

首次開啟會依次出現：開機載入 → 歡迎（四件事）→ 家人代撳 → 權限（語音／大字）→ 電話登入 → 驗證碼 → 個人資料，完成後才入首頁。
流程與文案照設計稿 `0 · LAUNCH`；`data.onboarded` 存本機，第二次開啟直接入首頁。
想再看一次：我的 →「重看開場介紹」。

