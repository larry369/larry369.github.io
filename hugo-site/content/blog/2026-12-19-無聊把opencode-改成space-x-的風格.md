---
title: 無聊把Opencode 改成space X 的風格
date: 2026-12-17T14:27:00
description: 無聊把 OpenCode (v2.6.4) 改造成 SpaceX 航太風格的完整步驟與檔案內容
categories:
  - 太無聊
tags:
  - opencode
image: ''
draft: false
---

# ---

title: OpenCode 2.6.4 改造 SpaceX 專屬風格完整指南

date: 2026-12-19

\---

\# OpenCode 2.6.4 改造 SpaceX 專屬風格完整指南

本指南整理了將 OpenCode (v2.6.4) 改造成 SpaceX 航太風格的完整步驟與檔案內容，包含：

\* 專屬 SpaceX 透明深海藍配色主題（\`spacex.json\`）

\* 啟用主題與介面設定（\`cli.json\`）

\* 首頁「opencode」大字替換為「spacex」（\`space\` 全灰＋\`x\` 純白）（\`patch_spacex.py\`）

\---

\## 第一步：建立 SpaceX 專屬配色主題 (\`spacex.json\`)

在你的使用者設定目錄下建立（或覆蓋）主題檔案：

\* \*\*Windows 路徑\*\*：\`C:\Users\larry\\.config\opencode\themes\spacex.json\`

\* \*\*macOS / Linux 路徑\*\*：\`\~/.config/opencode/themes/spacex.json\`

\### 檔案內容 (\`spacex.json\`)

\`\`\`json

{

  "$schema": "https://opencode.ai/theme.json",

  "base": {

    "categorical": [

      "accent",

      "interactive",

      "cyan",

      "purple",

      "green"

    ],

    "text": {

      "base": "$hue.gray.200",

      "muted": "$hue.gray.500",

      "faint": "$hue.gray.600",

      "selection": "$hue.gray.100",

      "action": {

        "primary": {

          "base": "$hue.blue.300",

          "$hovered": "$hue.blue.200",

          "$focused": "$hue.blue.200",

          "$pressed": "$hue.blue.100",

          "$selected": "$hue.blue.200",

          "$disabled": "$hue.gray.600"

        },

        "secondary": {

          "base": "$hue.gray.300",

          "$hovered": "$hue.gray.100",

          "$focused": "$hue.gray.100",

          "$pressed": "$hue.gray.200",

          "$selected": "$hue.gray.100",

          "$disabled": "$hue.gray.600"

        },

        "destructive": {

          "base": "#ef4444",

          "$hovered": "#f87171",

          "$focused": "#f87171",

          "$pressed": "#fca5a5",

          "$selected": "#f87171",

          "$disabled": "#475569"

        }

      },

      "formfield": {

        "base": "$hue.gray.200",

        "$hovered": "$hue.gray.100",

        "$focused": "$hue.gray.100",

        "$pressed": "$hue.gray.100",

        "$selected": "$hue.gray.100",

        "$disabled": "$hue.gray.600"

      },

      "feedback": {

        "info": {

          "base": "$hue.blue.200"

        },

        "success": {

          "base": "$hue.green.400"

        },

        "warning": {

          "base": "$hue.yellow.400"

        },

        "error": {

          "base": "#dc2626"

        }

      }

    },

    "background": {

      "base": "transparent",

      "selection": "$hue.blue.400",

      "raised": {

        "base": "transparent",

        "high": "$hue.gray.900",

        "max": "$hue.gray.800"

      },

      "action": {

        "primary": {

          "base": "$hue.blue.400",

          "$hovered": "$hue.blue.500",

          "$focused": "$hue.blue.500",

          "$pressed": "$hue.blue.600",

          "$selected": "$hue.blue.400",

          "$disabled": "$hue.gray.800"

        },

        "secondary": {

          "base": "transparent",

          "$hovered": "$hue.gray.800",

          "$focused": "$hue.gray.800",

          "$pressed": "$hue.gray.700",

          "$selected": "$hue.gray.800",

          "$disabled": "transparent"

        },

        "destructive": {

          "base": "$hue.red.800",

          "$hovered": "$hue.red.700",

          "$focused": "$hue.red.700",

          "$pressed": "$hue.red.600",

          "$selected": "$hue.red.700",

          "$disabled": "$hue.gray.800"

        }

      },

      "formfield": {

        "base": "transparent",

        "$hovered": "transparent",

        "$focused": "transparent",

        "$pressed": "transparent",

        "$selected": "transparent",

        "$disabled": "transparent"

      },

      "feedback": {

        "info": {

          "base": "$hue.blue.800"

        },

        "success": {

          "base": "$hue.green.800"

        },

        "warning": {

          "base": "$hue.yellow.800"

        },

        "error": {

          "base": "$hue.red.800"

        }

      }

    },

    "border": {

      "base": "$hue.gray.800",

      "active": "$hue.blue.300",

      "subtle": "$hue.gray.900"

    },

    "scrollbar": {

      "base": "$hue.gray.700",

      "$hovered": "$hue.blue.300"

    },

    "diff": {

      "text": {

        "added": "$hue.green.300",

        "removed": "$hue.red.300",

        "context": "$hue.gray.400",

        "hunkHeader": "$hue.blue.300"

      },

      "background": {

        "added": "transparent",

        "removed": "transparent",

        "context": "transparent"

      },

      "highlight": {

        "added": "$hue.green.200",

        "removed": "$hue.red.200"

      },

      "lineNumber": {

        "text": "$hue.gray.600",

        "background": {

          "added": "transparent",

          "removed": "transparent"

        }

      }

    },

    "syntax": {

      "comment": "$hue.gray.500",

      "keyword": "$hue.blue.300",

      "function": "$hue.blue.200",

      "variable": "$hue.gray.200",

      "string": "$hue.green.300",

      "number": "$hue.yellow.400",

      "type": "$hue.gray.300",

      "operator": "$hue.blue.300",

      "punctuation": "$hue.gray.400"

    },

    "markdown": {

      "text": "$hue.gray.200",

      "heading": "$hue.blue.300",

      "link": "$hue.blue.200",

      "linkText": "$hue.blue.300",

      "code": "$hue.green.300",

      "blockQuote": "$hue.gray.400",

      "emphasis": "$hue.gray.300",

      "strong": "$hue.gray.100",

      "horizontalRule": "$hue.gray.800",

      "listItem": "$hue.blue.300",

      "listEnumeration": "$hue.blue.200",

      "image": "$hue.blue.300",

      "imageText": "$hue.blue.200",

      "codeBlock": "$hue.gray.200"

    },

    "@dialog": {

      "background": {

        "base": "$hue.gray.900",

        "raised": {

          "base": "$hue.gray.900",

          "high": "$hue.gray.800",

          "max": "$hue.gray.700"

        }

      }

    }

  },

  "light": {

    "hue": {

      "gray": {

        "100": "#0f172a",

        "200": "#1e293b",

        "300": "#334155",

        "400": "#475569",

        "500": "#64748b",

        "600": "#94a3b8",

        "700": "#cbd5e1",

        "800": "#e2e8f0",

        "900": "#f8fafc"

      },

      "red": {

        "100": "#7f1d1d",

        "200": "#991b1b",

        "300": "#b91c1c",

        "400": "#dc2626",

        "500": "#ef4444",

        "600": "#f87171",

        "700": "#fca5a5",

        "800": "#fecaca",

        "900": "#fef2f2"

      },

      "orange": {

        "100": "#7c2d12",

        "200": "#9a3412",

        "300": "#c2410c",

        "400": "#ea580c",

        "500": "#f97316",

        "600": "#fb923c",

        "700": "#fdba74",

        "800": "#fed7aa",

        "900": "#fff7ed"

      },

      "yellow": {

        "100": "#78350f",

        "200": "#92400e",

        "300": "#b45309",

        "400": "#d97706",

        "500": "#f59e0b",

        "600": "#fbbf24",

        "700": "#fcd34d",

        "800": "#fde68a",

        "900": "#fffbeb"

      },

      "green": {

        "100": "#064e3b",

        "200": "#065f46",

        "300": "#047857",

        "400": "#059669",

        "500": "#10b981",

        "600": "#34d399",

        "700": "#6ee7b7",

        "800": "#a7f3d0",

        "900": "#ecfdf5"

      },

      "cyan": {

        "100": "#164e63",

        "200": "#155e75",

        "300": "#0e7490",

        "400": "#0891b2",

        "500": "#06b6d4",

        "600": "#22d3ee",

        "700": "#67e8f9",

        "800": "#a5f3fc",

        "900": "#ecfeff"

      },

      "blue": {

        "100": "#003355",

        "200": "#005288",

        "300": "#0369a1",

        "400": "#0284c7",

        "500": "#0ea5e9",

        "600": "#38bdf8",

        "700": "#7dd3fc",

        "800": "#bae6fd",

        "900": "#f0f9ff"

      },

      "purple": {

        "100": "#4c1d95",

        "200": "#5b21b6",

        "300": "#6d28d9",

        "400": "#7c3aed",

        "500": "#8b5cf6",

        "600": "#a78bfa",

        "700": "#c4b5fd",

        "800": "#ddd6fe",

        "900": "#f5f3ff"

      },

      "accent": "$hue.blue",

      "interactive": "$hue.cyan",

      "neutral": "$hue.gray"

    }

  },

  "dark": {

    "hue": {

      "gray": {

        "100": "#ffffff",

        "200": "#f1f5f9",

        "300": "#cbd5e1",

        "400": "#94a3b8",

        "500": "#64748b",

        "600": "#475569",

        "700": "#334155",

        "800": "#1e293b",

        "900": "#0b1120"

      },

      "red": {

        "100": "#fecaca",

        "200": "#fca5a5",

        "300": "#f87171",

        "400": "#ef4444",

        "500": "#dc2626",

        "600": "#b91c1c",

        "700": "#991b1b",

        "800": "#7f1d1d",

        "900": "#450a0a"

      },

      "orange": {

        "100": "#fed7aa",

        "200": "#fdba74",

        "300": "#fb923c",

        "400": "#f97316",

        "500": "#ea580c",

        "600": "#c2410c",

        "700": "#9a3412",

        "800": "#7c2d12",

        "900": "#431407"

      },

      "yellow": {

        "100": "#fde68a",

        "200": "#fcd34d",

        "300": "#fbbf24",

        "400": "#f59e0b",

        "500": "#d97706",

        "600": "#b45309",

        "700": "#92400e",

        "800": "#78350f",

        "900": "#451a03"

      },

      "green": {

        "100": "#a7f3d0",

        "200": "#6ee7b7",

        "300": "#34d399",

        "400": "#10b981",

        "500": "#059669",

        "600": "#047857",

        "700": "#065f46",

        "800": "#064e3b",

        "900": "#022c22"

      },

      "cyan": {

        "100": "#a5f3fc",

        "200": "#67e8f9",

        "300": "#22d3ee",

        "400": "#06b6d4",

        "500": "#0891b2",

        "600": "#0e7490",

        "700": "#155e75",

        "800": "#164e63",

        "900": "#083344"

      },

      "blue": {

        "100": "#bae6fd",

        "200": "#7dd3fc",

        "300": "#38bdf8",

        "400": "#005288",

        "500": "#0284c7",

        "600": "#0369a1",

        "700": "#075985",

        "800": "#0c4a6e",

        "900": "#082f49"

      },

      "purple": {

        "100": "#ddd6fe",

        "200": "#c4b5fd",

        "300": "#a78bfa",

        "400": "#8b5cf6",

        "500": "#7c3aed",

        "600": "#6d28d9",

        "700": "#5b21b6",

        "800": "#4c1d95",

        "900": "#2e1065"

      },

      "accent": "$hue.blue",

      "interactive": "$hue.cyan",

      "neutral": "$hue.gray"

    }

  }

}

\`\`\`

\> \*\*關鍵提示\*\*：OpenCode 2.6.4 要求 \`feedback\` 底下必須包一層 \`{ "base": "..." }\` 物件，\`background\` 設為 \`"transparent"\` 即可透出你的終端機星艦背景圖。

\---

\## 第二步：設定 OpenCode 啟用主題 (\`cli.json\`)

打開或建立設定檔：

\* \*\*Windows 路徑\*\*：\`C:\Users\larry\\.config\opencode\cli.json\`

\* \*\*macOS / Linux 路徑\*\*：\`\~/.config/opencode/cli.json\`

\### 檔案內容 (\`cli.json\`)

\`\`\`json

{

  "$schema": "https://opencode.ai/cli.json",

  "theme": {

    "name": "spacex",

    "mode": "dark"

  },

  "cursor": {

    "style": "line",

    "blinking": true

  },

  "diffs": {

    "wrap": "word"

  },

  "session": {

    "sidebar": "auto",

    "scrollbar": false,

    "thinking": "hide",

    "tps": true

  },

  "animations": true

}

\`\`\`

\---

\## 第三步：將首頁大字 \`opencode\` 替換為 \`spacex\` (\`patch_spacex.py\`)

因為 OpenCode 2.6.4 將首頁中央 Logo 寫死在執行檔中，我們透過 Python 腳本直接替換執行檔內部的 UTF-16LE 像素字元：

\* \*\*左半邊 19 字元寬（灰色區塊）\*\*：完整放入 \`space\`（5 個字母全部統一灰色）

\* \*\*右半邊 19 字元寬（純白區塊）\*\*：只放 \`x\`（保持亮白色突出）

\### 檔案內容 (\`patch_spacex.py\`)

將以下程式碼存成 \`patch_spacex.py\`（可放在桌面或 \`C:\Users\larry\patch_spacex.py\`）：

\`\`\`python

import os

import shutil

exe_path = r"C:\Users\larry\AppData\Roaming\nvm\v20.19.0\node_modules\\@opencode\cli\bin\opencode.exe"

bak_path = exe_path + ".bak"

shutil.copy2(bak_path, exe_path)

with open(exe_path, "rb") as f:

    data = f.read()

\# 嚴格精算每行 19 字元：s(3) + 1 + p(3) + 1 + a(3) + 1 + c(3) + 1 + e(3) = 19 字元

EXACT_PATCHES = [

    # --- 左半邊 19 格（全部灰色）：s   p   a   c   e ---

    ("█▀▀█ █▀▀█ █▀▀█ █▀▀▄", "█▀▀ █▀█ █▀█ █▀▀ █▀▀"),

    ("█\_\_█ █\_\_█ █^^^ █\_\_█", "▀▀█ █ █ █▀█ █   █▀▀"),

    ("▀▀▀▀ █▀▀▀ ▀▀▀▀ ▀\~\~▀", "▀▀▀ █▀▀ ▀ ▀ ▀▀▀ ▀▀▀"),

    # --- 右半邊 19 格（全部純白）：x ---

    ("             ▄     ", "                   "),

    ("█▀▀▀ █▀▀█ █▀▀█ █▀▀█", " ▀▄ ▄▀             "),

    ("█\_\_\_ █\_\_█ █\_\_█ █^^^", "  ▄▀▄              "),

    ("▀▀▀▀ ▀▀▀▀ ▀▀▀▀ ▀▀▀▀", " ▀   ▀             "),

]

replaced = 0

for old_s, new_s in EXACT_PATCHES:

    assert len(old_s) == len(new_s), f"長度不符 ({len(old_s)} != {len(new_s)}): {old_s} vs {new_s}"

    old_b = old_s.encode("utf-16-le")

    new_b = new_s.encode("utf-16-le")

    if old_b in data:

        data = data.replace(old_b, new_b)

        replaced += 1

with open(exe_path, "wb") as f:

    f.write(data)

print(f"完美完工！共替換 {replaced} / 7 組字元。")

\`\`\`

\### 執行方式（Windows PowerShell / CMD）

先強制結束背景執行中的 OpenCode（避免檔案被鎖定）：

\`\`\`bash

taskkill /F /IM opencode.exe

\`\`\`

執行替換腳本：

\`\`\`bash

py patch_spacex.py

\`\`\`

重新啟動 \`opencode\` 即可看到完整效果！

\---

\## 日後維護與還原備忘

\* \*\*如果更新了 OpenCode 版本\*\*：執行 \`opencode upgrade\` 或 \`npm update\` 後，執行檔會被覆蓋回預設 Logo。請先刪除舊的 \`opencode.exe.bak\` 備份檔，再重新執行一次 \`py patch_spacex.py\`。

\* \*\*如果想還原回原版 Logo\*\*：關閉 OpenCode 後，刪掉 \`opencode.exe\`，再把 \`opencode.exe.bak\` 重新命名為 \`opencode.exe\` 即可。
