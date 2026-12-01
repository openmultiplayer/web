---
title: OnPlayerKeyStateChange
sidebar_label: OnPlayerKeyStateChange
description: 当玩家操作任何受支持的按键状态发生改变（按下/释放）时触发此回调。
tags: ["player"]
---

## 描述

当玩家操作任何[受支持按键](../resources/keys)的状态发生改变（按下/释放）时触发此回调。<br/>方向键（上/下/左/右）不会触发 OnPlayerKeyStateChange。

| 参数     | 说明                                                       |
| -------- | ---------------------------------------------------------- |
| playerid | 操作按键的玩家 ID                                          |
| newkeys  | 当前按下的按键位掩码 - [详见此处](../resources/keys)       |
| oldkeys  | 状态改变前按下的按键位掩码 - [详见此处](../resources/keys) |

## 返回值

- 此回调不处理返回值
- 始终在游戏模式脚本中优先触发

## 值得了解

<NoteNPCCallbacksZH_CN />

:::tip

方向键（上/下/左/右）不会触发 OnPlayerKeyStateChange<br/>需通过[GetPlayerKeys](../functions/GetPlayerKeys)在[OnPlayerUpdate](OnPlayerUpdate)或定时器中检测

:::

## 相关函数

以下函数可能有用，因为它们以某种方式与此回调相关。

- [GetPlayerKeys](../functions/GetPlayerKeys): 检测玩家当前按下的按键

## 扩展说明

### 基本原理

此回调在玩家按下或释放任何受支持按键时触发（参见[按键](../resources/keys)）。<br/>这些"按键"并非真实键盘映射，而是《圣安地列斯》的功能键绑定。例如无法直接检测**空格键**，但可以检测"**冲刺**"功能键（默认绑定为空格）。

### 参数解析

参数包含按键状态变化前后的位掩码。通过对比新旧掩码可以精确判断具体按键变化。由于采用位掩码机制，单个变量可能包含多个按键组合状态，直接值比较可能失效。

### 错误检测方式

假设需要检测"开火"键按下：

```pawn
if (newkeys == KEY_FIRE)
```

这段代码在你的测试中也许能工作，但它是错误的，说明测试并不充分。试着蹲下并按下开火键——代码会立刻失效。原因：此时 `newkeys` 不再等于 `KEY_FIRE`，而是 `KEY_FIRE` 与 `KEY_CROUCH` 的组合。

### 正确检测方式

变量可同时包含多个按键，因此需要位掩码来只检测单个按键：每个按键在变量中占用独立的一位（少数按键共用同一位，但它们分别是步行/车内两套按键，本来就不可能同时按下）。

```pawn
if (newkeys & KEY_FIRE)
```

此方式可正确检测组合键中的目标按键。注意这里必须使用单个 `&`（按位与），而不是 `&&`（逻辑与）。

此代码无论蹲下还是站立按开火键都能工作，但仍有一个问题：只要按住开火键，它就会持续为真。OnPlayerKeyStateChange 在每次按键变化时调用，而只要开火键仍被按住，这段代码就为真；此时再按下蹲键会再次触发。要检测按键“刚刚按下”而不在按住期间重复触发，就需要使用 oldkeys。

### 精确按键检测

检测按键刚被按下：

```pawn
if ((newkeys & KEY_FIRE) && !(oldkeys & KEY_FIRE))
```

### 检测按键释放

原理与上面完全相同，只是方向相反：

```pawn
if ((oldkeys & KEY_FIRE) && !(newkeys & KEY_FIRE))
```

### 组合键检测

如果要检测玩家同时按住蹲下和开火，下面的代码可以正常工作：

```pawn
if ((newkeys & KEY_FIRE) && (newkeys & KEY_CROUCH))
```

但如果你想检测他们**第一次**同时按下开火和蹲下，下面的代码**不会**生效。只有两个键在同一瞬间按下才行；只要有一点点先后差别（远小于半秒），它就不会工作：

```pawn
if ((newkeys & KEY_FIRE) && !(oldkeys & KEY_FIRE) && (newkeys & KEY_CROUCH) && !(oldkeys & KEY_CROUCH))
```

为什么不行？因为每次单个按键状态变化都会调用 OnPlayerKeyStateChange。玩家按下 KEY_FIRE 时，回调的 newkeys 含 KEY_FIRE 而 oldkeys 不含；接着按下 KEY_CROUCH 时，newkeys 同时含 KEY_CROUCH 和 KEY_FIRE，但此时 KEY_FIRE 已经出现在 oldkeys 中，所以 `!(oldkeys & KEY_FIRE)` 会失败。幸运的是，解决办法非常简单（实际上比原来的代码还简单）：

```pawn
if ((newkeys & (KEY_FIRE | KEY_CROUCH)) == (KEY_FIRE | KEY_CROUCH) && (oldkeys & (KEY_FIRE | KEY_CROUCH)) != (KEY_FIRE | KEY_CROUCH))
```

这看起来有点复杂，但它检查两个键都出现在 newkeys 中，并且并非两个都出现在 oldkeys 中；如果其中一个出现在 oldkeys 中也没关系，因为并不是两个都出现。用宏定义可以把这些写法大幅简化。

