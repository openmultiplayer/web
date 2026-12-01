---
title: CreateObject
sidebar_label: CreateObject
description: 在游戏世界指定坐标处创建物体。
tags: ["object"]
---

## 描述

在游戏世界的指定坐标处创建物体。

| 参数               | 说明                                           |
| ------------------ | ---------------------------------------------- |
| modelid            | [模型 ID](https://models.open.mp/?cat=objects) |
| Float:x            | X 轴坐标                                       |
| Float:y            | Y 轴坐标                                       |
| Float:z            | Z 轴坐标                                       |
| Float:rotationX    | X 轴旋转角度                                   |
| Float:rotationY    | Y 轴旋转角度                                   |
| Float:rotationZ    | Z 轴旋转角度                                   |
| Float:drawDistance | （可选参数）自定义渲染距离（0.0=使用默认值）   |

## 返回值

返回创建物体的 ID，若达到物体数量上限（MAX_OBJECTS）则返回 INVALID_OBJECT_ID。

## 应用示例

```pawn
public OnGameModeInit()
{
    // 默认渲染距离的物体
    CreateObject(2587, 2001.195679, 1547.113892, 14.283400, 0.0, 0.0, 96.0);
    // 自定义300单位渲染距离的物体
    CreateObject(2587, 2001.195679, 1547.113892, 14.283400, 0.0, 0.0, 96.0, 300.0);
    return 1;
}
```

## 值得了解

:::note

- 会发光的物体（路灯、警灯、路桩灯、霓虹灯等）如果在 **X 或 Y 轴**上的旋转超过 **16.26 度**（或 -16.26 度），将停止发光。该效果同样适用于附着在其他物体、玩家或载具上的发光物体。如果发光物体附着在载具上，而载具倾斜超过 16.26 度（例如翻车），物体也会停止发光。这是 GTA:SA 的问题，不是服务器 bug。如果灯光附着在另一个物体上，一种修复方法是在 [AttachObjectToObject](AttachObjectToObject) 中将 `syncRotation` 设为 `false`，以确保灯光保持 0 旋转。这通常只适用于完全由灯光组成的物体，因此对警灯之类不适用。
- 全局物体数量上限为 1000（[MAX_OBJECTS](../resources/limits)），建议使用[流加载插件](https://github.com/samp-incognito/samp-streamer-plugin)突破限制。

:::

## 相关函数

- [DestroyObject](DestroyObject): 销毁物体
- [IsValidObject](IsValidObject): 验证物体有效性
- [MoveObject](MoveObject): 以指定速度将物体移动到新位置
- [StopObject](StopObject): 停止物体移动
- [SetObjectPos](SetObjectPos): 设置物体的位置
- [SetObjectRot](SetObjectRot): 设置物体旋转
- [GetObjectPos](GetObjectPos): 获取物体的位置
- [GetObjectRot](GetObjectRot): 获取物体旋转角度
- [AttachObjectToPlayer](AttachObjectToPlayer): 绑定物体到玩家
- [SetObjectMaterialText](SetObjectMaterialText): 设置物体材质文字
- [SetObjectMaterial](SetObjectMaterial): 替换物体材质
- [CreatePlayerObject](CreatePlayerObject): 创建玩家物体
- [DestroyPlayerObject](DestroyPlayerObject): 销毁玩家物体
- [IsValidPlayerObject](IsValidPlayerObject): 验证玩家物体有效性
- [MovePlayerObject](MovePlayerObject): 以指定速度将玩家物体移动到新位置
- [StopPlayerObject](StopPlayerObject): 停止玩家物体移动
- [SetPlayerObjectPos](SetPlayerObjectPos): 设置玩家物体的位置
- [SetPlayerObjectRot](SetPlayerObjectRot): 设置玩家物体旋转
- [GetPlayerObjectPos](GetPlayerObjectPos): 获取玩家物体的位置
- [GetPlayerObjectRot](GetPlayerObjectRot): 获取玩家物体旋转
- [AttachPlayerObjectToPlayer](AttachPlayerObjectToPlayer): 绑定玩家物体到玩家
- [SetPlayerObjectMaterialText](SetPlayerObjectMaterialText): 设置玩家物体材质文字
- [SetPlayerObjectMaterial](SetPlayerObjectMaterial): 替换玩家物体材质
