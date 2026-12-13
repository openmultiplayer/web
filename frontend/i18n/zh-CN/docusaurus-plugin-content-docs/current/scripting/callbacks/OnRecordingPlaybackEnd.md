---
title: OnRecordingPlaybackEnd
sidebar_label: OnRecordingPlaybackEnd
description: 当使用StartRecordingPlayback回放的录制文件结束时触发此回调函数。
tags: ["npc", "recording", "playback"]
---

## 描述

当使用 [StartRecordingPlayback](../functions/StartRecordingPlayback) 回放的.rec文件到达结尾时触发此回调函数。

## 返回值

此回调不处理返回值。

## 示例

```pawn
public OnRecordingPlaybackEnd()
{
    StartRecordingPlayback(PLAYER_RECORDING_TYPE_DRIVER, "all_around_lv_bus"); // 当回放结束时将重新开始回放录制
}
```

## 相关函数

以下函数可能有用，因为它们以某种方式与此回调相关。

- [StartRecordingPlayback](../functions/StartRecordingPlayback): 开始回放.rec 文件
- [StopRecordingPlayback](../functions/StopRecordingPlayback): 停止回放.rec 文件
