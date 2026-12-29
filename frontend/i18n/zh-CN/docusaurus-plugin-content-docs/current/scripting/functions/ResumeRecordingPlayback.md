---
title: ResumeRecordingPlayback
sidebar_label: ResumeRecordingPlayback
description: 恢复已暂停的录制回放。
tags: ["npc", "recording", "playback"]
---

<DeprecatedNPC replacement='NPC_PausePlayback'>

```pawn
// SA-MP (a_npc.inc)
ResumeRecordingPlayback();

// open.mp
NPC_PausePlayback(npcid, false);
```

</DeprecatedNPC>

## 描述

此函数用于恢复之前被暂停的录制回放进程。

## 相关函数

- [PauseRecordingPlayback](PauseRecordingPlayback): 如果录制已暂停则恢复播放
