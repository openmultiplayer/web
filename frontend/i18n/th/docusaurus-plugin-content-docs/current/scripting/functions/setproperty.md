---
title: setproperty
sidebar_label: setproperty
description: Add a new property or change an existing property.
tags: ["core", "property"]
---

## คำอธิบาย

Add a new property or change an existing property.

| Name           | Description                                                                                                                          |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| id             | The [virtual machine](https://en.wikipedia.org/wiki/Virtual_machine) to use, you should keep this zero.                              |
| const name[]   | Used in combination with _value_ when storing integers; don't use this if you want to store a string.                                |
| value          | The integer value to store **or** the property's unique ID if storing a string. Use the hash-function to calculate it from a string. |
| const string[] | The value of the property, as a string. Don't use this if you want to store an integer.                                              |

## ส่งคืน

This function does not return any specific values.

## ตัวอย่าง

```pawn
setproperty(.name = "MyInteger", .value = 42);

new value = getproperty(.name = "MyInteger");
printf("Value that was stored is: %d", value);
```

```pawn
setproperty(0, "", 123984334, ":)");

new value[4];
getproperty(0, "", 123984334, value);
strunpack(value, value, sizeof(value)); // we need to unpack the string first
print(value);

//should print :)
```

```pawn
setproperty(.value = 123984334, .string = ":)");

// The rest is the same as above.
```

## ฟังก์ชั่นที่เกี่ยวข้องกัน

- getproperty: Get the value of a property.
- deleteproperty: Delete a property.
- existproperty: Check if a property exists.
