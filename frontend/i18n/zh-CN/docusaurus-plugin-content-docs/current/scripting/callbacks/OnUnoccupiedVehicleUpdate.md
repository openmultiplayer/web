---
title: OnUnoccupiedVehicleUpdate
sidebar_label: OnUnoccupiedVehicleUpdate
description: 当玩家的客户端同步未驾驶载具的位置时触发此回调函数。
tags: ["vehicle"]
---

## 描述

当玩家的客户端同步其未驾驶载具的位置时触发此回调函数。触发场景包括：

- 玩家处于载具外部时
- 玩家作为乘客乘坐无驾驶员载具时

| 参数           | 说明                                                                                  |
| -------------- | ------------------------------------------------------------------------------------- |
| vehicleid      | 被同步位置的载具ID                                                                    |
| playerid       | 发起位置同步的玩家ID                                                                  |
| passenger_seat | 乘客座位号（0=不在载具内，1=前排乘客，2=左后座，3=右后座，4+为巴士/客车等多座位载具） |
| Float:new_x    | 载具新的X坐标                                                                         |
| Float:new_y    | 载具新的Y坐标                                                                         |
| Float:new_z    | 载具新的Z坐标                                                                         |
| Float:vel_x    | 载具X轴速度分量                                                                       |
| Float:vel_y    | 载具Y轴速度分量                                                                       |
| Float:vel_z    | 载具Z轴速度分量                                                                       |

## 返回值

**0** - 停止向其他玩家同步该载具位置（仍会发送给发起更新的玩家）  
**1** - 允许正常处理同步数据

此回调始终在滤镜脚本中优先触发，因此在滤镜脚本中返回 0 也会阻止其他脚本处理该事件。

## 示例

```pawn
public OnUnoccupiedVehicleUpdate(vehicleid, playerid, passenger_seat, Float:new_x, Float:new_y, Float:new_z, Float:vel_x, Float:vel_y, Float:vel_z)
{
    // 检测移动距离是否过大
    if (GetVehicleDistanceFromPoint(vehicleid, new_x, new_y, new_z) > 50.0)
    {
        // 拒绝此次同步
        return 0;
    }

    return 1;
}
```

## 值得了解

:::warning

- 此回调触发频率极高（每秒多次/每个载具），请避免在此执行复杂计算或文件操作
- [GetVehiclePos](../functions/GetVehiclePos) 将返回同步前的旧坐标
- 此回调不会为火车触发

:::

## 相关回调

以下回调可能有用，因为它们以某种方式与此回调相关。

- [OnTrailerUpdate](OnTrailerUpdate): 当拖车位置同步时触发
