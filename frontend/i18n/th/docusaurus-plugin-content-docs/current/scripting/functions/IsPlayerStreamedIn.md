---
title: IsPlayerStreamedIn
sidebar_label: IsPlayerStreamedIn
description: Checks if a player is streamed in another player's client.
tags: ["player"]
---

## คำอธิบาย

Checks if a player is streamed in another player's client.

| Name        | Description                                                   |
| ----------- | ------------------------------------------------------------- |
| playerid    | The ID of the player to check is streamed in.                 |
| forplayerid | The ID of the player to check if playerid is streamed in for. |

## ส่งคืน

**1**: The player _is_ streamed in.

**0**: The player is _not_ streamed in.

## ตัวอย่าง

```pawn
if (IsPlayerStreamedIn(playerid, 0))
{
	SendClientMessage(playerid, -1, "ID 0 can see you.");
}
```

## ควรรู้

:::note

- **SA-MP server:** Players stream out if they are more than 200.0 meters away (see server.cfg - stream_distance)
- **open.mp server:** Players stream out if they are more than 200.0 meters away (see config.json - network.stream_radius)

:::

## ฟังก์ชั่นที่เกี่ยวข้องกัน

- [IsActorStreamedIn](IsActorStreamedIn): Checks if an actor is streamed in for a player.
- [IsVehicleStreamedIn](IsVehicleStreamedIn): Checks if a vehicle is streamed in for a player.
- [OnPlayerStreamIn](../callbacks/OnPlayerStreamIn): Called when a player streams in for another player.
- [OnPlayerStreamOut](../callbacks/OnPlayerStreamOut): Called when a player streams out for another player.
- [OnVehicleStreamIn](../callbacks/OnVehicleStreamIn): Called when a vehicle streams in for a player.
- [OnVehicleStreamOut](../callbacks/OnVehicleStreamOut): Called when a vehicle streams out for a player.
