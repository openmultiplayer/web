---
title: StopRecordingPlayback
sidebar_label: StopRecordingPlayback
description: 停止NPC当前正在运行的.rec文件，使其保持空闲状态直到接收到其他指令。
tags: ["npc", "recording", "playback"]
---

:::warning

此函数已弃用，请使用 [NPC_StopPlayback](NPC_StopPlayback)。

:::

## 描述

停止 NPC 当前正在运行的.rec 文件，使其保持空闲状态直到接收到其他指令。

## 返回值

此函数不返回特定值。

## 示例代码

```pawn
public OnNPCExitVehicle(vehicleid, seatid)
{
    StopRecordingPlayback();
}
```

## 相关函数

- [StartRecordingPlayback](StartRecordingPlayback): 开始回放.rec 文件
