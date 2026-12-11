---
title: 贡献指南
sidebar_label: 贡献指南
description: 如何修正、新增和翻译 open.mp 文档中的页面。
tags: ["contributing", "documentation"]
---

这些文档向所有人开放改进。你只需要一个 [GitHub](https://github.com) 账号：小修正完全可以在浏览器里完成，无需了解 Git。

不想用 GitHub？在 [Discord](https://discord.gg/samp) 或[论坛](https://forum.open.mp)报告错误同样有帮助。

## 修正页面

每个页面都有 **在 GitHub 上编辑** 链接：桌面端在右栏，手机端在页面内容下方。它会打开 GitHub 编辑器中该页面的文件（需要先登录）。

例如，在 [SetVehicleAngularVelocity](../scripting/functions/SetVehicleAngularVelocity) 页面上，它会打开[这个文件](https://github.com/openmultiplayer/web/edit/master/frontend/docs/scripting/functions/SetVehicleAngularVelocity.md)。

完成修改后，以 **Pull Request** 的形式提出。维护者和其他社区成员会审核，可能会建议修改，然后合并。

## 新增页面

### 在浏览器中

在 [GitHub](https://github.com/openmultiplayer/web/tree/master/frontend/docs) 上打开页面应属的文件夹，然后使用 **Add file → Create new file**（如果文件已经写好，也可用 **Upload files**）。

文件必须以 `.md` 结尾，并使用 Markdown 编写（[指南](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax)）。然后选择 **Propose new file** 发起 Pull Request。

### 在电脑上

克隆仓库并在本地启动站点：

```sh
git clone https://github.com/openmultiplayer/web.git
cd web/frontend
npm install
npm start
```

站点运行在 `http://localhost:3000`，保存时会自动重新加载。

任何编辑器都可以。[Visual Studio Code](https://code.visualstudio.com) 配合 [markdownlint](https://marketplace.visualstudio.com/items?itemName=DavidAnson.vscode-markdownlint) 扩展可以发现大多数 Markdown 错误，[Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode) 可以保持格式一致。

#### 预览翻译

本地站点一次只显示一种语言，默认为英文。要检查译文，先停止（<kbd>Ctrl</kbd> + <kbd>C</kbd>），然后在同一个 `frontend` 文件夹中用该语言启动：

```sh
npm start -- --locale pt-BR
```

之后它运行在 `http://localhost:3000/pt-BR/`。使用 `frontend/i18n/` 下的语言文件夹名（`pt-BR`、`de`、`zh-CN`……）。`--` 会把选项传给站点；没有它，npm 会自己留下这个参数。

预览时，语言菜单无法切换语言：其他语言会显示「Page not found」，直到你用该语言重启。再次运行 `npm start` 可回到英文。

## 翻译

每种语言都在 `frontend/i18n/<language>/docusaurus-plugin-content-docs/current/` 下有自己的一份文档副本，目录和文件名与英文 `frontend/docs/` 相同。要翻译某个页面，就在相同路径下新增或编辑文件。没有译文的页面会显示英文版本。

界面文本（按钮、标签、首页）位于 `frontend/i18n/<language>/code.json`；[仓库 README](https://github.com/openmultiplayer/web/blob/master/frontend/README.md#ui-translations-codejson) 说明了如何更新它。

要帮助维护某种语言，请提交 Pull Request，把你的 GitHub 用户名加到 [`CODEOWNERS`](https://github.com/openmultiplayer/web/blob/master/CODEOWNERS) 中该语言对应的行，这样有改动时就会请你审核。

## 约定

想查看页面可用的所有内容（提示框、代码块、表格等）与 Markdown 并排渲染的效果，请参阅[格式示例](Examples)。

### Front matter

每个页面都以 front matter 开头：

```md
---
title: SetPlayerPos
sidebar_label: SetPlayerPos
description: 设置玩家的位置。
tags: ["player"]
---
```

- `title` 和 `description` 是必需的。description 会显示在搜索引擎和链接预览中。
- `tags` 对函数和回调很重要：**第一个标签决定页面在侧边栏中的分组**（玩家、载具、NPC、字符串、服务器……）。请使用已有标签；第一个标签无法识别的页面会归入「其他」。
- 如果值中包含冒号，请用引号括起来，否则页面无法构建。

其他可放在 front matter 中的内容，请参阅 [Docusaurus 文档](https://docusaurus.io/docs/api/plugins/@docusaurus/plugin-content-docs#markdown-front-matter)。

### 新增资源页

`scripting/resources/` 下的页面由 [`src/lib/resourceGroups.ts`](https://github.com/openmultiplayer/web/blob/master/frontend/src/lib/resourceGroups.ts) 中的列表在侧边栏分组。新增页面时，请把文件名加到对应分组，否则它会出现在「其他」下。

### 标题

页面标题会从 front matter 自动显示，因此不要以 `#` 标题开头。章节从 `##` 开始：

**不要：**

```md
# 我的标题

这是关于……的文档

# 子章节
```

**要：**

```md
这是关于……的文档

## 子章节
```

### 内部链接

链接其他页面时请使用相对路径，而不是完整 URL，这样链接在所有语言和本地预览中都能正常工作：

**不要：**

```md
需配合 [OnPlayerClickPlayer](https://www.open.mp/docs/scripting/callbacks/OnPlayerClickPlayer) 使用
```

**要：**

```md
需配合 [OnPlayerClickPlayer](../callbacks/OnPlayerClickPlayer) 使用
```

`../` 表示向上一级文件夹：从 `functions/` 中的页面出发，`../callbacks/` 会到达 callbacks 文件夹。不要写 `.md`。

### 代码

把代码块的语言标记写成 `pawn`（三个反引号后紧跟 `pawn`）以获得 Pawn 高亮：包括 `Float:` 这样的标签、`format()` 占位符和 `{FFFFFF}` 颜色。现有页面使用 `c`，高亮效果相同。C/C++ 插件代码请使用 `cpp`。

在句子中，函数名、数值以及其他非普通语言的内容都应放在反引号中：

**不要：**

> fopen 函数返回一个带 File: 标签的值，下一行会加上 4。

**要：**

> `fopen` 函数返回一个带 `File:` 标签的值，下一行会加上 `4`。

### 提示与警告

对于读者绝不能错过的事情，请使用提示框：

```md
:::warning

此函数已在 open.mp 中移除。请改用 [SetPlayerPos](../functions/SetPlayerPos)。

:::
```

可用类型：`note`、`info`、`tip`、`warning` 和 `danger`。请保持简短并节制使用，否则它们就失去了醒目效果。

### 版本提示

仅在特定版本中存在的函数以版本横幅开头：

```md
<VersionWarn version='omp v1.1.0.2612' />
```

请使用函数加入时的版本，例如 `omp v1.1.0.2612` 或 `SA-MP 0.3.7`。

### 表格

把列名放在表头行，而不是第一行数据：

**不要：**

```md
|         |          |
| ------- | -------- |
| 耐久度  | 引擎状态 |
| 650     | 完好无损 |
| 650-550 | 白色烟雾 |
```

**要：**

```md
| 耐久度  | 引擎状态 |
| ------- | -------- |
| 650     | 完好无损 |
| 650-550 | 白色烟雾 |
```

### 图片

把图片放在 `frontend/public/images/` 下的文件夹中，并从 `/images/` 链接，例如 `![说明](/images/your-folder/picture.png)`。拿不准时，照抄已有带图片页面的做法。

## 许可协议

所有 open.mp 项目都有[贡献者许可协议](https://cla-assistant.io/openmultiplayer/homepage)：你同意让我们使用你的作品，并以开源许可证发布。你首次发起 Pull Request 时，CLA Assistant 机器人会发布签署链接。
