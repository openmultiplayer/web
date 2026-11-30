---
title: GetPlayerScore
sidebar_label: GetPlayerScore
description: This function returns a player's score as it was set using SetPlayerScore.
tags: ["player"]
---

## Description

This function returns a player's score as it was set using [SetPlayerScore](SetPlayerScore).

| Name     | Description                     |
| -------- | ------------------------------- |
| playerid | The player to get the score of. |

## Returns

The player's score.

## Examples

```pawn
public OnPlayerCommandText(playerid, text[])
{
    if (!strcmp(cmdtext, "/score", true))
    {
        new string[32];
        format(string, sizeof(string), "Your score: %i", GetPlayerScore(playerid));
        SendClientMessage(playerid, COLOR_ORANGE, string);
        return 1;
    }
    return 0;
}
```

## Related Functions

- [SetPlayerScore](SetPlayerScore): Set the score of a player.
- [GetPlayerPing](GetPlayerPing): Get the ping of a player.
