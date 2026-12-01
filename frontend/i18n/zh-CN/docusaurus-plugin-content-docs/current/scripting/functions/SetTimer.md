---
title: SetTimer
sidebar_label: SetTimer
description: 设置定时器在指定时间后调用函数。
tags: ["timer"]
---

## 描述

设置定时器在指定时间间隔后触发函数调用，可配置是否重复执行。

| 参数                 | 说明                                                         |
| -------------------- | ------------------------------------------------------------ |
| const functionName[] | 要调用的公共函数名称（需预先声明）。空字符串会导致服务器崩溃 |
| interval             | 触发间隔（毫秒）                                             |
| bool:repeating       | 是否重复执行（true=重复，false=单次）                        |

## 返回值

返回已启动定时器的 ID（从**1**开始顺序分配）

## 示例代码

```pawn
public OnGameModeInit()
{
    print("启动定时器...");
    SetTimer("OneSecondTimer", 1000, true); // 设置1秒重复定时器
}

forward OneSecondTimer();
public OneSecondTimer()
{
    print("已过去1秒钟");
}
```

## 值得了解

:::warning

- SA-MP 存在定时器精度问题（误差约 25%），可参考以下修复方案：[精度修复方案 1](https://sampforum.blast.hk/showthread.php?tid=289675)、[精度修复方案 2](https://sampforum.blast.hk/showthread.php?tid=650736)（open.mp 已修复此问题）
- 大量使用定时器会增加服务器 CPU/内存消耗

:::

:::note

- 定时器 ID 具有全局唯一性，不会重复使用。可通过[KillTimer](KillTimer)安全终止任意定时器（无论是否运行）
- 被调用的函数必须声明为 [public](../language/reference/Functions#-public-functions-function-main)，也就是说必须通过 [forward](../language/reference/Functions#-forward-declarations) 预声明。

:::

## 定义常量

| 常量名称      | 值  |
| ------------- | --- |
| INVALID_TIMER | 0   |

## 相关函数

- [SetTimerEx](SetTimerEx): 创建带参数的定时器
- [KillTimer](KillTimer): 终止定时器
- [IsValidTimer](IsValidTimer): 验证定时器有效性
- [IsRepeatingTimer](IsRepeatingTimer): 检测定时器是否循环
- [GetTimerInterval](GetTimerInterval): 获取定时器间隔时间
- [GetTimerRemaining](GetTimerRemaining): 获取定时器剩余时间
- [CountRunningTimers](CountRunningTimers): 统计运行中的定时器数量
