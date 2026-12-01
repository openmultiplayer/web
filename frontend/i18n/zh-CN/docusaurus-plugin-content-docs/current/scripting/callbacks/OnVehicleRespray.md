---
title: OnVehicleRespray
sidebar_label: OnVehicleRespray
description: 当玩家离开改装店时触发此回调函数，即使颜色未发生变更。
tags: ["vehicle"]
---

## 描述

当玩家驾驶载具离开改装店时触发此回调函数，即使载具颜色未发生改变。注意：此回调名称存在歧义，Pay 'n' Spray涂装店不会触发此回调。

| 参数      | 说明                     |
| --------- | ------------------------ |
| playerid  | 驾驶载具的玩家ID         |
| vehicleid | 被重新涂装的载具ID       |
| color1    | 变更后的载具主色调颜色值 |
| color2    | 变更后的载具副色调颜色值 |

## 返回值

在此回调中返回 **0** 将拒绝颜色变更，返回 **1** 则允许。

此回调始终在游戏模式中优先触发，因此在游戏模式中返回 0 也会阻止其他滤镜脚本处理此事件。

## 示例

```pawn
public OnVehicleRespray(playerid, vehicleid, color1, color2)
{
    new string[48];
    format(string, sizeof(string), "你已将载具 %d 颜色更改为 %d 和 %d 号色！", vehicleid, color1, color2);
    SendClientMessage(playerid, COLOR_GREEN, string);
    return 1;
}
```

## 值得了解

:::note

- 此回调不会通过 [ChangeVehicleColor](../functions/ChangeVehicleColor) 函数触发
- 仅改装店（Mod Shop）会触发此回调，Pay 'n' Spray涂装店不会触发

修复方案参考：[https://pastebin.com/G81da7N1](https://pastebin.com/G81da7N1)

:::

:::warning

**已知问题**  
在改装店预览组件时可能意外触发此回调

:::

## 相关回调

以下回调可能有用，因为它们以某种方式与此回调相关。

- [OnVehiclePaintjob](OnVehiclePaintjob): 玩家在改装店内预览载具涂装时触发
- [OnVehicleMod](OnVehicleMod): 当载具被改装时触发
- [OnEnterExitModShop](OnEnterExitModShop): 当载具进入/离开改装店时触发

## 相关函数

以下函数可能有用，因为它们以某种方式与此回调相关。

- [ChangeVehicleColor](../functions/ChangeVehicleColor): 设置载具颜色
- [ChangeVehiclePaintjob](../functions/ChangeVehiclePaintjob): 修改载具涂装样式
