---
title: "OnNPCWeaponStateChange | open.mp"
description: "This callback is called when an NPC's weapon state changes."
canonical: https://open.mp/docs/scripting/callbacks/OnNPCWeaponStateChange
language: en
---

# OnNPCWeaponStateChange

**warning**

This function was added in omp v1.5.8.3079 and will not work in earlier versions!

## Description

This callback is called when an NPC's weapon state changes (e.g., reloading, running out of ammo, etc.).

| Name | Description |
| --- | --- |
| npcid | The ID of the NPC |
| newstate | The new weapon state |
| oldstate | The previous weapon state |

## Returns

This callback does not handle returns.

## Examples

```pawn
public OnNPCWeaponStateChange(npcid, newState, oldState)
{
    static weaponStates[5][64] = {
        "Unknown",
        "No ammo remaining",
        "Single bullet left",
        "More than one bullet left",
        "Reloading"
    };

    // Only notify players tracking this NPC
    for (new playerid = 0; playerid < MAX_PLAYERS; playerid++)
    {
        if (!IsPlayerConnected(playerid))
            continue;

        if (PlayerNPC[playerid] == npcid)
        {
            SendClientMessage(playerid, 0xFFFF00FF, "NPC %d weapon state: %s -> %s",
                npcid, weaponStates[oldState], weaponStates[newState]);
        }
    }
    return 1;
}
```

## Good to know

-   This callback is triggered automatically based on NPC's ammo count and weapon actions
-   Weapon states include: no bullets, reloading, more bullets, last bullet, unknown

## Related Functions

The following functions might be useful, as they're related to this callback in one way or another.

-   [NPC\_GetWeaponState](https://open.mp/docs/scripting/functions/NPC_GetWeaponState): Get NPC's current weapon state
-   [NPC\_GetAmmo](https://open.mp/docs/scripting/functions/NPC_GetAmmo): Get NPC's ammo count
-   [NPC\_SetAmmo](https://open.mp/docs/scripting/functions/NPC_SetAmmo): Set NPC's ammo count
-   [NPC\_GetAmmoInClip](https://open.mp/docs/scripting/functions/NPC_GetAmmoInClip): Get ammo in current clip
-   [NPC\_EnableReloading](https://open.mp/docs/scripting/functions/NPC_EnableReloading): Enable/disable automatic reloading

## Related Callbacks

-   [OnNPCWeaponShot](https://open.mp/docs/scripting/callbacks/OnNPCWeaponShot): Called when NPC fires a weapon
