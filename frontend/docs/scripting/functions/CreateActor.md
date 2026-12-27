---
title: CreateActor
sidebar_label: CreateActor
description: Create a static 'actor' in the world.
tags: ["actor"]
---

<VersionWarn version='SA-MP 0.3.7' />

## Description

Create a static 'actor' in the world. These 'actors' are like NPCs, however they have limited functionality. They do not take up server player slots.

| Name        | Description                                               |
| ----------- | --------------------------------------------------------- |
| skin        | The [model ID](../resources/skins) the actor should have. |
| Float:x     | The X coordinate to create the actor at.                  |
| Float:y     | The Y coordinate to create the actor at.                  |
| Float:z     | The Z coordinate to create the actor at.                  |
| Float:angle | The facing angle (rotation) for the actor to have.        |

## Returns

The created Actor ID (start at 0).

`INVALID_ACTOR_ID` (65535) If the actor limit (1000) is reached.

## Examples

```pawn
new gActorCJ;

public OnGameModeInit()
{
    // Create an actor (CJ) at Blueberry Acres (Center of SA map)
    gActorCJ = CreateActor(0, 0.0, 0.0, 3.0, 0.0);
}

public OnGameModeExit()
{
    // Destroy our lovely actor (CJ)
    DestroyActor(gActorCJ);
}
```

## Good to know

:::note

- Actors are designed to just stand somewhere, for example cashiers and bartenders. They can perform animations (once or looping) using [ApplyActorAnimation](ApplyActorAnimation).
- Actors default to being [invulnerable](SetActorInvulnerable).

:::

:::warning

- Actors are completely separate from NPCs. They do NOT use player IDs/slots on the server and CANNOT be handled like NPCs.
- Actors are limited to 1000 (`MAX_ACTORS`).
- Actors can be pushed by vehicles, use a timer to put them back at their positions.

:::

## Related Functions

- [DestroyActor](DestroyActor): Destroy an actor.
- [SetActorPos](SetActorPos): Set the position of an actor.
- [GetActorPos](GetActorPos): Get the position of an actor.
- [GetActorSpawnInfo](GetActorSpawnInfo): Get the initial spawn point of the actor.
- [SetActorFacingAngle](SetActorFacingAngle): Set the facing angle of an actor.
- [GetActorFacingAngle](GetActorFacingAngle): Get the facing angle of an actor.
- [SetActorVirtualWorld](SetActorVirtualWorld): Set the virtual world of an actor.
- [GetActorVirtualWorld](GetActorVirtualWorld): Get the virtual world of an actor.
- [ApplyActorAnimation](ApplyActorAnimation): Apply an animation to an actor.
- [ClearActorAnimations](ClearActorAnimations): Clear any animations that are applied to an actor.
- [GetActorAnimation](GetActorAnimation): Get the animation the actor is currently performing.
- [GetPlayerCameraTargetActor](GetPlayerCameraTargetActor): Get the ID of the actor (if any) a player is looking at.
- [IsActorStreamedIn](IsActorStreamedIn): Checks if an actor is streamed in for a player.
- [SetActorSkin](SetActorSkin): Set the skin of the actor.
- [GetActorSkin](GetActorSkin): Get the skin of the actor.
- [SetActorHealth](SetActorHealth): Set the health of an actor.
- [GetActorHealth](GetActorHealth): Gets the health of an actor.
- [SetActorInvulnerable](SetActorInvulnerable): Set actor invulnerable.
- [IsActorInvulnerable](IsActorInvulnerable): Check if actor is invulnerable.
- [IsValidActor](IsValidActor): Check if actor id is valid.
- [GetActorPoolSize](GetActorPoolSize): Gets the highest actorid created on the server.
- [GetPlayerTargetActor](GetPlayerTargetActor): Gets id of an actor which is aimed by certain player.

## Related Callbacks

- [OnActorStreamIn](../callbacks/OnActorStreamIn): Called when an actor streams in by a player.
- [OnActorStreamOut](../callbacks/OnActorStreamOut): Called when an actor streams out by a player.
- [OnPlayerGiveDamageActor](../callbacks/OnPlayerGiveDamageActor): This callback is called when a player gives damage to an actor.
