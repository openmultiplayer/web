---
title: DisableMenu
sidebar_label: DisableMenu
description: Disable a menu.
tags: ["menu"]
---

## Description

Disable a menu.

| Name        | Description                    |
| ----------- | ------------------------------ |
| Menu:menuid | The ID of the menu to disable. |

## Returns

This function does not return any specific values.

## Examples

```pawn
new WeaponMenu;

public OnGameModeInit()
{
    WeaponMenu = CreateMenu("Weapons", 1, 50.0, 180.0, 200.0, 200.0);
    AddMenuItem(WeaponMenu, 0, "Rocket Launcher");
    AddMenuItem(WeaponMenu, 0, "Flamethrower");
    AddMenuItem(WeaponMenu, 0, "Minigun");
    AddMenuItem(WeaponMenu, 0, "Grenades");
    return 1;
}

public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/disableguns", true))
    {
        DisableMenu(WeaponMenu); //Disable the weapon menu
        return 1;
    }
    return 0;
}
```

## Good to know

:::warning

Crashes when passed an invalid menu ID. (Fixed in open.mp)

:::

## Related Functions

- [CreateMenu](CreateMenu): Create a menu.
- [DestroyMenu](DestroyMenu): Destroy a menu.
- [AddMenuItem](AddMenuItem): Add an item to a menu.
- [IsMenuDisabled](IsMenuDisabled): Check if a menu is disabled.
