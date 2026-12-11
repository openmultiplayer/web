---
title: 远程控制台 (RCON)
sidebar_label: 远程控制台 (RCON)
description: 远程服务器管理。
tags: ["server", "rcon", "administration"]
---

**远程控制台**（RCON）是一个无需进入游戏即可管理服务器的命令行工具。自 0.3b 版本起，**远程控制台**已从**服务器浏览器**中移除。此后需通过以下方式访问**远程 RCON**：

1. 打开文本编辑器
2. 输入指令格式：`rcon.exe IP PORT RCON-PASS`（替换为实际服务器参数）
3. 保存为 `rcon.bat` 批处理文件
4. 将文件放置于 GTA 游戏目录的 `rcon.exe` 同级位置
5. 运行 `rcon.bat`
6. 输入所需指令

![远程控制台界面](https://assets.open.mp/assets/images/server/rcon.jpg)

:::note

在服务器浏览器中输入命令时无需添加 `/rcon` 前缀，添加后命令将无法执行。例如要重启服务器，只需输入 `gmx` 并回车即可。祝你使用愉快！

:::
