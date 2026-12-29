---
title: GetCustomModelPath
sidebar_label: GetCustomModelPath
description: 获取自定义模型路径。
tags: ["custom model", "custom skin", "simple model"]
---

<VersionWarn version='omp v1.1.0.2612' />

## 描述

获取自定义模型路径。

| 参数      | 说明                                        |
| --------- | ------------------------------------------- |
| modelid   | 要查询的自定义模型 ID                       |
| dffPath[] | 数组变量（引用传递），用于存储 DFF 文件路径 |
| dffSize   | DFF 路径存储数组的长度                      |
| txdPath[] | 数组变量（引用传递），用于存储 TXD 文件路径 |
| txdSize   | TXD 路径存储数组的长度                      |

## 返回值

如果操作成功则返回`true`，否则返回`false`。

## 示例代码

```pawn
new
    modelid = -2000,  // 自定义模型ID
    dffPath[64],      // DFF路径存储数组
    txdPath[64];      // TXD路径存储数组

GetCustomModelPath(modelid, dffPath, sizeof(dffPath), txdPath, sizeof(txdPath));

printf("[ID %d 自定义模型路径]\n\
    DFF文件: %s\n\
    TXD文件: %s",
    modelid, dffPath, txdPath);  // 输出路径信息
```

## 相关函数

- [AddSimpleModel](AddSimpleModel): 添加一个新的自定义简单物体模型
- [AddSimpleModelTimed](AddSimpleModelTimed): 添加一个新的自定义简单物体模型
- [IsValidCustomModel](IsValidCustomModel): 验证自定义模型 ID 有效性
