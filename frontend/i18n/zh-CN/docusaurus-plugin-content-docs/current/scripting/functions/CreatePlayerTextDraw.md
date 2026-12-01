---
title: CreatePlayerTextDraw
sidebar_label: CreatePlayerTextDraw
description: 为单个玩家创建文本绘图，用于规避全局文本绘图数量限制。
tags: ["player", "textdraw", "playertextdraw"]
---

## 描述

为单个玩家创建文本绘图，用于规避[全局文本绘图](TextDrawCreate)的数量限制。

| 参数             | 说明                        |
| ---------------- | --------------------------- |
| playerid         | 要为其创建文本绘图的玩家 ID |
| Float:x          | X 轴坐标                    |
| Float:y          | Y 轴坐标                    |
| const format[]   | 文本绘图中的格式化文本内容  |
| OPEN_MP_TAGS:... | 不定数量的任意类型参数      |

## 返回值

返回创建的文本绘图的 ID

## 示例

```pawn
// 此变量用于存储文本绘图的ID以便脚本全局调用
new PlayerText:welcomeText[MAX_PLAYERS];

public OnPlayerConnect(playerid)
{
    // 首先创建文本绘图
    welcomeText[playerid] = CreatePlayerTextDraw(playerid, 320.0, 240.0, "欢迎来到我的OPEN.MP服务器");

    // 立即显示文本绘图
    PlayerTextDrawShow(playerid, welcomeText[playerid]);
    return 1;
}
```

## 值得了解

:::note

- `x`、`y` 坐标是文本绘图区域左上角基于 640x480「画布」的坐标（与屏幕分辨率无关）。如果配合 [PlayerTextDrawAlignment](PlayerTextDrawAlignment) 使用对齐方式 3（`TEXT_DRAW_ALIGN_RIGHT`），则该坐标为文本绘图右上角。
- 此函数仅创建文本绘图，必须使用 [PlayerTextDrawShow](PlayerTextDrawShow) 才能向玩家显示。
- 玩家文本绘图会在玩家断开连接时自动销毁

:::

:::tip

建议使用整数值而非小数坐标，以确保不同分辨率下的显示兼容性

:::

:::warning

已知限制：

- 键盘按键映射代码（如 `~k~~VEHICLE_ENTER_EXIT~`）在超过 255 个字符后将失效

:::

## 相关函数

- [PlayerTextDrawDestroy](PlayerTextDrawDestroy): 销毁玩家文本绘图
- [PlayerTextDrawColor](PlayerTextDrawColor): 设置玩家文本绘图的文本颜色
- [PlayerTextDrawBoxColor](PlayerTextDrawBoxColor): 设置玩家文本绘图方框颜色
- [PlayerTextDrawBackgroundColor](PlayerTextDrawBackgroundColor): 设置玩家文本绘图背景颜色
- [PlayerTextDrawAlignment](PlayerTextDrawAlignment): 设置玩家文本绘图对齐方式
- [PlayerTextDrawFont](PlayerTextDrawFont): 设置玩家文本绘图的字体
- [PlayerTextDrawLetterSize](PlayerTextDrawLetterSize): 设置玩家文本绘图的字符尺寸
- [PlayerTextDrawTextSize](PlayerTextDrawTextSize): 设置玩家文本绘图方框尺寸（或 PlayerTextDrawSetSelectable 的可点击区域）
- [PlayerTextDrawSetOutline](PlayerTextDrawSetOutline): 切换玩家文本绘图轮廓显示
- [PlayerTextDrawSetShadow](PlayerTextDrawSetShadow): 设置玩家文本绘图的阴影
- [PlayerTextDrawSetProportional](PlayerTextDrawSetProportional): 按比例缩放玩家文本绘图的字符间距
- [PlayerTextDrawUseBox](PlayerTextDrawUseBox): 切换玩家文本绘图的方框显示
- [PlayerTextDrawSetString](PlayerTextDrawSetString): 设置玩家文本绘图的文本内容
- [PlayerTextDrawShow](PlayerTextDrawShow): 显示玩家文本绘图
- [PlayerTextDrawHide](PlayerTextDrawHide): 隐藏玩家文本绘图
- [IsPlayerTextDrawVisible](IsPlayerTextDrawVisible): 检查玩家文本绘图是否对玩家可见
- [IsValidPlayerTextDraw](IsValidPlayerTextDraw): 检查玩家文本绘图是否有效
- [PlayerTextDrawBackgroundColour](PlayerTextDrawBackgroundColour): 设置玩家文本绘图的背景颜色
- [PlayerTextDrawBoxColour](PlayerTextDrawBoxColour): 设置玩家文本绘图方框颜色
- [PlayerTextDrawColour](PlayerTextDrawColour): 设置玩家文本绘图的文字颜色
- [PlayerTextDrawGetAlignment](PlayerTextDrawGetAlignment): 获取玩家文本绘图的对齐方式
- [PlayerTextDrawGetBackgroundColour](PlayerTextDrawGetBackgroundColour): 获取玩家文本绘图的背景色彩
- [PlayerTextDrawGetBoxColour](PlayerTextDrawGetBoxColour): 获取玩家文本绘图的方框色彩
- [PlayerTextDrawGetColour](PlayerTextDrawGetColour): 获取玩家文本绘图的文本色彩
- [PlayerTextDrawGetFont](PlayerTextDrawGetFont): 获取玩家文本绘图的字体
- [PlayerTextDrawGetLetterSize](PlayerTextDrawGetLetterSize): 获取玩家文本绘图中字符的宽高
- [PlayerTextDrawGetOutline](PlayerTextDrawGetOutline): 获取玩家文本绘图中文字的描边大小
- [PlayerTextDrawGetPos](PlayerTextDrawGetPos): 获取玩家文本绘图的位置
- [PlayerTextDrawGetPreviewModel](PlayerTextDrawGetPreviewModel): 获取 3D 预览玩家文本绘图的模型 ID
- [PlayerTextDrawGetPreviewRot](PlayerTextDrawGetPreviewRot): 获取 3D 模型预览玩家文本绘图的旋转角度与缩放
- [PlayerTextDrawGetPreviewVehicleColours](PlayerTextDrawGetPreviewVehicleColours): 获取 3D 预览玩家文本绘图的载具颜色
- [PlayerTextDrawGetShadow](PlayerTextDrawGetShadow): 获取玩家文本绘图的阴影尺寸
- [PlayerTextDrawGetString](PlayerTextDrawGetString): 获取玩家文本绘图的文本内容
- [PlayerTextDrawGetTextSize](PlayerTextDrawGetTextSize): 获取玩家文本绘图文本尺寸的 X 轴与 Y 轴值
- [PlayerTextDrawIsBox](PlayerTextDrawIsBox): 检查玩家文本绘图是否为方框
- [PlayerTextDrawIsProportional](PlayerTextDrawIsProportional): 检测玩家文本绘图是否启用比例间距
- [PlayerTextDrawIsSelectable](PlayerTextDrawIsSelectable): 检查玩家文本绘图是否可被选择
- [PlayerTextDrawSetPos](PlayerTextDrawSetPos): 设置玩家文本绘图的位置
- [PlayerTextDrawSetPreviewVehicleColours](PlayerTextDrawSetPreviewVehicleColours): 设置玩家文本绘图载具模型预览的颜色

## 相关资源

- [文本绘图精灵列表](../resources/textdrawsprites)
