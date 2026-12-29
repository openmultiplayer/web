---
title: setproperty
sidebar_label: setproperty
description: یک property جدید اضافه می‌کنه یا یک property موجود رو تغییر می‌ده.
tags: ["core", "property"]
---

## توضیحات

یک property جدید اضافه می‌کنه یا یک property موجود رو تغییر می‌ده.

| نام            | توضیحات                                                                                                                                                      |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| id             | [virtual machine](https://en.wikipedia.org/wiki/Virtual_machine) که باید استفاده بشه، باید این رو صفر نگه داری. _(اختیاری=0)_                                |
| const name[]   | همراه با _value_ وقتی integer ذخیره می‌کنی استفاده می‌شه؛ اگر می‌خوای string ذخیره کنی از این استفاده نکن.                                                      |
| value          | مقدار integer که باید ذخیره بشه **یا** ID منحصر به فرد property اگر string ذخیره می‌کنی. از تابع hash استفاده کن تا از string محاسبه کنی. _(اختیاری=cellmin)_ |
| const string[] | مقدار property، به عنوان string. اگر می‌خوای integer ذخیره کنی از این استفاده نکن.                                                                            |

## مقدار برگشتی

این تابع هیچ مقدار خاصی برنمی‌گردونه.

## مثال‌ها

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

//should print :)
```

```pawn
setproperty(.value = 123984334, .string = ":)");

// The rest is the same as above.
```

## خوب است بدانید

:::tip

توصیه می‌شه به جای این native ها از PVars/SVars یا [پلاگین GVar](https://github.com/samp-incognito/samp-gvar-plugin) استفاده کنی چون خیلی کند هستن.

:::

## توابع مرتبط

- [getproperty](getproperty): گرفتن مقدار یک property.
- [deleteproperty](deleteproperty): حذف یک property.
- [existproperty](existproperty): بررسی اینکه آیا یک property وجود داره یا نه.
