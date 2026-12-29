---
title: SendClientMessageToAllf
sidebar_label: SendClientMessageToAllf
description: Displays a formatted message in chat to all players.
tags: ["player", "chat"]
---

<VersionWarn version='open.mp beta build 6' />

:::warning

This function was deprecated.

[SendClientMessageToAll](SendClientMessageToAll) function now is built-in with format!

:::

## Description

Displays a formatted message in chat to all players. This is a multi-player equivalent of [SendClientMessage](SendClientMessage).

| Name             | Description                                       |
| ---------------- | ------------------------------------------------- |
| color            | The color of the message (0xRRGGBBAA Hex format). |
| const format[]   | The message to show **(max 144 characters)**.     |
| OPEN_MP_TAGS:... | Indefinite number of arguments of any tag.        |

## Returns

This function always returns **true (1)**.

## Examples

```pawn
#define HELLO_WORLD "Hello World"

public OnPlayerCommandText(playerid, cmdtext[])
{
    if (strcmp(cmdtext, "/helloworld", true) == 0)
    {
        // Send a message to everyone.
        SendClientMessageToAllf(-1, "%s!", HELLO_WORLD);
        return 1;
    }
    return 0;
}
```

## Good to know

:::warning

Avoid using format specifiers in your messages without formatting the string that is sent. It will result in crashes otherwise.

:::

## Related Functions

- [SendClientMessage](SendClientMessage): Send a message to a certain player.
- [SendPlayerMessageToAll](SendPlayerMessageToAll): Force a player to send text for all players.
