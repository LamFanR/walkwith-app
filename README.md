# WalkWith 同行 — 長者中醫出行與陪診 App (v17)

WalkWith 同行提供：
1. **手機離線互動測試版（單一 HTML 檔案，支援 `file://` 或瀏覽器直接開啟）**：
   - 路徑：[`offline/index.html`](./offline/index.html)
   - 包含長者版（廣東話語音引導、自己搵醫師、預約無障礙車＋先睇車費再確認、搵陪診員、診後紀錄、求助）與家人版（實時追蹤、一站式代約、診後費用及報告、求助通知）。
   - 無外部 CDN、無網絡 API 依賴，所有示範狀態儲存在裝置 `localStorage`。
2. **Expo / React Native 原始碼（v17 Print Design System）**：
   - `App.tsx`、`src/theme.ts`（v17 色票與 96px 大按鈕 + 8px slab）、`src/ui/WalkWithIcon.tsx`（共用向量線條圖示）、`src/screens/*`（28 個畫面）。

## 測試方式

### 1. 手機／電腦直接測試離線 HTML 版
下載本 repo 中的 `offline/index.html` 到手機或電腦，直接用瀏覽器打開即可離線測試全部流程。

### 2. 執行離線契約與設計系統測試
```bash
node --test tests/offline-contract.test.mjs
```

### 3. 啟動 Expo 專案
```bash
npm install
npx expo start
```
