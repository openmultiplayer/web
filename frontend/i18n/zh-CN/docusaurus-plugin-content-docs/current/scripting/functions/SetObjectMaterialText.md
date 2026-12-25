---
title: SetObjectMaterialText
sidebar_label: SetObjectMaterialText
description: 用文本替换物体的材质纹理。
tags: ["object"]
---

## 描述

用自定义文本替换指定物体的材质纹理。

| 参数                                     | 说明                                                               |
| ---------------------------------------- | ------------------------------------------------------------------ |
| objectid                                 | 要设置材质文本的物体 ID                                            |
| const text[]                             | 要显示的文本内容（最大 2048 字符）                                 |
| materialIndex                            | 要替换的材质索引（默认 0，范围 0-15）                              |
| OBJECT_MATERIAL_SIZE:materialsize        | 材质[尺寸](../resources/materialtextsizes)（默认 256x128）         |
| const fontFace[]                         | 使用的字体名称（默认 Arial）                                       |
| fontSize                                 | 字体大小（默认 24，最大 255）                                      |
| bool:bold                                | 是否加粗（true 为加粗，false 为正常；默认 true）                   |
| fontColour                               | 文本颜色（ARGB 格式，默认白色）                                    |
| backgroundColour                         | 背景颜色（ARGB 格式，默认无/透明）                                 |
| OBJECT_MATERIAL_TEXT_ALIGN:textAlignment | 文本[对齐方式](../resources/materialtextalignment)（默认：左对齐） |
| OPEN_MP_TAGS:...                         | 可变参数（支持多种标签类型的参数）                                 |

## 返回值

**true** - 函数执行成功

**false** - 函数执行失败

## 示例代码

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (strcmp("/text", cmdtext, true) == 0)
    {
        new objectId = CreateObject(19353, 0, 0, 10, 0.0, 0.0, 90.0); // 创建物体
        SetObjectMaterialText(objectId, "SA-MP {FFFFFF}0.{008500}3.{FF8200}DL", 0, OBJECT_MATERIAL_SIZE_256x128, "Arial", 28, false, 0xFFFF8200, 0xFF000000, OBJECT_MATERIAL_TEXT_ALIGN_CENT);
        // 在物体上显示"SA-MP 0.3.DL"文本，橙色字体黑色背景
        return 1;
    }
    return 0;
}
```

## 值得了解

:::tip

可使用[颜色嵌入](../resources/colorslist#颜色嵌入)代码实现文本多色效果

:::

:::warning

- 必须使用 **ARGB** 颜色格式（不同于客户端消息使用的 RGBA 格式）
- 同一物体最多只能应用 16 次材质文本修改

:::

## 相关函数

- [SetPlayerObjectMaterialText](SetPlayerObjectMaterialText): 为玩家物体设置材质文本
- [SetObjectMaterial](SetObjectMaterial): 将物体的纹理替换为游戏中其他模型的纹理

## 进阶地图编辑器

- [Ultimate Creator](https://github.com/NexiusTailer/Ultimate-Creator) 作者：Nexius
- [Fusez's Map Editor](https://github.com/fusez/Map-Editor-V3) 作者：RedFusion
- [Texture Studio](https://github.com/Pottus/Texture-Studio) 作者：Pottus

## 相关资源

- [材质文本尺寸](../resources/materialtextsizes)
- [材质文本对齐方式](../resources/materialtextalignment)
