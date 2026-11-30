---
title: "Kogel‑raakt‑types"
sidebar_label: "Kogel‑raakt‑types"
tags: ["weapon", "shooting"]
---

:::info

Gebruikt door [OnPlayerWeaponShot](../callbacks/OnPlayerWeaponShot).

:::

| Waarde | Definitie                     |
| ------ | ----------------------------- |
| 0      | BULLET_HIT_TYPE_NONE          |
| 1      | BULLET_HIT_TYPE_PLAYER        |
| 2      | BULLET_HIT_TYPE_VEHICLE       |
| 3      | BULLET_HIT_TYPE_OBJECT        |
| 4      | BULLET_HIT_TYPE_PLAYER_OBJECT |

:::caution

`BULLET_HIT_TYPE_PLAYER` geldt ook voor NPC's. Actors worden genegeerd en als NONE gedetecteerd.

:::
