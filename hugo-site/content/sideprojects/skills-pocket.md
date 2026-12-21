---
title: Skills Pocket
date: 2026-12-21T14:03:00
description: 告別在不同專案資料夾或 AI 開發工具之間手動複製貼上 SKILL.md 的繁瑣流程。這款擴充套件提供直覺的視覺化管理介面，讓你輕鬆整理可重複使用的 AI Agent 技能、即時掌握 Token 消耗，並確保所有工作區保持同步。
impact: 多專案共用skills、收納專案skills 進共用庫，隨時可以移除共用
tech:
  - skills
  - extensions
link: ''
repo: https://github.com/larry369/skills-pocket-vscode
image: /images/uploads/pasted-image-1797862541885.png
featured: false
draft: false
---

核心功能

- **清爽的側邊欄樹狀檢視（Activity Bar Tree View）：** 無需離開編輯器，即可在專屬的側邊欄中集中瀏覽、分類與檢視所有全域及本機的 `SKILL.md` 技能庫。
- **無痛連結（Symlinks 與 Junctions）：** 透過系統原生的符號連結（Symlink）或目錄聯接（Windows Junction），將共用的技能庫直接掛載到特定專案或 AI 工具目錄（如 Claude Code、Cursor 等），修改一處即可全域同步更新。
- **獨立目標連線管理（Per-Target Management）：** 針對不同的專案或 AI 工具，精準控制並檢視個別啟用的技能連線狀態，隨時一鍵開啟或中斷連結。
- **即時 Token 數量估算：** 直接在介面中查看每個 `SKILL.md` 檔案的預估 Token 數，幫助你精簡提示詞指令，避免過度佔用 AI 的上下文視窗（Context Window）。
- **跨專案與多工具同步：** 無需產生重複檔案，就能在多個工作區與團隊成員之間維持一致的 AI 工作流規範。

為什麼需要這個套件？

隨著 AI 程式設計助手越來越依賴結構化的 `SKILL.md` 來執行特定工作流，分散在各個專案中的技能檔很容易變得難以維護。透過作業系統層級的連結機制與視覺化 Token 監控，你可以為所有 AI Agent 技能建立「單一事實來源（Single Source of Truth）」，大幅提升開發與維護效率。
