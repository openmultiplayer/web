---
title: SelectObject
sidebar_label: SelectObject
description: 显示光标并允许玩家选取物体
tags: ["player", "object"]
---

## 描述

显示光标并允许玩家选取物体。当玩家选中物体时会触发[OnPlayerSelectObject](../callbacks/OnPlayerSelectObject)回调。

| 参数名   | 说明                  |
| -------- | --------------------- |
| playerid | 可以选取物体的玩家 ID |

## 返回值

此函数不返回特定值。

## 示例代码

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/select", true))
    {
        SelectObject(playerid);
        SendClientMessage(playerid, 0xFFFFFFFF, "服务器：请选择你要编辑的物体！");
        return 1;
    }
    return 0;
}
```

## 相关函数

- [CreateObject](CreateObject): 创建物体
- [DestroyObject](DestroyObject): 销毁物体
- [MoveObject](MoveObject): 以指定速度将物体移动到新位置
- [EditObject](EditObject): 编辑物体
- [EditPlayerObject](EditPlayerObject): 编辑玩家物体
- [EditAttachedObject](EditAttachedObject): 编辑附加物体
- [CancelEdit](CancelEdit): 取消编辑操作

## 相关回调

- [OnPlayerSelectObject](../callbacks/OnPlayerSelectObject): 当玩家选择物体后触发
