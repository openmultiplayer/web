---
title: "PauseRecordingPlayback | open.mp"
description: "This will pause playing back the recording."
canonical: https://open.mp/docs/scripting/functions/PauseRecordingPlayback
language: en
---

# PauseRecordingPlayback

**Deprecated**

This function is from `a_npc.inc`, SA-MP's include for NPC scripts. It isn't part of the open.mp stdlib.

Use [`NPC_PausePlayback`](https://open.mp/docs/scripting/functions/NPC_PausePlayback) instead.

```pawn
// SA-MP (a_npc.inc)
PauseRecordingPlayback();

// open.mp
NPC_PausePlayback(npcid, true);
```

## Description

This will pause playing back the recording.

## Related Functions

-   [ResumeRecordingPlayback](https://open.mp/docs/scripting/functions/ResumeRecordingPlayback): Resumes the recording if its paused.
