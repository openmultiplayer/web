---
title: OnVehicleSpawn
sidebar_label: OnVehicleSpawn
description: This callback is called when a vehicle respawns.
tags: ["vehicle"]
---

:::warning

This callback is called **only** when vehicle **re**spawns! [CreateVehicle](../functions/CreateVehicle) and [AddStaticVehicle](../functions/AddStaticVehicle)([Ex](../functions/AddStaticVehicleEx)) **won't** trigger this callback.

:::

## คำอธิบาย

This callback is called when a vehicle **re**spawns.

| Name      | Description                         |
| --------- | ----------------------------------- |
| vehicleid | The ID of the vehicle that spawned. |

## ส่งคืน

**0** - Will prevent other filterscripts from receiving this callback.

**1** - Indicates that this callback will be passed to the next filterscript.

มันถูกเรียกในฟิลเตอร์สคริปต์ก่อนเสมอ

## ตัวอย่าง

```pawn
public OnVehicleSpawn(vehicleid)
{
    printf("Vehicle %i spawned!", vehicleid);
    return 1;
}
```

## ฟังก์ชั่นที่เกี่ยวข้องกัน

- [SetVehicleToRespawn](../functions/SetVehicleToRespawn): Respawn a vehicle.
- [CreateVehicle](../functions/CreateVehicle): Create a vehicle.
