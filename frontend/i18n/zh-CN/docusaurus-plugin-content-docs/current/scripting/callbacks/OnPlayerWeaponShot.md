---
title: OnPlayerWeaponShot
sidebar_label: OnPlayerWeaponShot
description: 当玩家射击时触发此回调函数。
tags: ["player"]
---

## 描述

当玩家射击时触发此回调函数（仅支持枪械类武器）。仅支持**乘客**位置的车载射击（不支持驾驶员车载射击，也不支持 Seasparrow / Hunter 射击）。

| 参数                    | 说明                                              |
| ----------------------- | ------------------------------------------------- |
| playerid                | 射击的玩家ID                                      |
| WEAPON:weaponid         | 使用的[武器ID](../resources/weaponids)            |
| BULLET_HIT_TYPE:hittype | 子弹命中的[目标类型](../resources/bullethittypes) |
| hitid                   | 被击中的玩家/载具/物体ID                          |
| Float:fX                | 命中点的X坐标                                     |
| Float:fY                | 命中点的Y坐标                                     |
| Float:fZ                | 命中点的Z坐标                                     |

## 返回值

**0** - 阻止子弹造成伤害

**1** - 允许子弹造成伤害

此回调始终在滤镜脚本中优先触发，返回0将阻止其他脚本处理此事件。

## 示例

```pawn
public OnPlayerWeaponShot(playerid, WEAPON:weaponid, BULLET_HIT_TYPE:hittype, hitid, Float:fX, Float:fY, Float:fZ)
{
    new string[144];
    format(string, sizeof(string), "武器ID %i，命中类型: %i，目标ID: %i，坐标: %f, %f, %f", weaponid, hittype, hitid, fX, fY, fZ);
    SendClientMessage(playerid, -1, string);
    return 1;
}
```

## 值得了解

:::note

- 仅在**启用**[延迟补偿](../../server/LagCompensation)时触发此回调
- 坐标的含义取决于**hittype**：
  - 当命中类型为BULLET_HIT_TYPE_NONE时，fX/fY/fZ为绝对坐标（若未命中则返回0.0）
  - 其他命中类型时，坐标为相对于hitid的偏移量

:::

:::tip

使用[GetPlayerLastShotVectors](../functions/GetPlayerLastShotVectors)可获取更详细的弹道向量信息

:::

# 已知错误与问题

:::warning

- 作为载具驾驶员开火，或在开启瞄准时向后射击（朝空中射击）时，不会调用此回调。
- 射击载具内的玩家时，此回调会以 `BULLET_HIT_TYPE_VEHICLE` 触发，并带有正确的 `hitid`（被击中玩家所在载具的 ID），而不会以 `BULLET_HIT_TYPE_PLAYER` 触发。
- **在 SA-MP 0.3.7 中部分修复**：如果恶意客户端发送伪造的武器数据，其他玩家的客户端可能会卡死或崩溃。为防止这种情况，请检查上报的 `weaponid` 是否真的能发射投射物。
- 作为驾驶员进行驾车射击、发射 Seasparrow、Hunter 或其他武装载具的炮塔时，不会调用此回调。

:::

## 相关回调

以下回调可能有用，因为它们以某种方式与此回调相关。

- [OnPlayerGiveDamage](OnPlayerGiveDamage): 当玩家造成伤害时触发

## 相关函数

以下函数可能有用，因为它们以某种方式与此回调相关。

- [GetPlayerLastShotVectors](../functions/GetPlayerLastShotVectors): 获取玩家最后发射的子弹向量

## 相关资源

- [子弹命中类型](../resources/bullethittypes)
