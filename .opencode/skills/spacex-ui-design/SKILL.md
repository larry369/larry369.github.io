---
name: spacex-ui-design
description: 維護與擴充本專案（Hugo 個人網站）之 SpaceX 官網風格極簡 UI。當要修改版型、首頁、一屏一區塊、膠囊按鈕、內頁列表或滾動節奏時觸發。
---

# SpaceX 官網風格極簡設計規範 (UI/UX SOP)

本站採用「純黑、冷白、一屏一區塊」的 SpaceX 官網式視覺語彙。修改版型與樣式時，直接對照本檔，不要另起設計系統。

## 1. 首頁版面架構 (ASCII Blueprint)
```text
+-------------------------------------------------------------------+
| LARRY LAI                        首頁  文章  專案  遊戲  ...       | <- 固定透明導覽 + 1px 底線
+-------------------------------------------------------------------+
|                                                                   |
| BACKEND ENGINEER — TAIWAN                    hero-bg.png 火箭      |
| YAN-TING LAI                                 （右側背景圖）        | <- Hero min-height:100vh
| 專注於 MES 與 ERP 企業系統的後端工程師。                           |
| [ ABOUT → ]                                                       |
+-------------------------------------------------------------------+ <- 1px #3a3a3f
| 2026.12.10 — AI                                                   |
| 超大粗體標題（單欄置左）                                          | <- 精選區塊 min-height:85vh
| 一句話摘要                                                        |
| [ READ → ]                                                        |
+-------------------------------------------------------------------+ <- 1px #3a3a3f
| 2026.03.10 — GAMES                                                |
| Beyblade 2D                                                       |
| 一句話摘要                                                        |
| [ EXPLORE → ]                                                     |
+-------------------------------------------------------------------+ <- 1px #3a3a3f
| ARCHIVES                                                          |
| 文章與專案紀錄。                                                  | <- 底部導流 min-height:75vh
| [ VIEW ALL ARCHIVES → ]  [ VIEW ALL PROJECTS → ]                  |
+-------------------------------------------------------------------+
| © 2026 · BUILT WITH HUGO     GitHub / Email / 關於我               | <- 極簡 Footer
+-------------------------------------------------------------------+
```

## 2. 核心 CSS 設計變數
- **色彩**：背景 `#000000`、主文字 `#f0f0fa`、次文字 `#c9c9d2`、輔助文字 `#8b8b96`、分隔線 `#3a3a3f`、軟分隔線 `#242428`
- **字體**：標題與按鈕使用 `Barlow Condensed`（中文回退 `Noto Sans TC`，需載入 400–900），小標使用 `JetBrains Mono`，內文使用 `Inter` + `Noto Sans TC`
- **幾何鐵律**：單欄置左、滿版區塊、區塊間只用 1px `#3a3a3f` 橫線；不要格線框、卡片外框、燈泡/軌道 SVG、狀態列或發射台文案
- **禁用語彙**：移除 `//`、`MISSION`、`LAUNCH MANIFEST`、`SYSTEM ONLINE`、`PROFILE //` 等中二裝飾；改用 `ABOUT`、`ARCHIVES`、`GAMES`、`EXPLORE`

## 3. 首頁元件規格
### Hero
- `.sx-hero`：`min-height:100vh`（窄屏 `100svh`）、`display:flex;align-items:center`、黑底 + 右側火箭背景圖
- 背景圖路徑不可寫死 `/images/...`（會在 GitHub Pages 專案站壞掉）；由 `layouts/index.html` 以 inline style 注入 `--hero-bg: url('{{ "images/hero-bg.png" | relURL }}?v={{ now.Unix }}')`，CSS 以 `var(--hero-bg, none)` 消費，並保留漸層遮罩
- 文字層級：`.sx-hero-kicker` 讀 `.Params.eyebrow`、`.sx-hero-title` 讀 `.Params.hero_title`（`clamp(4rem,11vw,10rem) / 800 / line-height:.9`）、`.sx-hero-desc` 讀 `.Params.hero_subtitle`、一顆 `.Params.hero_button_label` 按鈕（`.Params.hero_button_url`）；預設值仍為 `BACKEND ENGINEER — TAIWAN` / `YAN-TING LAI` / `ABOUT →`
- 不得出現底部 Location / Focus / Status 狀態列

