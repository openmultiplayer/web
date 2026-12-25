---
title: GetVehicleZAngle
sidebar_label: GetVehicleZAngle
description: 获取载具在 Z 轴（偏航角）的旋转角度。
tags: ["vehicle"]
---

## 描述

获取载具在 Z 轴上的偏航角。

| 参数         | 说明                                        |
| ------------ | ------------------------------------------- |
| vehicleid    | 目标载具 ID                                 |
| &Float:angle | 存储 Z 轴旋转角度的浮点变量（通过引用传递） |

## 返回值

**true** - 操作成功执行

**false** - 操作执行失败（指定载具不存在）

载具的旋转角度将被存储至指定变量。

## 示例

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
     if (strcmp(cmdtext, "/vehrot", true) == 0)
     {
          new
               vehicleid,
               Float:rotZ,
               string[64];

          vehicleid = GetPlayerVehicleID(playerid);

          GetVehicleZAngle(vehicleid, rotZ);

          format(string, sizeof(string), "当前载具旋转角度：%.0f度", rotZ);
          SendClientMessage(playerid, 0xFFFFFFFF, string);
          return 1;
     }
     return 0;
}
```

## 相关函数

- [GetVehicleRotationQuat](GetVehicleRotationQuat): 获取载具的四元数旋转参数
- [SetVehicleZAngle](SetVehicleZAngle): 设置载具朝向角度
- [GetVehiclePos](GetVehiclePos): 获取载具的位置
- [GetVehicleMatrix](GetVehicleMatrix): 获取载具的实际旋转矩阵
- [GetPlayerFacingAngle](GetPlayerFacingAngle): 获取玩家当前朝向角度
- [GetVehicleRotation](GetVehicleRotation): 获取载具的三轴旋转角度
