---
title: "NPC_GetAnimation | open.mp"
description: "Gets the current animation data of an NPC."
canonical: https://open.mp/docs/scripting/functions/NPC_GetAnimation
language: en
---

# NPC\_GetAnimation

**warning**

This function was added in omp v1.5.8.3079 and will not work in earlier versions!

## Description

Gets the current animation data of an NPC.

| Name | Description |
| --- | --- |
| npcid | The ID of the NPC |
| &animationId | Variable to store the animation ID |
| &Float:delta | Variable to store the animation speed |
| &bool:loop | Variable to store whether animation loops |
| &bool:lockX | Variable to store X-axis lock state |
| &bool:lockY | Variable to store Y-axis lock state |
| &bool:freeze | Variable to store freeze state at end |
| &time | Variable to store animation time |

## Returns

Returns `true` if the operation was successful, `false` otherwise.

## Examples

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/getanim", true))
    {
        new npcid = PlayerNPC[playerid];
        if (npcid == INVALID_NPC_ID)
            return SendClientMessage(playerid, 0xFF0000FF, "You have no NPC.");

        new animid, time;
        new Float:delta;
        new bool:loop, bool:lockX, bool:lockY, bool:freeze;

        if (!NPC_GetAnimation(npcid, animid, delta, loop, lockX, lockY, freeze, time))
            return SendClientMessage(playerid, 0xFF0000FF, "Failed to get animation data (maybe no active animation).");

        SendClientMessage(playerid, 0xFFFFFFFF, "NPC %d animID: %d | delta: %.2f | loop: %d | lockX: %d | lockY: %d | freeze: %d | time: %d",
            npcid, animid, delta, _:loop, _:lockX, _:lockY, _:freeze, time);

        return 1;
    }
    return 0;
}
```

## Good to know

-   This won't return data if used with [NPC\_SetAnimation](https://open.mp/docs/scripting/functions/NPC_SetAnimation)
-   All parameters except npcid are passed by reference and will be modified
-   If the NPC has no active animation, animationId will be 0

## Related Functions

-   [NPC\_SetAnimation](https://open.mp/docs/scripting/functions/NPC_SetAnimation): Set animation by ID
-   [NPC\_ApplyAnimation](https://open.mp/docs/scripting/functions/NPC_ApplyAnimation): Apply animation by name
-   [NPC\_ClearAnimations](https://open.mp/docs/scripting/functions/NPC_ClearAnimations): Clear all animations
-   [NPC\_ResetAnimation](https://open.mp/docs/scripting/functions/NPC_ResetAnimation): Reset animation state

## Related Callbacks

-   [OnNPCSpawn](https://open.mp/docs/scripting/callbacks/OnNPCSpawn): Called when NPC spawns
