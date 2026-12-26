---
title: Get3DTextLabelText
sidebar_label: Get3DTextLabelText
description: 获取3D文本标签的文字内容
tags: ["3dtextlabel"]
---

<VersionWarn version='omp v1.1.0.2612' />

## 描述

获取 3D 文本标签的显示文字内容。

| 参数          | 说明                                               |
| ------------- | -------------------------------------------------- |
| Text3D:textid | 要获取文字的 3D 文本标签 ID                        |
| const text[]  | 用于存储文字的字符数组（按引用传递）               |
| len           | 文字缓冲区最大容量（建议使用 sizeof 获取数组长度） |

## 返回值

如果操作成功则返回`true`，否则返回`false`。

## 示例

```pawn
new Text3D:gMyLabel;

public OnGameModeInit()
{
    gMyLabel = Create3DTextLabel("你好 世界!", 0x008080FF, 30.0, 40.0, 50.0, 40.0, 0, false);

    new text[16];
    Get3DTextLabelText(gMyLabel, text, sizeof(text));
    // `text` 的内容为 '你好 世界!'
    return 1;
}
```

## 相关函数

- [Create3DTextLabel](Create3DTextLabel): 创建 3D 文本标签
- [Update3DTextLabelText](Update3DTextLabelText): 更新 3D 文本标签的文本内容与颜色
- [GetPlayer3DTextLabelText](GetPlayer3DTextLabelText): 获取玩家 3D 文本标签的文本内容
