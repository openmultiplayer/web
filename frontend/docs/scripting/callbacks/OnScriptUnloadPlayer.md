---
title: OnScriptUnloadPlayer
sidebar_label: OnScriptUnloadPlayer
description: This callback is called for each connected player when a script is unloaded.
tags: ["player"]
---

<VersionWarn name='callback' version='omp v1.3.1.2748' />

## Description

This callback is called for each connected player when a script is unloaded.

| Name               | Description                                                              |
| ------------------ | ------------------------------------------------------------------------ |
| playerid           | The ID of the player that script is unloaded for.                        |
| bool:isEntryScript | Determining whether it's an entry script (main script) or a side script. |

## Returns

This callback does not handle returns.

## Examples

```pawn
public OnScriptUnloadPlayer(playerid, bool:isEntryScript)
{
    printf("Script unloaded for player ID %d (isEntryScript: %s)", playerid, isEntryScript ? "Yes" : "No");
}
```

## Good to know

:::note

This callback is called when you are **unloading** a side script (filterscript) at runtime.

:::

## Related Callbacks

The following callbacks might be useful, as they're related to this callback in one way or another.

- [OnScriptLoadPlayer](OnScriptLoadPlayer): This callback is called for each connected player when a script is loaded.
- [OnPlayerConnect](OnPlayerConnect): This callback is called when a player connects to the server.
- [OnPlayerDisconnect](OnPlayerDisconnect): This callback is called when a player leaves the server.
