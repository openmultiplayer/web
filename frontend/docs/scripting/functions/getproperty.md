---
title: getproperty
sidebar_label: getproperty
description: Get a specific property from the memory, the string is returned as a packed string!
tags: ["core", "property"]
---

## Description

Get a specific property from the memory, the string is returned as a packed string!

| Name         | Description                                                                                                            |
| ------------ | ---------------------------------------------------------------------------------------------------------------------- |
| id           | The [virtual machine](https://en.wikipedia.org/wiki/Virtual_machine) to use, you should keep this zero. _(optional=0)_ |
| const name[] | The property's name, you should keep this "".                                                                          |
| value        | The property's unique ID, Use the hash-function to calculate it from a string. _(optional=cellmin)_                    |
| string[]     | The variable to store the result in, passed by reference.                                                              |

## Returns

The value of a property when the name is passed in; fills in the string argument when the value is passed in. If the property does not exist, this function returns zero.

## Examples

```pawn
new value[16];

getproperty(0, "", 123984334, value);

strunpack(value, value, sizeof(value));

print(value);
```

## Good to know

:::tip

It is recommended to use the [PVars](../../tutorials/perplayervariablesystem)/[SVars](../../tutorials/servervariablesystem) or [GVar plugin](https://github.com/samp-incognito/samp-gvar-plugin) instead of these natives for being very slow.

:::

## Related Functions

- [setproperty](setproperty): Set a property.
- [deleteproperty](deleteproperty): Delete a property.
- [existproperty](existproperty): Check if a property exists.