### 精選區塊
- 資料來源：`blog`、`sideprojects`、`games`；排除標題為 `test` 的草稿；最多 2 篇文章 + 1 篇專案 + 2 款遊戲，再按日期取前 4 篇
- `.sx-feature`：`min-height:72vh`、置中對齊、上方 1px `#3a3a3f` 線；`.sx-feature-inner` 最大寬度 780px 並靠左
- 內容只保留四件：`.sx-feature-meta`（`YYYY.MM.DD — 分類`，mono 小字）、`.sx-feature-title`（`clamp(1.8rem,4.2vw,3.4rem) / 800`）、`.sx-feature-summary`（一句話，`truncate 160`，`.95rem` 次要文字色）、一顆按鈕（文章 `READ →`，其他 `EXPLORE →`）
- 背景圖：若該篇有 `.Params.image`，`index.html` 會注入 `--feature-bg`，CSS 以深色左到右漸層疊圖顯示（保證文字可讀）；無圖片則維持純黑底
- 分類：文章用首個 category，其餘用 `upper .Section`，`SIDEPROJECTS` 顯示為 `PROJECTS`

### 底部導流
- `.sx-archive`：`min-height:60vh`、上方 1px 線；標題 `ARCHIVES`（`clamp(2.2rem,5.5vw,4.2rem)`）+ 一句說明
- 兩顆膠囊按鈕由 `.Params.archive_buttons` 渲染：`VIEW ALL ARCHIVES →` 連到文章列表、`VIEW ALL PROJECTS →` 連到專案列表；眉題與標題讀 `.Params.archive_kicker`、`.Params.archive_title`

## 4. 膠囊幽靈按鈕
```css
.sx-btn{
  border-radius:32px;
  background:rgba(240,240,250,.08);
  border:1px solid rgba(240,240,250,.35);
  color:#f0f0fa;
  font-size:13px;
  font-weight:600;
  letter-spacing:.14em;
  text-transform:uppercase;
  padding:13px 24px;
  transition:background .25s ease,color .25s ease,border-color .25s ease;
}
.sx-btn:hover,.sx-btn:focus-visible{background:#ffffff;color:#000000;border-color:#ffffff}
.sx-btn-arrow::after{content:'→'}
```
`.sx-btn-ghost` 與基底樣式相同，僅作為語意別名保留。

## 5. About 與內頁
- 維持純黑底 `#000000` 與冷白字 `#f0f0fa`，不使用淺色模式
- About：`.sx-profile-title` 大標題讀 `.Params.profile_title`（`ABOUT` / `關於我`），`.sx-profile-lead` 讀 `.Params.profile_lead`，不含 `//` 或 `MISSION`
- 技術棧與經歷皆使用 `.sx-spec-sheet` + `.sx-spec-row` 的極簡雙欄細線列表：以 `range .Params.specs`、`range .Params.experience` 渲染；左欄 `.sx-spec-label`（mono / 小字 / 灰色，讀 `label`）、右欄 `.sx-spec-value`（大字 / 800 / 冷白，讀 `value`，`description` 用 `<p>` 一般字級）
- 聯絡區 `.sx-comms-copy` 與按鈕分別讀 `.Params.contact_copy`、`.Params.contact_buttons`（label / url / external）；章節眉題與標題讀 `stack_*`、`experience_*`、`contact_*` 欄位
- 列表頁、文章頁、遊戲頁移除 `//` 前綴與「發射紀錄 / 任務」文案；按鈕、標籤、箭頭一律使用 `→`
- 列表/卡片/文章字級刻意克制：頁面標題 `clamp(2rem,5vw,3.6rem)`、列表標題 `1.35rem`、卡片標題 `1.35rem`、文章標題 `clamp(1.8rem,4.2vw,3rem)`、內文約 `.95rem`，避免巨型招牌感
- Footer 只保留版權、Hugo 與外部連結

## 6. 互動與動效
- 使用原生 `IntersectionObserver` 做捲動淡入（`.reveal` → `.in`），位移 18px、時長 .7s；`baseof.html` 以 `no-js/js` class 切換，CSS 只在 `.js` 時隱藏 `.reveal`，確保 JS 未載入/未觸發時內容仍可見
- Hover 只做填色、底線或箭頭位移 4–5px，不做誇張彈跳
- 尊重 `prefers-reduced-motion`

## 7. 開發防呆與紅線
1. 首頁與關於我的可變文字、規格表、經歷與按鈕一律放在 frontmatter，透過 `/admin/` 的 `pages` 集合或對應 Markdown 檔修改；不要在 template 寫死
2. 只維持純淨深色模式，不新增淺色/深色切換
3. 沿用 Hugo 現有模板結構與欄位（`.Title`、`.Params`、`.Content`、menus、i18n）；Sveltia 設定見 `hugo-site/static/admin/config.yml`
4. 改版後需通過 `hugo --source hugo-site --minify`

