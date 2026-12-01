---
title: filecrc
sidebar_label: filecrc
description: 返回文件的32位CRC值。
tags: ["file management"]
---

<VersionWarnZH_CN version='omp v1.1.0.2612' />

## 描述

返回文件的 32 位 CRC 值。

| 参数             | 说明   |
| ---------------- | ------ |
| const filename[] | 文件名 |

## 返回值

返回文件的 32 位 CRC 值，若文件无法打开则返回 **0**。

## 示例

```pawn
new crc = filecrc("file.txt");

if (crc)
{
    // 成功
    printf("CRC 值 = %d", crc);
}
else
{
    // 错误
    print("文件 \"file.txt\" 不存在或无法打开。");
}
```

## 值得了解

:::note

- CRC 值是校验文件内容在传输过程中是否发生变化、或文件是否被编辑过的有效指标（前提是保存了原始文件的 CRC 值）
- 此函数返回的 CRC 值与 ZIP 归档（PKZip、WinZip）以及 "SFV" 工具和文件格式中所使用的 CRC 值相同

:::

## 相关函数

- [fopen](fopen): 打开文件
- [fclose](fclose): 关闭文件
- [ftemp](ftemp): 创建临时文件流
- [fremove](fremove): 删除文件
- [fwrite](fwrite): 写入文件
- [fputchar](fputchar): 写入单个字符
- [fgetchar](fgetchar): 读取单个字符
- [fblockwrite](fblockwrite): 写入数据块
- [fblockread](fblockread): 读取数据块
- [fseek](fseek): 定位文件指针
- [flength](flength): 获取文件长度
- [fexist](fexist): 检查文件是否存在
- [fmatch](fmatch): 检查文件名模式匹配
- [ftell](ftell): 获取当前文件位置
- [fflush](fflush): 将文件刷新到磁盘（确保所有写入完成）
- [fstat](fstat): 返回文件的大小和时间戳
- [frename](frename): 重命名文件
- [fcopy](fcopy): 复制文件
- [fattrib](fattrib): 设置文件属性
- [fcreatedir](fcreatedir): 创建目录
