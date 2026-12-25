---
title: DisableNameTagLOS
sidebar_label: DisableNameTagLOS
description: Disables the nametag Line-Of-Sight checking so that players can see nametags through objects.
tags: ["player", "nametag"]
---

## Description

Disables the nametag Line-Of-Sight checking so that players can see nametags through objects.

## Returns

This function does not return any specific values.

## Examples

```pawn
public OnGameModeInit()
{
    DisableNameTagLOS();
    return 1;
}
```

## Good to know

:::warning

This can not be reversed until the server restarts.

:::

:::tip

You can also disable nametags Line-Of-Sight via [config.json](../../server/config.json)

```json
"use_nametag_los": false,
```

:::

## Related Functions

- [ShowNameTags](ShowNameTags): Set nametags on or off.
- [ShowPlayerNameTagForPlayer](ShowPlayerNameTagForPlayer): Show or hide a nametag for a certain player.
