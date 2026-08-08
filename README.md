# 賴彥廷 · 個人網站

Hugo 靜態網站，部署於 GitHub Pages。

## 專案結構

```
larrylai/
├── hugo-site/     # Hugo 站點（內容與佈景主題）
│   ├── content/   # 頁面內容（首頁、關於、專案作品）
│   ├── layouts/   # 版型模板
│   ├── static/    # CSS / JS / 圖片
│   └── hugo.toml  # 站點設定
└── public/        # 建置輸出的靜態檔案（會重新產生，勿手動編輯）
```

## 本地預覽

需要先安裝 [Hugo（extended 版）](https://gohugo.io/installation/)。

```powershell
# 開發模式：即時預覽 http://localhost:1313
hugo server --source hugo-site

# 連草稿一起預覽（draft: true 的文章）
hugo server -D --source hugo-site
```

按 `Ctrl+C` 停止伺服器。

## 產出靜態檔案

```powershell
hugo --source hugo-site --destination ../public --minify
```

## 部署

推送到 `master` 分支後，GitHub Actions（`.github/workflows/deploy.yml`）會自動建置並部署到 GitHub Pages。無需手動處理。
