---
title: "ResumeRecordingPlayback | open.mp"
description: "This will resume the paused recording."
canonical: https://open.mp/docs/scripting/functions/ResumeRecordingPlayback
language: en
---

# ResumeRecordingPlayback

**Deprecated**

This function is from `a_npc.inc`, SA-MP's include for NPC scripts. It isn't part of the open.mp stdlib.

Use [`NPC_PausePlayback`](https://open.mp/docs/scripting/functions/NPC_PausePlayback) instead.

```pawn
// SA-MP (a_npc.inc)
ResumeRecordingPlayback();

// open.mp
NPC_PausePlayback(npcid, false);
```

## Description

This will resume the paused recording.

## Related Functions

-   [PauseRecordingPlayback](https://open.mp/docs/scripting/functions/PauseRecordingPlayback): Resumes the recording if its paused.
