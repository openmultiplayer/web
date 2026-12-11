---
title: PlayAudioStreamForPlayer
sidebar_label: PlayAudioStreamForPlayer
description: 为玩家播放音频流
tags: ["player"]
---

## 描述

为指定玩家播放音频流，支持常规音频文件格式（如 MP3）

| 参数           | 说明                                                                          |
| -------------- | ----------------------------------------------------------------------------- |
| playerid       | 目标玩家 ID                                                                   |
| const url[]    | 音频流 URL，支持格式：mp3/ogg/vorbis，.pls 播放列表文件的链接会播放该播放列表 |
| Float:posX     | 音源 X 坐标（默认 0.0，仅当 usepos 为 true 时生效）                           |
| Float:posY     | 音源 Y 坐标（默认 0.0，仅当 usepos 为 true 时生效）                           |
| Float:posZ     | 音源 Z 坐标（默认 0.0，仅当 usepos 为 true 时生效）                           |
| Float:distance | 音频传播距离（仅当 usepos 为 true 时生效）                                    |
| bool:usepos    | 是否使用指定的坐标与距离（默认 false）                                        |

## 返回值

**true** - 操作成功执行

**false** - 执行失败（玩家不存在）

## 示例

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (strcmp("/radio", cmdtext, true) == 0)
    {
        PlayAudioStreamForPlayer(playerid, "http://somafm.com/tags.pls");
        return 1;
    }
    if (strcmp("/radiopos", cmdtext, true) == 0)
    {
        new Float:x, Float:y, Float:z, Float:distance = 5.0;
        GetPlayerPos(playerid, x, y, z);
        // 在玩家当前位置创建空间化音频
        PlayAudioStreamForPlayer(playerid, "http://somafm.com/tags.pls", x, y, z, distance, true);
        return 1;
    }
    return 0;
}
```

## 相关函数

- [StopAudioStreamForPlayer](StopAudioStreamForPlayer): 停止当前音频流
- [PlayerPlaySound](PlayerPlaySound): 为玩家播放音效
