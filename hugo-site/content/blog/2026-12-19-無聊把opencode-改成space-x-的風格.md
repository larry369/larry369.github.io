---
title: 無聊把Opencode 改成space X 的風格
date: 2026-12-17T14:27:00
description: 無聊把 OpenCode (v2.6.4) 改造成 SpaceX 航太風格的完整步驟與檔案內容
categories:
  - 太無聊
tags:
  - opencode
image: /images/uploads/20261219-142754.png
draft: false
---

<<<<<<< HEAD
本指南整理了將 OpenCode (v2.6.4) 改造成 SpaceX 航太風格的完整步驟與檔案內容，包含：
=======
---
title: OpenCode 2.6.4 改造 SpaceX 專屬風格完整指南
date: 2026-12-19
---

最近每天都在用 OpenCode 寫程式，雖然原本的介面已經很順手，但看久了總覺得少了一點味道。剛好自己對航太風格跟極簡深色介面比較有感，乾脆直接動手把 OpenCode 2.6.4 改造成 SpaceX 專屬風格。

整個改造其實很單純，只動到三個地方：
>>>>>>> 3dcf7065dd162c0a1718a16b9d3a9c5dfcd71234

1. **配色主題（`spacex.json`）**：把背景設成透明，搭配深海藍與冷灰色的色階，讓終端機底圖能自然透出來。
2. **介面設定（`cli.json`）**：套用新主題、開啟 TPS 顯示，並把游標與側邊欄調整成比較俐落的樣式。
3. **首頁 Logo（`patch_spacex.py`）**：因為原版把 `opencode` 大字寫死在執行檔裡，所以寫了一支小腳本直接替換裡面的 UTF-16LE 像素字元，把左半邊灰色區塊改成 `space`，右半邊純白區塊留給 `x`。

## 一、建立 SpaceX 專屬配色主題（`spacex.json`）

- **Windows 路徑**：`C:\Users\larry\.config\opencode\themes\spacex.json`
- **macOS / Linux 路徑**：`~/.config/opencode/themes/spacex.json`
