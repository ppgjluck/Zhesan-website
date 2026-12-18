# OO設計 形象網站

室內設計公司形象網站，依《OO設計 形象網站：頁面架構與文案》文件建置。
Astro 靜態網站，部署到 Cloudflare Pages。

## 本機預覽

需要 Node.js 22 以上。

```bash
npm install
npm run dev       # 開發模式 http://localhost:4321
npm run build     # 產生正式網站到 dist/
npm run preview   # 預覽 build 結果
```

## 專案結構

```
src/
  data/site.ts            公司名稱、聯絡資訊、表單金鑰等全站設定（多數待替換）
  content/works/<代稱>/    每件作品一個資料夾：index.md ＋ 照片
  content.config.ts       作品欄位定義
  assets/                 About／Service 頁的照片
  pages/                  各頁面（index、work、about、service、contact、privacy、404）
  components/             導覽列、輪播、燈箱、前後對照、LINE 浮動按鈕等
public/                   favicon、預設分享圖 og-default.jpg
```

## 新增作品

1. 在 `src/content/works/` 新增資料夾，名稱就是網址，例如 `wang-residence` → `/work/wang-residence/`。
2. 把照片放進資料夾（長邊 2,500 px、JPG 品質約 80%，每張 300 KB～1 MB；不要放相機原檔）。
3. 複製一份現有作品的 `index.md` 進來，修改欄位：

| 欄位 | 說明 |
|---|---|
| `title` | 案名 |
| `category` | `住宅`／`老屋翻新`／`商業空間` |
| `location`、`size`、`condition` | 地點、坪數（數字）、屋況（`新成屋`／`預售屋`／`中古屋`／`老屋`） |
| `completed` | 完工日期，例如 `2026-09-01`，作品依此由新到舊排序 |
| `materials` | 主要材質，例如 `[白橡木, 水磨石]` |
| `summary` | 一句話摘要，用於 Google 搜尋結果與分享預覽 |
| `cover` | 封面照，例如 `./cover.jpg` |
| `gallery` | 照片清單；`wide: true` 為整列大圖，`false` 為兩張並排（建議直式照片成對放） |
| `beforeAfter` | 選用，改造前後對照：`{ before: ./before.jpg, after: ./after.jpg }` |
| `carousel` | `true` 會出現在首頁輪播（建議 5～8 件，用橫式封面） |
| `featured` | `true` 會出現在首頁精選作品（最多 6 件） |
| `draft` | `true` 則不發布 |

4. `---` 下方的內文就是「設計理念」（100～200 字）。

存檔後 `npm run dev` 即可看到；推上 GitHub 後 Cloudflare Pages 會自動重新部署。
作品達 10 件時，作品列表頁會自動出現類型篩選。

圖片會在 build 時自動轉成 WebP、產生多種尺寸並延遲載入，不需手動處理。

## 部署到 Cloudflare Pages

1. 登入 Cloudflare → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**，選擇這個 GitHub repo。
2. 建置設定：
   - Framework preset：**Astro**
   - Build command：`npm run build`
   - Build output directory：`dist`
   - 環境變數：`NODE_VERSION` = `22`
3. 按 **Save and Deploy**。之後每次推到 `main` 都會自動部署。
4. 綁定網域：專案 → **Custom domains** → 新增網域，依指示設定 DNS。
5. 網域確定後，把 `astro.config.mjs` 裡的 `SITE` 改成正式網址（sitemap、canonical、分享預覽會用到）。

## 諮詢表單

表單使用 [Web3Forms](https://web3forms.com)（免費方案每月 250 封）：

1. 到 Web3Forms 輸入公司信箱，取得 Access Key。
2. 填入 `src/data/site.ts` 的 `web3formsKey`。
3. 表單送出後會寄到該信箱。Access Key 本來就會出現在網頁原始碼中，可以放在 repo 裡。

## 待替換項目

目前內容多為佔位，素材到齊後替換：

- [ ] `src/data/site.ts`：公司正式名稱（中英文）、品牌標語、簡介、電話、Email、LINE、地址、社群連結、成立年份、案件數、服務區域、Web3Forms Access Key、Google 地圖嵌入網址
- [ ] Logo：目前導覽列是文字「OO」，拿到 SVG 後替換 `src/components/Header.astro` 的 `.logo`；`public/favicon.svg` 一併更換
- [ ] 品牌色：`src/styles/global.css` 的 `--accent` 等色票
- [ ] 作品：`src/content/works/` 的三件範例作品（林宅、陳宅、山咖啡）及佔位照片，換成真實作品
- [ ] About：`src/assets/studio.jpg`、`team-*.jpg`，以及 `src/pages/about.astro` 的品牌故事、設計理念、團隊資料
- [ ] Service：`src/assets/service-*.jpg`，`src/pages/service.astro` 的服務說明、丈量費、設計費、工程費、保固年限、常見問題
- [ ] Contact：LINE 官方帳號 QR Code
- [ ] `public/og-default.jpg`：社群分享預設圖（1200×630）
- [ ] `src/pages/privacy.astro`：隱私權政策內容確認
- [ ] `astro.config.mjs`：正式網域

## Press／客戶回饋

文件建議沒有報導前先不放 Press。之後有內容時：

1. 新增 `src/pages/press.astro`（可參考 `about.astro` 的版面）。
2. 把 `src/data/site.ts` 的 `showPress` 改成 `true`，導覽列就會出現 Press。

## GitHub Pages 預覽

推到 `main` 時，`.github/workflows/deploy-pages.yml` 會自動部署到
https://ppgjluck.github.io/Zhesan-website/ （設定 `DEPLOY_TARGET=github-pages`，網址多一層 `/Zhesan-website` 子路徑）。
站內連結請一律用 `src/lib/url.ts` 的 `u('/路徑/')`，兩種部署都能正確運作。
正式上線改用 Cloudflare Pages 後，可在 repo Settings → Pages 停用。
