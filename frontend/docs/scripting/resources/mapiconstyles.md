---
title: Map Icon Styles
sidebar_label: Map Icon Styles
description: A list of Map Icon Styles
tags: ["map icon"]
---

:::info

This page has a list of all map icon styles which can be used by [SetPlayerMapIcon](../functions/SetPlayerMapIcon) function.

:::

| Value | Constant                  | Has checkpoint marker | Radar map range                        |
| ----- | ------------------------- | --------------------- | -------------------------------------- |
| 0     | MAPICON_LOCAL             | No                    | Close proximity only                   |
| 1     | MAPICON_GLOBAL            | No                    | Show on radar edge as long as in range |
| 2     | MAPICON_LOCAL_CHECKPOINT  | Yes                   | Close proximity only                   |
| 3     | MAPICON_GLOBAL_CHECKPOINT | Yes                   | Show on radar edge as long as in range |

:::note

The checkpoint styles also show a checkpoint-like marker in the game world at the icon's position, so remember to use a correct Z coordinate (not just X and Y) when using them.

:::
