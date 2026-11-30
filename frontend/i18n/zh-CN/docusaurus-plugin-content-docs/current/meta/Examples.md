---
title: 格式示例
sidebar_label: 格式示例
description: 编写文档页面时可以使用的全部内容，每一项都同时展示渲染效果和对应的 Markdown 写法。
tags: ["contributing", "documentation"]
---

文档页面中可以使用的全部内容，每一项都展示其渲染效果以及实现它的 Markdown 写法。按需取用即可。关于书写规范（front matter、标题、链接），请参阅[贡献指南](Contributing)。

## 提示框

用于提醒读者不要错过的重要内容。请保持简短、克制使用，否则它们就不再醒目了。

:::note

旁注：有用，但跳过也不影响。

:::

:::info

帮助理解本页内容的背景信息。

:::

:::tip

更好的做法，或者一个捷径。

:::

:::warning

可能导致脚本出错或让读者意外的情况。

:::

:::danger

可能导致服务器崩溃或数据丢失的情况。

:::

```md
:::note

旁注：有用，但跳过也不影响。

:::
```

把 `note` 换成 `info`、`tip`、`warning` 或 `danger` 即可。开头的 `:::` 之后、结尾的 `:::` 之前都要留一个空行，否则内容可能不会按 Markdown 渲染。

### 带标题

:::tip[从 SA-MP 转过来？]

把标题写在方括号里，紧跟在类型之后。

:::

```md
:::tip[从 SA-MP 转过来？]

把标题写在方括号里，紧跟在类型之后。

:::
```

### 含列表与代码

:::warning

- 皮肤 **74** 并不存在。
- 皮肤 **300 到 311** 在旧版客户端上无法使用。

```pawn
SetPlayerSkin(playerid, 0);
```

:::

````md
:::warning

- 皮肤 **74** 并不存在。
- 皮肤 **300 到 311** 在旧版客户端上无法使用。

```pawn
SetPlayerSkin(playerid, 0);
```

:::
````

## 版本横幅

只在某个版本之后才提供的函数和回调，页面开头会有一张版本横幅。请填写它被加入的版本。

<VersionWarnZH_CN version='omp v1.1.0.2612' />

```md
<VersionWarnZH_CN version='omp v1.1.0.2612' />
```

如果是回调，需要注明，横幅会显示“回调”而不是“函数”：

<VersionWarnZH_CN name='回调' version='SA-MP 0.3.7' />

```md
<VersionWarnZH_CN name='回调' version='SA-MP 0.3.7' />
```

NPC 回调有专门的提示：

<NoteNPCCallbacksZH_CN />

```md
<NoteNPCCallbacksZH_CN />
```

## 代码

### 代码块

Pawn 代码请标注为 `pawn`：

```pawn
public OnPlayerConnect(playerid)
{
    new name[MAX_PLAYER_NAME];
    GetPlayerName(playerid, name, sizeof(name));

    new string[64];
    format(string, sizeof(string), "Welcome, {FFFF00}%s{FFFFFF}!", name);
    SendClientMessage(playerid, -1, string);
    return 1;
}
```

````md
```pawn
public OnPlayerConnect(playerid)
{
    ...
}
```
````

其他语言同理：配置文件用 `json`，终端命令用 `bash`，C/C++ 插件代码用 `cpp`。

```json
"pawn": {
    "main_scripts": ["gungame 1"]
}
```

```bash
./omp-server --dump-config
```

### 带标题

```pawn title="gamemodes/mygamemode.pwn"
#include <open.mp>

main() {}
```

````md
```pawn title="gamemodes/mygamemode.pwn"
#include <open.mp>
```
````

### 高亮指定行

用开头行的行号，或在代码中加注释，标出关键的几行：

```pawn {3}
public OnPlayerSpawn(playerid)
{
    SetPlayerPos(playerid, 1958.33, 1343.12, 15.36);
    return 1;
}
```

```pawn
public OnPlayerSpawn(playerid)
{
    // highlight-next-line
    GivePlayerWeapon(playerid, WEAPON_DEAGLE, 50);
    return 1;
}
```

````md
```pawn {3}
...
```

```pawn
// highlight-next-line
GivePlayerWeapon(playerid, WEAPON_DEAGLE, 50);
```
````

要标注多行，可以在它们两侧分别使用 `// highlight-start` 和 `// highlight-end`。

### 行内代码

函数名、取值和文件名请放进反引号：`SetPlayerPos`、`Float:`、`config.json`。

```md
函数名、取值和文件名请放进反引号：`SetPlayerPos`、`Float:`、`config.json`。
```

## 表格

| 生命值  | 引擎状态 |
| ------- | -------- |
| 650     | 未受损   |
| 650-550 | 白烟     |
| 550-390 | 灰烟     |

```md
| 生命值  | 引擎状态 |
| ------- | -------- |
| 650     | 未受损   |
| 650-550 | 白烟     |
| 550-390 | 灰烟     |
```

## 文本

**粗体**用于必须突出的词语，_斜体_用于强调，[链接](Contributing)指向其他页面。按键写作 <kbd>Ctrl</kbd> + <kbd>K</kbd>。

```md
**粗体**用于必须突出的词语，_斜体_用于强调，[链接](Contributing)指向其他页面。按键写作 <kbd>Ctrl</kbd> + <kbd>K</kbd>。
```

- 用短横线列出的列表
- 每行一项

1. 带编号的步骤
2. 按执行顺序排列

```md
- 用短横线列出的列表
- 每行一项

1. 带编号的步骤
2. 按执行顺序排列
```

> 引用，用于引自其他位置的文字。

```md
> 引用，用于引自其他位置的文字。
```

## 可折叠区块

用于多数读者可以跳过的长内容，例如完整的示例脚本：

<details>
<summary>展开完整脚本</summary>

```pawn
#include <open.mp>

main()
{
    print("Hello, world!");
}
```

</details>

````md
<details>
<summary>展开完整脚本</summary>

```pawn
...
```

</details>
````

## 图片

![身体部位参考图](https://assets.open.mp/assets/images/bodyParts/Body_parts.jpg)

```md
![身体部位参考图](https://assets.open.mp/assets/images/bodyParts/Body_parts.jpg)
```

自己的图片请放到 `frontend/public/images/` 下的某个文件夹，并以 `/images/your-folder/picture.png` 的形式引用。方括号中务必写好图片描述。
