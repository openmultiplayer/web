---
title: EndObjectEditing
sidebar_label: EndObjectEditing
description: 取消玩家的物体编辑模式。
tags: ["player", "object"]
---

<VersionWarn version='omp v1.1.0.2612' />

## 描述

取消指定玩家的物体编辑模式。

| 参数     | 说明                |
| -------- | ------------------- |
| playerid | 要取消编辑的玩家 ID |

## 返回值

此函数不返回特定值。

## 示例

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/stopedit", true))
    {
        EndObjectEditing(playerid);
        SendClientMessage(playerid, 0xFFFFFFFF, "服务器：物体编辑已终止！");
        return 1;
    }
    return 0;
}
```

## 相关函数

- [BeginObjectSelecting](BeginObjectSelecting): 选择物体
- [BeginObjectEditing](BeginObjectEditing): 编辑物体
- [BeginPlayerObjectEditing](BeginPlayerObjectEditing): 编辑玩家物体
- [EditAttachedObject](EditAttachedObject): 编辑附加物体
- [CreateObject](CreateObject): 创建物体
- [DestroyObject](DestroyObject): 销毁物体
- [MoveObject](MoveObject): 以指定速度将物体移动到新位置