## 快捷方式定义

### 持续按住按键

定义宏：

```pawn
// HOLDING(keys)
#define HOLDING(%0) \
	((newkeys & (%0)) == (%0))
```

单键检测：

```pawn
if (HOLDING( KEY_FIRE ))
```

组合键检测：

```pawn
if (HOLDING( KEY_FIRE | KEY_CROUCH ))
```

### 首次按下按键

定义宏：

```pawn
// PRESSED(keys)
#define PRESSED(%0) \
	(((newkeys & (%0)) == (%0)) && ((oldkeys & (%0)) != (%0)))
```

单键检测：

```pawn
if (PRESSED( KEY_FIRE ))
```

组合键检测：

```pawn
if (PRESSED( KEY_FIRE | KEY_CROUCH ))
```

### 实时按键状态

定义宏：

```pawn
// PRESSING(keyVariable, keys)
#define PRESSING(%0,%1) \
	(%0 & (%1))
```

单键检测：

```pawn
if (PRESSING( newkeys, KEY_FIRE ))
```

组合键检测：

```pawn
if (PRESSING( newkeys, KEY_FIRE | KEY_CROUCH ))
```

### 释放按键检测

定义宏：

```pawn
// RELEASED(keys)
#define RELEASED(%0) \
	(((newkeys & (%0)) != (%0)) && ((oldkeys & (%0)) == (%0)))
```

单键检测：

```pawn
if (RELEASED( KEY_FIRE ))
```

组合键检测：

```pawn
if (RELEASED( KEY_FIRE | KEY_CROUCH ))
```

## 应用示例

### 按下开火键安装氮气

```pawn
public OnPlayerKeyStateChange(playerid, KEY:newkeys, KEY:oldkeys)
{
	if (PRESSED(KEY_FIRE))
	{
		if (IsPlayerInAnyVehicle(playerid))
		{
			AddVehicleComponent(GetPlayerVehicleID(playerid), 1010);
		}
	}
	return 1;
}
```

### 超级跳跃

```pawn
public OnPlayerKeyStateChange(playerid, KEY:newkeys, KEY:oldkeys)
{
	if (PRESSED(KEY_JUMP))
	{
		new
			Float:x,
			Float:y,
			Float:z;
		GetPlayerPos(playerid, x, y, z);
		SetPlayerPos(playerid, x, y, z + 10.0);
	}
	return 1;
}
```

### 使用动作键无敌

```pawn
new
	Float:gPlayerHealth[MAX_PLAYERS];

#if !defined INFINITY
	#define INFINITY (Float:0x7F800000)
#endif

public OnPlayerKeyStateChange(playerid, KEY:newkeys, KEY:oldkeys)
{
	if (PRESSED(KEY_ACTION))
	{
		// 按下动作键时保存当前生命值
		GetPlayerHealth(playerid, gPlayerHealth[playerid]);
		SetPlayerHealth(playerid, INFINITY);
	}
	else if (RELEASED(KEY_ACTION))
	{
		// 释放动作键时恢复生命值
		SetPlayerHealth(playerid, gPlayerHealth[playerid]);
	}
	return 1;
}
```

### 底层原理

你不需要关心它是怎么实现的，只需要知道效果：HOLDING 检测玩家是否正按着某个（或某些）键，不管之前是否已经按下；PRESSED 检测玩家是否刚刚按下；RELEASED 检测是否刚刚释放。不过如果你想了解更多，可以继续往下读。

之所以要这样写，而不是只用 & 或 ==，是为了只检测你关心的键，同时忽略其他可能按下的键。二进制中 KEY_SPRINT 是：

```
0b00001000
```

KEY_JUMP 是：

```
0b00100000
```

把它们按位或成目标键（这个例子里也可以相加，但并非总是如此）得到：

```
0b00101000
```

如果只使用 &，而 OnPlayerKeyStateChange 是因为玩家按下跳跃触发的，会得到：

```
newkeys = 0b00100000
wanted  = 0b00101000
ANDed   = 0b00100000
```

两个数按位与的结果不是 0，因此检查结果为真——这不是我们想要的。

如果只使用 ==，两个数显然不相等，检查会失败——这正是我们想要的。

如果玩家同时按着跳跃、冲刺和蹲下，会得到：

```
newkeys = 0b00101010
wanted  = 0b00101000
ANDed   = 0b00101000
```

按位与的结果与所需按键相同，也不是 0，因此会给出正确答案；但两个原始数不相等，所以 == 会失败。上面的两个例子中，一个给出了正确答案，另一个给出了错误答案。如果用 & 和 == 比较第一个例子，会得到：

```
newkeys = 0b00100000
wanted  = 0b00101000
ANDed   = 0b00100000
```

显然 wanted 和 ANDed 不相等，检查失败——正确。第二个例子：

```
newkeys = 0b00101010
wanted  = 0b00101000
ANDed   = 0b00101000
```

wanted 和 ANDed 相等，比较结果为真——同样正确。

因此，用这种方法可以准确检测某些键是否按下，并忽略其他可能按下的键；oldkeys 检查只是把 == 换成 !=，确保所需按键之前没有被按下，从而知道其中一个键是刚刚按下的。
