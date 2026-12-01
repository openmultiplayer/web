---
title: 起始ID
sidebar_label: 起始ID
description: 各类实体（如物体、玩家或载具）的ID起始编号规则
tags: ["limits"]
---

本文档列出了多种实体类型的起始 ID 编号规则。  
诸如物体、玩家或载具等所有实体都使用 ID 进行标识，部分类型从 0 开始计数，另一些则从 1 开始。

| 实体类型                                                                                  | 起始 ID |
| ----------------------------------------------------------------------------------------- | ------- |
| [3D 文本标签](../functions/Create3DTextLabel)                                             | 0       |
| [演员](../functions/CreateActor)                                                          | 0       |
| [文件句柄](../functions/fopen)                                                            | 0       |
| [帮派区域](../functions/GangZoneCreate)                                                   | 0       |
| [物体](../functions/CreateObject)                                                         | 1       |
| [拾取物](../functions/CreatePickup)                                                       | 0       |
| 玩家                                                                                      | 0       |
| [玩家职业](../functions/AddPlayerClass)                                                   | 0       |
| [文本绘图](../functions/TextDrawCreate)/[玩家文本绘图](../functions/CreatePlayerTextDraw) | 0       |
| [定时器](../functions/SetTimer)                                                           | 1       |
| [载具](../functions/CreateVehicle)                                                        | 1       |

请注意：**载具和物体的 ID 从 1 开始计数**！如果计划使用数组存储所有 ID，需要将 CreateObject/CreateVehicle 等函数返回的 ID 值减 1，才能正确对应数组索引位置。
