---
title: 白話搞懂 AI Agent 和 Agent Skills：新員工與 SOP 手冊的差別
date: 2026-12-10T11:23:00
description: |-
  AI Agent 是會動手做事的助理，Agent Skills 則是他遇到特定任務才翻開的 SOP 手冊。 
  • 兩者分工：Agent 負責拆步驟、看檔案、跑指令；Skill 負責固定格式、流程與檢查清單，讓結果每次一致。
  • 跟 MCP 的差別：MCP 像門禁卡，幫 AI 連系統拿資料；Skill 規定拿到資料後怎麼整理。
  • Skill 結構：核心只有 SKILL.md（寫何時用、怎麼做），需要時再加 references/、scripts/、assets/；平常只看簡介，用到才讀全文。
  • 放置位置：分「專案內（團隊共用）」與「家目錄 ~/（個人全域）」，常見目錄有 .agents/skills/、.claude/skills/、.codex/skills/、.github/skills/、.cursor/skills/、.gemini/skills/。
  • 跨工具提醒：不同工具支援的目錄不完全相通，想省事可留一份正本，其餘用 symlink 同步。
  • 起步作法：從每週重複的小事開始，先寫好 SKILL.md 與清楚的觸發說明；用別人的 Skill 前先檢查內容與腳本。
categories:
  - AI
tags:
  - Agent Skills
  - AI Agent
  - MCP
  - Claude Code
  - GitHub Copilot
image: ''
draft: false
---

# 白話搞懂 AI Agent 和 Agent Skills：新員工與 SOP 手冊的差別

很多人剛接觸這兩個詞會搞混，其實用一句話就能分開：

* **AI Agent** 是「**會自己動手做事的人**」
* **Agent Skills** 是「**放在他桌上的 SOP 手冊**」

以前用聊天機器人，比較像你問一句、他答一句；**AI Agent** 則像新來的助理，你給他一個目標，他會自己拆步驟、看檔案、跑指令、檢查結果，直到把事情做完。

問題是，聰明的新人不一定懂你家的規矩。這時候就需要 **Agent Skills**：把重複的作法寫成一個資料夾，讓 AI 遇到那件事時自己翻出來照做，不用每次重講。

---

## 用一個例子秒懂兩者差別

假設你請 AI 幫你「整理週報」。

* **只有 AI Agent**：他會幫你整理，但每次格式都不一樣——這週寫條列、下週寫長文，還常漏掉「下週風險」。
* **AI Agent + `weekly-report` Skill**：你丟一句「幫我生這週週報」，Agent 看到任務符合手冊說明，就會自動打開 `weekly-report/SKILL.md`，照裡面的格式、語氣和檢查清單交差。

換句話說，**換一個 Agent，手冊還能沿用；同一位 Agent，也能同時學好幾本手冊**——寫 commit 一本、審 PR 一本、整理週報再一本。

| 項目 | AI Agent | Agent Skills |
| --- | --- | --- |
| 白話比喻 | 會做事的助理 | 某件事的 SOP 手冊 |
| 負責什麼 | 規劃、呼叫工具、把任務跑完 | 規定步驟、格式、地雷與範本 |
| 沒有對方會怎樣 | 做得出來，但每次習慣不同 | 只是一疊文件，沒人去執行 |

順帶一提，常一起出現的 **MCP** 像是「門禁卡與帳號」，讓 AI 能進系統拿資料；**Skill** 則是拿到資料後「該怎麼整理」。

---

## 一份 Skill 裡面長什麼樣？

不管給哪家 AI 用，Skill 本體都長得差不多，遵循 [Agent Skills 開放標準](https://agentskills.io/home "Agent Skills overview")：

```text
weekly-report/
├── SKILL.md       # 必備：這本手冊何時用、步驟怎麼走
├── references/    # 選配：背景規則、名詞對照、長文件
├── scripts/       # 選配：不想叫 AI 硬算時的小腳本
└── assets/        # 選配：現成範本、固定素材
```

它省空間的原因很單純：AI 平常不會把整本手冊背起來，只先看名稱和簡短用途；真的要寫週報時，才翻開完整內容。

---

## 各家 AI 去哪裡讀資料夾？

手冊寫法大致相通，煩的是**每家 AI 習慣翻的抽屜不太一樣**。通常分成兩種位置：

* **專案資料夾**：只給這個 repo 用，適合放進 Git 跟團隊共用
* **電腦家目錄（`~/`）**：你開哪個專案都能用

| 工具 | 專案內路徑 | 個人全域路徑 |
| --- | --- | --- |
| **共通慣例** | `.agents/skills/<skill>/` | `~/.agents/skills/<skill>/` |
| **Claude Code** | `.claude/skills/<skill>/` | `~/.claude/skills/<skill>/` |
| **Codex CLI** | `.codex/skills/<skill>/` | `~/.codex/skills/<skill>/` |
| **GitHub Copilot** | `.github/skills/<skill>/` | `~/.copilot/skills/<skill>/` |
| **Cursor** | `.cursor/skills/<skill>/` | `~/.cursor/skills/<skill>/` |
| **Gemini CLI** | `.gemini/skills/<skill>/` | `~/.gemini/skills/<skill>/` |

實際放進專案時，大概會長這樣：

```text
my-project/
├── .agents/
│   └── skills/
│       └── weekly-report/
│           └── SKILL.md
├── .claude/
│   └── skills/
│       └── weekly-report/
│           └── SKILL.md
└── README.md
```

### 跨工具共用時最常踩的坑

* **別以為放 `.agents/skills/` 就全部通吃**：像 [GitHub Copilot 文件](https://medium.com/@skillselion/one-skills-folder-for-github-copilot-and-claude-code-a1d2152e6a86 "GitHub Copilot and Claude Code skills folders") 支援讀取專案內的 `.agents/skills/` 與 `.claude/skills/`，但 Claude Code 預設主要認 `.claude/skills/` 和 `~/.claude/skills/`，不會自動幫你掃所有工具的目錄。
* **同一套工具也可能分家**：路徑常會隨 CLI、IDE 外掛或桌面版更新而微調，動手前還是以該工具當下的設定為準。
* **不想複製貼上多份**：實務上常選一個資料夾當「正本」，其他路徑用 symlink（符號連結）指過去，改一次就全部同步。

---

## 新手開始寫的第一步

1. **挑一件你每週都在重複講的事**，別一上來就想寫「全能工程師手冊」。
2. **先寫 `SKILL.md` 就好**，`references/`、`scripts/`、`assets/` 等真的覺得太長再拆。
3. **把「什麼時候該翻這本」寫白話一點**；兩本手冊寫得太像，AI 很容易拿錯本。
4. **撿別人的 Skill 前先看內容**：裡面可能藏腳本，先看過再放進專案比較安心。
