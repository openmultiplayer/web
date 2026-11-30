---
title: 常见问题
sidebar_label: 常见问题
description: 关于 open.mp、其服务端、脚本编写与联机游玩的常见问题速答。
sidebar_position: 0.5
tags: ["getting started", "faq"]
---

import { Faq, FaqGroup, FaqItem } from "@site/src/components/Faq";

# 常见问题

关于在 open.mp 上联机游玩、架设服务器和编写脚本的常见问题速答。

<Faq>

## 通用

<FaqGroup>

<FaqItem question="什么是 open.mp？">

open.mp（Open Multiplayer）是《侠盗猎车手：圣安地列斯》的一个多人联机模组。它重写了 SA-MP（San Andreas Multiplayer）服务端，并保持完全向后兼容：

- **玩家**用现有的客户端即可加入 open.mp 服务器。
- **服主**可以继续使用自己的游戏模式、滤镜脚本和绝大多数插件。
- **脚本编写者**能获得数百个新的函数与回调，以及大量 SA-MP 长期遗留问题的修复。

</FaqItem>

<FaqItem question="open.mp 是免费的吗？">

是的。服务端、启动器和本文档全部免费，代码在 [GitHub](https://github.com/openmultiplayer/open.mp) 上开源。如果你想支持开发，可以[在 Open Collective 上捐款](https://opencollective.com/openmultiplayer)。

</FaqItem>

<FaqItem question="open.mp 与 SA-MP 有什么不同？">

SA-MP 已停止开发，遗留的缺陷和限制一直存在；open.mp 则由社区持续开发。简而言之：

- 已知的漏洞利用与崩溃问题都已修复。
- 新增大量[函数与回调](server/omp-functions)，例如几乎所有可设置的值都有了对应的读取函数。
- 内置 [NPC 组件](scripting/functions/NPC_Create)，不再需要 FCNPC。
- 全新的 [config.json](server/config.json)，配置项比 `server.cfg` 更多。
- 提供 [open.mp 启动器](/downloads/launcher)，用于查找并加入服务器。

</FaqItem>

</FaqGroup>

## 游玩

<FaqGroup>

<FaqItem question="如何进入 open.mp 服务器游玩？">

1. 已安装 PC 版《侠盗猎车手：圣安地列斯》**v1.0**。Steam 版和 Rockstar Games Launcher 版需要[先降级](#我需要哪个版本的-gta-san-andreas)。
2. 下载并安装 [open.mp 启动器](/downloads/launcher)。
3. 从启动器的服务器列表或[服务器页面](/servers)中挑一个服务器加入。

</FaqItem>

<FaqItem question="我需要哪个版本的 GTA: San Andreas？">

PC 版 **v1.0（美版或欧版）**。其他版本，例如 v2.0 以及通过 Steam 或 Rockstar Games Launcher 销售的版本，必须先用降级补丁降到 v1.0 才能使用。[常见客户端问题](client/CommonClientIssues#出现san-andreas-无法找到错误)页面提供了一个降级补丁的下载链接。

</FaqItem>

<FaqItem question="我还能继续使用原来的 SA-MP 客户端吗？">

可以。open.mp 服务器接受 SA-MP 客户端，你可以用现有的客户端直接加入。不过 [open.mp 启动器](/downloads/launcher)的服务器浏览器仍然值得安装。

</FaqItem>

<FaqItem question="游戏无法启动或经常崩溃，该怎么办？">

大多数问题都能在[常见客户端问题](client/CommonClientIssues)中找到答案，包括“San Andreas 无法找到”、只加载单机模式，以及车辆爆炸时崩溃。如果崩溃提示了具体地址，请到[崩溃地址](client/CrashAddresses)中查询。

</FaqItem>

<FaqItem question="可以在 Linux 上玩吗？">

可以，通过 Wine 运行。[在 Linux 上游玩](client/ClientOnLinux)中有完整的配置步骤。

</FaqItem>

</FaqGroup>

## 架设服务器

<FaqGroup>

<FaqItem question="如何架设服务器？">

1. 从[服务端下载页](/downloads/server)下载适用于 Windows 或 Linux 的服务端。
2. 解压后，把游戏模式放进 `gamemodes` 文件夹，并在 `config.json` 中指定：

   ```json
   "pawn": {
       "main_scripts": ["your_gamemode 1"]
   }
   ```

3. Windows 上运行 `omp-server.exe`，Linux 上运行 `./omp-server`。

[安装指南](server/Installation)给出了配有截图的完整步骤。如果使用 Linux 机器，请参阅 [Linux 服务器指南](server/LinuxServerInstallation)。

</FaqItem>

<FaqItem question="我的 SA-MP 游戏模式可以直接用吗？">

可以。把 SA-MP 的 include 换成 open.mp 的，然后重新编译：

```pawn
// #include <a_samp>
#include <open.mp>
```

编译器现在可能会就标签不匹配或旧式拼写给出警告。这些警告不会影响脚本运行。你可以逐个修复，也可以在迁移期间先屏蔽它们：

```pawn
#define NO_TAGS
#define MIXED_SPELLINGS
#include <open.mp>
```

常见警告可参阅[编译错误与警告处理](server/Installation#编译错误与警告处理)。

</FaqItem>

<FaqItem question="SA-MP 插件可以用吗？">

大部分可以。把它们放进 `plugins` 文件夹，并在 `config.json` 中列出：

```json
"pawn": {
    "legacy_plugins": ["crashdetect", "mysql", "streamer"]
}
```

少数插件需要额外注意：

- **Pawn.CMD、Pawn.RakNet、sampvoice、sscanf 等**有专门的 open.mp 版本，需要改放到 `components` 文件夹。
- **YSF** 并非必需：open.mp 已内置它的大部分原生函数。
- **FCNPC** 已被内置的 NPC 组件取代。

[安装指南](server/Installation#步骤-5)列出了每个插件以及正确版本的获取位置。

</FaqItem>

<FaqItem question="应该使用 server.cfg 还是 config.json？">

两者都可以，但 [config.json](server/config.json) 的配置项多得多。要转换现有的 `server.cfg`，请在服务器目录下运行：

```bash
omp-server --dump-config
```

</FaqItem>

<FaqItem question="玩家无法连接我的服务器">

请按顺序检查：

1. 服务器正在运行，并且控制台没有报错。
2. 服务器的端口（`config.json` 中的 `network.port`，默认 7777）已在防火墙中放行。
3. 如果在家中架设，路由器上已做好端口转发。参见[端口转发](tutorials/PortForwarding)。

[常见服务器问题](server/CommonServerIssues)中还介绍了更多情况，例如“Packet was modified”以及缺少 `MSVCR` DLL。

</FaqItem>

<FaqItem question="如何让服务器出现在服务器列表中？">

服务器默认会向 open.mp 服务器列表自我宣告（`config.json` 中的 `announce`）。请确保玩家能从公网访问服务器，然后为它设置 `name`、`language` 和 `website`，让它在列表中更醒目。

</FaqItem>

<FaqItem question="一个服务器最多能容纳多少玩家？">

最多 1000 人。在 `config.json` 中设置 `max_players`（默认 50）。NPC 也占用玩家名额，并受 `max_bots` 限制。

</FaqItem>

</FaqGroup>

## 脚本编写

<FaqGroup>

<FaqItem question="脚本是用什么语言编写的？">

大多数服务器使用 Pawn——一种类似 C 的小型语言。游戏模式和滤镜脚本由 `.pwn` 文件编译成服务器运行的 `.amx` 文件。可以从 [Pawn 语言](scripting/language/Variables)系列页面入手。如果想在不架设服务器的情况下试写代码，可以使用 [Pawn Playground](https://pg.open.mp/)。

不过你并不局限于 Pawn。借助 open.mp 的 [C API](https://github.com/openmultiplayer/open.mp-capi)，社区项目可以让你用其他语言编写完整的游戏模式：

- **C#**：[SampSharp](https://github.com/ikkentim/SampSharp)
- **JavaScript 与 TypeScript**：[omp-node](https://github.com/AmyrAhmady/omp-node)
- **Go**：[ompgo](https://github.com/ompgo-dev/ompgo)
- **Rust**：[omprs](https://github.com/Sreyas-Sreelal/omprs)

这些项目由社区而非 open.mp 团队维护，使用前请查看各项目的文档并留意其维护活跃度。还有更多项目：在 [Packages](https://packages.open.mp/) 中搜索，或查看推荐清单页面的 [GDK/SDK](awesome#gdksdk) 一节。

</FaqItem>

<FaqItem question="open.mp 为脚本编写者带来了哪些新功能？">

为玩家、载具、物体、文本绘图、帮派区域等新增了大量函数与回调，例如 SA-MP 只能设置、无法读取的值现在都有了对应的读取函数。完整列表见 [open.mp 函数](server/omp-functions)。

</FaqItem>

<FaqItem question="如何添加 NPC？">

open.mp 内置了 NPC 支持：用 [NPC_Create](scripting/functions/NPC_Create) 创建 NPC，再用其他 `NPC_` 系列函数控制它。请先在 `config.json` 中调高 `max_bots`，它默认为 0。

</FaqItem>

<FaqItem question="如何添加自定义模型？">

在 `config.json` 中启用 `artwork.enable`，把 `.dff` 和 `.txd` 文件放进 `models` 文件夹，然后为物体模型调用 [AddSimpleModel](scripting/functions/AddSimpleModel)，为皮肤模型调用 [AddCharModel](scripting/functions/AddCharModel)。请在 `OnGameModeInit` 中调用，这样每个玩家都能获得这些模型。

</FaqItem>

<FaqItem question="在哪里能找到 include 文件和插件？">

在 Pawn 包索引 [Packages](https://packages.open.mp/) 中搜索，或浏览[推荐清单](awesome)中的社区列表。

</FaqItem>

<FaqItem question="车辆、皮肤、武器和物体的 ID 在哪里查？">

在脚本资源页里：[载具](scripting/resources/vehicleid)、[皮肤](scripting/resources/skins)、[武器](scripting/resources/weaponids)以及许多其他列表。物体模型请使用 [模型查看器](https://models.open.mp/)。

</FaqItem>

</FaqGroup>

</Faq>
