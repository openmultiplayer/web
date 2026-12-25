---
title: TextDrawCreate
sidebar_label: TextDrawCreate
description: 创建文本绘图
tags: ["textdraw"]
---

## 描述

创建文本绘图。文本绘图（正如其名）是绘制在玩家屏幕上的文字元素（主要形式），也可包含方框、精灵和模型预览（皮肤/载具/武器/物体等）。详见[文本绘图专题页面](../resources/textdraws)获取详细信息。

| 参数             | 说明                                          |
| ---------------- | --------------------------------------------- |
| Float:x          | 文本绘图的横向坐标（基于 640x480 基准坐标系） |
| Float:y          | 文本绘图的纵向坐标（基于 640x480 基准坐标系） |
| const format[]   | 文本绘图的显示内容（支持格式化字符串）        |
| OPEN_MP_TAGS:... | 不定数量的参数（支持任意标签类型）            |

## 返回值

创建的文本绘图 ID（从**0**开始递增）

## 示例

```pawn
// 此变量用于存储文本绘图ID
// 以便在脚本中全局使用
new Text:gMyTextdraw;

public OnGameModeInit()
{
    // 创建文本绘图
    // 注意：此示例创建无格式化的基础文本
    gMyTextdraw = TextDrawCreate(240.0, 580.0, "欢迎来到我的OPEN.MP服务器");
    return 1;
}

public OnPlayerConnect(playerid)
{
    // 当玩家连接时显示文本绘图
    TextDrawShowForPlayer(playerid, gMyTextdraw);
    return 1;
}
```

## 值得了解

:::note

- `x`, `y` 坐标基于 640x480 虚拟画布定位（与屏幕分辨率无关），表示文本区域的左上角坐标。若使用 [TextDrawAlignment](TextDrawAlignment) 并设置为对齐方式 3（`TEXT_DRAW_ALIGN_RIGHT`），则 `x`, `y` 表示文本区域的右上角坐标
- 此函数仅创建文本绘图，需调用[TextDrawShowForPlayer](TextDrawShowForPlayer)或[TextDrawShowForAll](TextDrawShowForAll)方可显示

:::

:::tip

建议使用整数值而非小数坐标，以确保不同分辨率下的显示兼容性

:::

:::warning

键盘按键映射代码（如`~k~~VEHICLE_ENTER_EXIT~`）在第 255 个字符后失效

:::

## 相关函数

- [TextDrawDestroy](TextDrawDestroy): 销毁文本绘图
- [TextDrawColor](TextDrawColor): 设置文本绘图中文字的颜色
- [TextDrawBoxColor](TextDrawBoxColor): 设置文本绘图中方框的颜色
- [TextDrawBackgroundColor](TextDrawBackgroundColor): 设置文本绘图的背景颜色
- [TextDrawAlignment](TextDrawAlignment): 设置文本绘图的对齐方式
- [TextDrawFont](TextDrawFont): 设置文本绘图的字体
- [TextDrawLetterSize](TextDrawLetterSize): 设置文本绘图中文字的字符尺寸
- [TextDrawTextSize](TextDrawTextSize): 设置文本绘图的方框尺寸
- [TextDrawSetOutline](TextDrawSetOutline): 设置文本绘图中文字的描边
- [TextDrawSetShadow](TextDrawSetShadow): 切换文本绘图的阴影
- [TextDrawSetProportional](TextDrawSetProportional): 按比例缩放文本绘图中的字符间距
- [TextDrawUseBox](TextDrawUseBox): 切换文本绘图是否使用方框
- [TextDrawSetString](TextDrawSetString): 设置现有文本绘图的文本内容
- [TextDrawShowForPlayer](TextDrawShowForPlayer): 为特定玩家显示文本绘图
- [TextDrawHideForPlayer](TextDrawHideForPlayer): 对指定玩家隐藏文本绘图
- [TextDrawShowForAll](TextDrawShowForAll): 为所有玩家显示文本绘图
- [TextDrawHideForAll](TextDrawHideForAll): 对所有玩家隐藏文本绘图
- [IsTextDrawVisibleForPlayer](IsTextDrawVisibleForPlayer): 检测文本绘图对玩家是否可见
- [IsValidTextDraw](IsValidTextDraw): 检查文本绘图是否有效
- [TextDrawGetAlignment](TextDrawGetAlignment): 获取文本绘图的对齐方式
- [TextDrawGetBackgroundColour](TextDrawGetBackgroundColour): 获取文本绘图的背景颜色
- [TextDrawGetBoxColour](TextDrawGetBoxColour): 获取文本绘图的方框颜色
- [TextDrawGetColour](TextDrawGetColour): 获取文本绘图的文字颜色
- [TextDrawGetFont](TextDrawGetFont): 获取文本绘图的字体
- [TextDrawGetLetterSize](TextDrawGetLetterSize): 获取文本绘图中字符的宽高
- [TextDrawGetOutline](TextDrawGetOutline): 获取文本绘图文字的描边粗细
- [TextDrawGetPos](TextDrawGetPos): 获取文本绘图的位置
- [TextDrawGetPreviewModel](TextDrawGetPreviewModel): 获取 3D 预览文本绘图的模型 ID
- [TextDrawGetPreviewRot](TextDrawGetPreviewRot): 获取 3D 模型预览文本绘图的旋转角度和缩放比例
- [TextDrawGetPreviewVehCol](TextDrawGetPreviewVehCol): 获取 3D 预览文本绘图中载具的颜色
- [TextDrawGetPreviewVehicleColours](TextDrawGetPreviewVehicleColours): 获取 3D 预览文本绘图中载具的颜色
- [TextDrawGetShadow](TextDrawGetShadow): 获取文本绘图文字的阴影尺寸
- [TextDrawGetString](TextDrawGetString): 获取文本绘图的文本内容
- [TextDrawGetTextSize](TextDrawGetTextSize): 获取文本绘图的 X 轴与 Y 轴
- [TextDrawIsBox](TextDrawIsBox): 检查文本绘图是否为方框
- [TextDrawIsProportional](TextDrawIsProportional): 检测文本绘图是否启用比例缩放
- [TextDrawIsSelectable](TextDrawIsSelectable): 检查文本绘图是否可被选择
- [TextDrawSetPos](TextDrawSetPos): 设置文本绘图的位置
- [TextDrawSetStringForPlayer](TextDrawSetStringForPlayer): 为特定玩家修改文本绘图的文本内容

## 相关资源

- [文本绘图精灵使用指南](../resources/textdrawsprites)
