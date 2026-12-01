---
title: AddSimpleModelTimed
sidebar_label: AddSimpleModelTimed
description: 添加具有时间限制的自定义简单物体模型
tags: ["custom model", "simple model"]
---

<VersionWarnZH_CN version='SA-MP 0.3.DL R1' />

## 描述

添加具有时间限制的自定义简单[物体模型](CreateObject)。模型文件将存储在玩家的「`文档\GTA San Andreas User Files\SAMP\cache`」目录下，按服务器 IP 和端口分类的文件夹中，并以 [CRC 格式](https://en.wikipedia.org/wiki/Cyclic_redundancy_check)文件名保存。

| 参数                   | 说明                                                                                                                                           |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| virtualWorld           | 模型生效的[虚拟世界 ID](SetPlayerVirtualWorld)，使用-1 表示全虚拟世界                                                                          |
| baseid                 | 基础[物体模型 ID](https://models.open.mp/?cat=objects)（当下载失败时将使用该原始物体模型）                                                     |
| newid                  | 新物体模型 ID（范围-1000 至-30000，共 29000 个槽位），后续可通过 [CreateObject](CreateObject) 或 [CreatePlayerObject](CreatePlayerObject) 使用 |
| const dff[]            | **.dff** 模型碰撞文件名，默认位于服务器的 `models` 文件夹（可通过 [artpath](../../server/server.cfg#自定义模型) 配置修改路径）                 |
| const textureLibrary[] | **.txd** 模型贴图文件名，默认位于服务器的 `models` 文件夹（可通过 [artpath](../../server/server.cfg#自定义模型) 配置修改路径）                 |
| timeOn                 | 模型开始渲染的世界[游戏时间](SetWorldTime)（小时）                                                                                             |
| timeOff                | 模型停止渲染的世界[游戏时间](SetWorldTime)（小时）                                                                                             |

## 返回值

**1:** 函数执行成功。

**0:** 函数执行失败。

## 示例

```pawn
public OnGameModeInit()
{
    // 这面墙仅在上午9点至下午6点间可见
    AddSimpleModelTimed(-1, 19379, -2000, "wallzzz.dff", "wallzzz.txd", 9, 18);
    return 1;
}
```

## 值得了解

:::note

- 需先在[服务器配置](../../server/server.cfg#自定义模型)中启用**useartwork**或**artwork.enable**选项才能使此函数生效。
- 当`virtualWorld`参数设置时，模型将在玩家进入指定虚拟世界时自动下载。

:::

:::warning

当前对调用时机没有限制，但请注意：若未在[OnFilterScriptInit](../callbacks/OnFilterScriptInit)/[OnGameModeInit](../callbacks/OnGameModeInit)回调中调用，已连接的玩家可能无法下载这些模型。

:::

## 相关函数

- [AddSimpleModel](AddSimpleModel): 添加一个新的自定义简单物体模型供下载
- [IsValidCustomModel](IsValidCustomModel): 验证自定义模型 ID 有效性
- [GetCustomModelPath](GetCustomModelPath): 获取自定义模型路径

## 相关回调

- [OnPlayerFinishedDownloading](../callbacks/OnPlayerFinishedDownloading): 当玩家完成自定义模型下载时触发
