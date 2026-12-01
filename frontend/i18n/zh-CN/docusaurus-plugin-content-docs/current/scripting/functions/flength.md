---
title: flength
sidebar_label: flength
description: 返回文件的长度。
tags: ["file management"]
---

## 描述

返回文件的长度（以字节为单位）。

| 参数        | 说明                                               |
| ----------- | -------------------------------------------------- |
| File:handle | 由 [fopen](fopen) 或 [ftemp](ftemp) 返回的文件句柄 |

## 返回值

文件长度（单位：字节）

## 示例

```pawn
// 以"只读"模式打开"file.txt"
new File:handle = fopen("file.txt", io_read);

// 检查文件是否成功打开
if (handle)
{
    // 成功

    // 输出"file.txt"的字节大小
    printf("文件大小: %d 字节", flength(handle));

    // 关闭"file.txt"
    fclose(handle);
}
else
{
    // 错误
    print("无法打开文件 \"file.txt\"。");
}
```

## 值得了解

:::warning

使用**无效句柄**将导致服务器崩溃！请通过 [fopen](fopen) 或 [ftemp](ftemp) 获取**有效句柄**。

:::

## 相关函数

- [fopen](fopen): 打开文件
- [fclose](fclose): 关闭文件
- [ftemp](ftemp): 创建临时文件流
- [fremove](fremove): 删除文件
- [fwrite](fwrite): 写入文件
- [fread](fread): 读取文件
- [fputchar](fputchar): 写入单个字符
- [fgetchar](fgetchar): 读取单个字符
- [fblockwrite](fblockwrite): 写入数据块
- [fblockread](fblockread): 读取数据块
- [fseek](fseek): 定位文件指针
- [fexist](fexist): 检查文件是否存在
- [fmatch](fmatch): 检查文件名模式匹配
- [ftell](ftell): 获取当前文件位置
- [fflush](fflush): 将文件刷新到磁盘（确保所有写入完成）
- [fstat](fstat): 返回文件的大小和时间戳
- [frename](frename): 重命名文件
- [fcopy](fcopy): 复制文件
- [filecrc](filecrc): 计算 CRC32 校验值
- [fattrib](fattrib): 设置文件属性
- [fcreatedir](fcreatedir): 创建目录
