---
title: deleteproperty
sidebar_label: deleteproperty
description: Delete an earlier set property (setproperty).
tags: ["core", "property"]
---

## Description

Delete an earlier set property ([setproperty](setproperty)).

| Name         | Description                                                                                                               |
| ------------ | ------------------------------------------------------------------------------------------------------------------------- |
| id           | The [virtual machine](https://en.wikipedia.org/wiki/Virtual_machine) to use. You should keep this as zero. _(optional=0)_ |
| const name[] | The property's name, you should keep this blank ("").                                                                     |
| value        | The property's unique ID. Use the hash-function to calculate it from a string. _(optional=cellmin)_                       |

## Returns

The value of the property. If the property does not exist, the function returns 0.

## Examples

```pawn
deleteproperty(0, "", 123984334);
```

## Good to know

:::tip

It is recommended to use the [PVars](../../tutorials/perplayervariablesystem)/[SVars](../../tutorials/servervariablesystem) or [GVar plugin](https://github.com/samp-incognito/samp-gvar-plugin) instead of these natives for being very slow.

:::

## Related Functions

- [setproperty](setproperty): Set a property.
- [getproperty](getproperty): Get the value of a property.
- [existproperty](existproperty): Check if a property exists.
