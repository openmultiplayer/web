---
title: ManualVehicleEngineAndLights
sidebar_label: ManualVehicleEngineAndLights
description: 启用脚本对载具引擎和灯光的完全控制
tags: ["vehicle"]
---

## 描述

需在玩家首次连接前（通常在[OnGameModeInit](../callbacks/OnGameModeInit)回调中）调用此函数，通知所有客户端将由脚本完全控制载具引擎和灯光系统。启用后将阻止游戏自动执行以下行为：

- 玩家进入/离开载具时自动开关引擎
- 环境光线变暗时自动开启车灯

## 返回值

此函数总是返回 **true**，不会执行失败。

## 示例代码

```pawn
public OnGameModeInit()
{
    ManualVehicleEngineAndLights();
    return 1;
}
```

## 值得了解

:::note

- 此函数启用后无法撤销，需在开发初期明确是否使用

:::

:::tip

可通过服务端配置文件[config.json](../../server/config.json)全局启用/禁用：

```json
"use_manual_engine_and_lights": true
```

:::

## 相关函数

- [SetVehicleParamsEx](SetVehicleParamsEx): 为所有玩家设置载具的扩展参数
- [GetVehicleParamsEx](GetVehicleParamsEx): 获取载具参数状态
- [SetVehicleParamsForPlayer](SetVehicleParamsForPlayer): 为指定玩家设置载具参数