## 8. 線上路徑與破快取規範（GitHub Pages）
- `hugo-site/hugo.toml` 的 `baseURL` 必須是實際站點網址（本 repo：`https://larry369.github.io/`）。若設成不存在的網域（如 `https://github.io`）會導致 sitemap/canonical/絕對連結錯誤；若部署在子路徑（project pages）則應為 `https://<user>.github.io/<repo>/`。
- 模板內所有站內靜態資源一律用 Hugo 管線產 URL：`{{ "css/style.css" | relURL }}`、`{{ "js/main.js" | relURL }}`，圖片同理；禁止寫死 `/css/...`、`/images/...` 這類根路徑。
- CSS/JS/首屏背景圖連結一律加版本參數破快取：`?v={{ now.Unix }}`（見 `baseof.html` 與 `index.html` 的 `--hero-bg`）。
- CSS 內不要硬編碼站內圖片 URL；改由模板注入 CSS 變數（例：`--hero-bg`）再於 CSS 用 `var()`。
- `.github/workflows/deploy.yml` 建置命令固定為 `hugo --source hugo-site --destination ../public --minify -F`，並上傳 `./public`；不要改輸出目錄或遺漏 `--source hugo-site`。

## 8. 檔案地圖
### 版面
- `hugo-site/layouts/index.html`：Hero + 單欄滿版精選區塊 + 底部導流（文字讀首頁 frontmatter）
- `hugo-site/layouts/_default/baseof.html`：全站骨架與字體載入
- `hugo-site/layouts/_default/profile.html`：About 雙欄細線列表（specs / experience / contact 由 frontmatter 渲染）

### 內容與 CMS
- `hugo-site/content/_index.md`、`hugo-site/content/about.md`：首頁與關於我的可變文字、specs、experience、按鈕資料來源
- `hugo-site/content/_index.en.md`、`hugo-site/content/about.en.md`：英文版鏡像 frontmatter（不納入 CMS `pages` 集合）
- `hugo-site/static/admin/config.yml`：Sveltia CMS `pages` files 集合定義
- `hugo-site/layouts/_default/list.html`、`single.html`：文章列表與內頁
- `hugo-site/layouts/sideprojects/`、`games/`、`skills/`：分類列表與內頁
- `hugo-site/layouts/partials/header.html`、`footer.html`、`comments.html`

### 樣式與資源
- `hugo-site/static/css/style.css`：全站視覺系統（純黑、冷白、膠囊按鈕、85vh 區塊、1px 分隔線）
- `hugo-site/static/images/hero-bg.png`：Hero 右側火箭背景圖
- `hugo-site/static/js/main.js`：行動選單 + IntersectionObserver

### 現行主要 CSS Class
- 導覽/頁尾：`.sx-nav`, `.sx-nav-inner`, `.sx-brand`, `.sx-nav-links`, `.sx-lang`, `.sx-menu-btn`, `.sx-mobile-menu`, `.sx-footer`, `.sx-footer-inner`
- 首頁：`.sx-hero`, `.sx-hero-inner`, `.sx-hero-kicker`, `.sx-hero-title`, `.sx-hero-desc`, `.sx-feature`, `.sx-feature-inner`, `.sx-feature-meta`, `.sx-feature-title`, `.sx-feature-summary`, `.sx-archive`, `.sx-archive-inner`, `.sx-archive-kicker`, `.sx-archive-title`
- 通用：`.sx-container`, `.sx-section`, `.sx-kicker`, `.sx-eyebrow`, `.sx-section-title`, `.sx-actions`, `.sx-btn`, `.sx-btn-arrow`, `.sx-btn-ghost`, `.reveal`
- 列表/內頁：`.sx-page-head`, `.sx-page-title`, `.sx-list`, `.sx-list-row`, `.sx-card-grid`, `.sx-card`, `.sx-article`, `.sx-article-title`, `.sx-prose`, `.sx-post-nav`
- About：`.sx-profile-shell`, `.sx-profile-hero`, `.sx-profile-title`, `.sx-spec-sheet`, `.sx-spec-row`, `.sx-spec-label`, `.sx-spec-value`, `.sx-comms`

（本檔已依一屏一區塊改版與 Sveltia 單頁資料結構同步更新）
