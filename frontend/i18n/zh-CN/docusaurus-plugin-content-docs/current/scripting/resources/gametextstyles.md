---
title: 游戏文本样式
sidebar_label: 游戏文本样式
description: 文本绘图与游戏文本的样式说明
tags: ["gametext", "textdraw"]
---

本文详细说明在[文本绘图](../functions/TextDrawCreate)和玩家游戏文本（GameText）中使用的样式规则，主要应用于[GameTextForPlayer](../functions/GameTextForPlayer)和[GameTextForAll](../functions/GameTextForAll)函数。

---

## 文本颜色

可对文本的特定部分进行不同颜色的绘制。为此，只需使用下列色彩标记，并将特定颜色绘制的文本部分包裹其中（例如 `~y~我以黄色绘制！~y~`）。

| 代码                 | 颜色示例                                                            | 说明                           |
| -------------------- | ------------------------------------------------------------------- | ------------------------------ |
| 无                   | ![](https://assets.open.mp/assets/images/gameTextStyles/-.png)      | 默认颜色，无需代码             |
| `~h~`                | ![](https://assets.open.mp/assets/images/gameTextStyles/h.png)      | 默认色的浅色版本               |
| `~h~~h~`             | ![](https://assets.open.mp/assets/images/gameTextStyles/hh.png)     | 默认色的更浅版本               |
| `~r~`                | ![](https://assets.open.mp/assets/images/gameTextStyles/r.png)      | 红色（支持 5 级亮度调节）      |
| `~r~~h~`             | ![](https://assets.open.mp/assets/images/gameTextStyles/rh.png)     |                                |
| `~r~~h~~h~`          | ![](https://assets.open.mp/assets/images/gameTextStyles/rhh.png)    |                                |
| `~r~~h~~h~~h~`       | ![](https://assets.open.mp/assets/images/gameTextStyles/rhhh.png)   |                                |
| `~r~~h~~h~~h~~h~`    | ![](https://assets.open.mp/assets/images/gameTextStyles/rhhhh.png)  |                                |
| `~r~~h~~h~~h~~h~~h~` | ![](https://assets.open.mp/assets/images/gameTextStyles/rhhhhh.png) |                                |
| `~g~`                | ![](https://assets.open.mp/assets/images/gameTextStyles/g.png)      | 绿色（支持 4 级亮度调节）      |
| `~g~~h~`             | ![](https://assets.open.mp/assets/images/gameTextStyles/gh.png)     |                                |
| `~g~~h~~h~`          | ![](https://assets.open.mp/assets/images/gameTextStyles/ghh.png)    |                                |
| `~g~~h~~h~~h~`       | ![](https://assets.open.mp/assets/images/gameTextStyles/ghhh.png)   |                                |
| `~g~~h~~h~~h~~h~`    | ![](https://assets.open.mp/assets/images/gameTextStyles/ghhhh.png)  |                                |
| `~b~`                | ![](https://assets.open.mp/assets/images/gameTextStyles/b.png)      | 蓝色（支持 3 级亮度调节）      |
| `~b~~h~`             | ![](https://assets.open.mp/assets/images/gameTextStyles/bh.png)     |                                |
| `~b~~h~~h~`          | ![](https://assets.open.mp/assets/images/gameTextStyles/bhh.png)    |                                |
| `~b~~h~~h~~h~`       | ![](https://assets.open.mp/assets/images/gameTextStyles/bhhh.png)   |                                |
| `~p~`                | ![](https://assets.open.mp/assets/images/gameTextStyles/p.png)      | 紫色（支持 2 级亮度调节）      |
| `~p~~h~`             | ![](https://assets.open.mp/assets/images/gameTextStyles/ph.png)     |                                |
| `~p~~h~~h~`          | ![](https://assets.open.mp/assets/images/gameTextStyles/phh.png)    |                                |
| `~y~`                | ![](https://assets.open.mp/assets/images/gameTextStyles/y.png)      | 黄色（支持 2 级亮度调节）      |
| `~y~~h~`             | ![](https://assets.open.mp/assets/images/gameTextStyles/yh.png)     |                                |
| `~y~~h~~h~`          | ![](https://assets.open.mp/assets/images/gameTextStyles/yhh.png)    |                                |
| `~l~`                | ![](https://assets.open.mp/assets/images/gameTextStyles/l.png)      | 小写字母 "L"（黑色），不可提亮 |
| `~w~` 或 `~s~`       | ![](https://assets.open.mp/assets/images/gameTextStyles/w.png)      | 白色（支持 1 级亮度调节）      |
| `~w~~h~` 或 `~s~~h~` | ![](https://assets.open.mp/assets/images/gameTextStyles/wh.png)     | 所有颜色过度提亮后的最终状态   |

---

## 特殊字符

以下符号无需闭合标签，直接插入文本即可生效：

| 代码  | 功能说明                                                                                                                         |
| ----- | -------------------------------------------------------------------------------------------------------------------------------- |
| `~n~` | 换行符                                                                                                                           |
| `~h~` | 颜色提亮标记：将所选颜色调亮。文本可置于主颜色与提亮标记之间，例如 `~r~Hello ~h~world` 会让 "Hello" 为红色、"world" 为略浅的红色 |
| `~u~` | 灰色上箭头符号 ↑                                                                                                                 |
| `~d~` | 灰色下箭头符号 ↓                                                                                                                 |
| `~<~` | 灰色左箭头符号 ←                                                                                                                 |
| `~>~` | 灰色右箭头符号 →                                                                                                                 |
| `~]~` | 星号符号 \*（仅限样式 3/4/5 使用）                                                                                               |
| `~k~` | 键盘按键映射（例如`~k~~VEHICLE_TURRETLEFT~`显示左炮塔键位），完整列表请查看[按键](keys)                                          |

:::caution

警告：单个游戏文本中使用过多颜色代码或特殊字符可能导致所有看到该游戏文本的玩家崩溃。同时避免波浪号`~`的不对称使用。

示例：`~~r~错误~g~示例`

:::

## 基础文本样式

| 样式   | 预览图                                                              | 特性说明                                                                                               |
| ------ | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| 样式 0 | ![](https://assets.open.mp/assets/images/gameTextStyles/style0.png) | 固定显示 9 秒（无视时间设置），会隐藏屏幕上的文本绘图和其他游戏文本（通过 fixes.inc / GameText+ 修复） |
| 样式 1 | ![](https://assets.open.mp/assets/images/gameTextStyles/style1.png) | 8 秒后淡出，若设置时间更长将循环显示（通过 fixes.inc / GameText+ 修复）                                |
| 样式 2 | ![](https://assets.open.mp/assets/images/gameTextStyles/style2.png) | 无特殊说明                                                                                             |
| 样式 3 | ![](https://assets.open.mp/assets/images/gameTextStyles/style3.png) | 无特殊说明                                                                                             |
| 样式 4 | ![](https://assets.open.mp/assets/images/gameTextStyles/style4.png) | 无特殊说明                                                                                             |
| 样式 5 | ![](https://assets.open.mp/assets/images/gameTextStyles/style5.png) | 固定显示 3 秒（无视时间设置），频繁调用会被屏蔽（通过 fixes.inc / GameText+ 修复）                     |
| 样式 6 | ![](https://assets.open.mp/assets/images/gameTextStyles/style6.png) | 无特殊说明                                                                                             |

---

## [fixes.inc](https://github.com/pawn-lang/sa-mp-fixes) / [GameText+](https://github.com/itsneufox/GameText-Plus) 扩展样式

| 样式    | 预览图                                                               | 原型参照                       |
| ------- | -------------------------------------------------------------------- | ------------------------------ |
| 样式 7  | ![](https://assets.open.mp/assets/images/gameTextStyles/style7.png)  | 《圣安地列斯》载具名称风格     |
| 样式 8  | ![](https://assets.open.mp/assets/images/gameTextStyles/style8.png)  | 《圣安地列斯》地点名称风格     |
| 样式 9  | ![](https://assets.open.mp/assets/images/gameTextStyles/style9.png)  | 《圣安地列斯》电台选择完成样式 |
| 样式 10 | ![](https://assets.open.mp/assets/images/gameTextStyles/style10.png) | 《圣安地列斯》电台切换中样式   |
| 样式 11 | ![](https://assets.open.mp/assets/images/gameTextStyles/style11.png) | 《圣安地列斯》资金增加提示     |
| 样式 12 | ![](https://assets.open.mp/assets/images/gameTextStyles/style12.png) | 《圣安地列斯》资金减少提示     |
| 样式 13 | ![](https://assets.open.mp/assets/images/gameTextStyles/style13.png) | 《圣安地列斯》特技奖励样式     |
| 样式 14 | ![](https://assets.open.mp/assets/images/gameTextStyles/style14.png) | 《圣安地列斯》游戏内时钟样式   |
| 样式 15 | ![](https://assets.open.mp/assets/images/gameTextStyles/style15.png) | 《圣安地列斯》系统通知弹窗样式 |
