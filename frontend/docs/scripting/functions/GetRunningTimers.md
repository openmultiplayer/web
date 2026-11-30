---
title: GetRunningTimers
sidebar_label: GetRunningTimers
description: Get the running timers.
tags: ["timer"]
---

:::warning

This function is deprecated, see [CountRunningTimers](CountRunningTimers).

:::

## Description

Get the running timers. ([SetTimer](SetTimer) & [SetTimerEx](SetTimerEx))

## Returns

Returns the amount of running timers.

## Examples

```pawn
printf("Running timers: %d", GetRunningTimers());
```

## Related Functions

- [SetTimer](SetTimer): Set a timer.
- [SetTimerEx](SetTimerEx): Set a timer with parameters.
- [KillTimer](KillTimer): Kills (stops) a running timer.
