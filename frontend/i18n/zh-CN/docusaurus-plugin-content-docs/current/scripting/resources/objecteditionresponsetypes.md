---
title: 物体编辑响应类型
sidebar_label: 物体编辑响应类型
tags: ["object"]
---

:::info

此处列出所有由[OnPlayerEditObject](../callbacks/OnPlayerEditObject)回调使用的物体编辑响应类型。

:::

| 数值 | 定义                 | 说明                                 |
| ---- | -------------------- | ------------------------------------ |
| 0    | EDIT_RESPONSE_CANCEL | 玩家按下 ESC 取消所有修改            |
| 1    | EDIT_RESPONSE_FINAL  | 玩家确认最终修改并点击保存按钮       |
| 2    | EDIT_RESPONSE_UPDATE | 玩家仅移动了物体（编辑操作尚未结束） |
