---
title: db_get_field_assoc
sidebar_label: db_get_field_assoc
description: 通过字段名称获取当前结果行的字符串内容。
tags: ["sqlite"]
---

:::warning

此函数已弃用，请使用 [DB_GetFieldStringByName](DB_GetFieldStringByName)。

:::

## 描述

通过字段名称获取当前结果行的字符串内容。

| 参数              | 说明                                       |
| ----------------- | ------------------------------------------ |
| DBResult:dbresult | 查询结果句柄（由[db_query](db_query)返回） |
| field[]           | 目标字段名称                               |
| result[]          | 存储结果的字符数组                         |
| maxlength         | 结果的最大存储长度                         |

## 返回值

- **1** - 结果集句柄有效且字段存在
- **0** - 结果集句柄无效或字段不存在

## 示例

```pawn
// examples.inc

// ...

Examples_ListNames(DB:dbConnectionHandle)
{
    // 执行数据库查询
    new DBResult:db_result_set = db_query(dbConnectionHandle, "SELECT `name` FROM `examples`");

    if (db_result_set)
    {
        // 预分配结果存储空间
        new result[256];

        // 遍历结果集
        do
        {
            // 获取'name'字段内容
            db_get_field_assoc(db_result_set, "name", result, sizeof(result));
        }
        while (db_next_row(db_result_set));  // 跳转至下一行

        // 释放结果集
        db_free_result(db_result_set);
    }
}
```

```pawn
// mode.pwn

// ...

#include <examples>

static DB:gDBConnectionHandle;

// ...

public OnGameModeInit()
{
    // ...

    // 建立数据库连接
    gDBConnectionHandle = db_open("example.db");

    // 检测数据库连接状态
    if (gDBConnectionHandle)
    {
        print("成功连接数据库 \"example.db\"");
        Examples_ListNames(gDBConnectionHandle);
    }
    else
    {
        print("无法连接数据库 \"example.db\"");
    }

    return 1;
}

public OnGameModeExit()
{
    // 关闭数据库连接
    if (db_close(gDBConnectionHandle))
    {
        gDBConnectionHandle = DB:0;  // 重置句柄
    }
    return 1;
}
```

## 值得了解

:::warning

使用**零以外的非法结果集句柄**将导致服务器崩溃！请始终通过[db_query](db_query)获取有效的查询结果

:::

## 相关函数

- [db_open](db_open): 建立 SQLite 数据库连接
- [db_close](db_close): 关闭 SQLite 数据库连接
- [db_query](db_query): 执行 SQL 查询语句
- [db_free_result](db_free_result): 释放查询结果内存
- [db_num_rows](db_num_rows): 获取结果集行数
- [db_next_row](db_next_row): 跳转至下一行数据
- [db_num_fields](db_num_fields): 获取结果集字段数量
- [db_field_name](db_field_name): 通过索引获取字段名称
- [db_get_field](db_get_field): 通过字段索引获取当前行数据
- [db_get_field_int](db_get_field_int): 通过字段索引获取整型数据
- [db_get_field_assoc_int](db_get_field_assoc_int): 通过字段名称获取整型数据
- [db_get_field_float](db_get_field_float): 通过字段索引获取浮点数据
- [db_get_field_assoc_float](db_get_field_assoc_float): 通过字段名称获取浮点数据
- [db_get_mem_handle](db_get_mem_handle): 获取通过 db_open 打开的 SQLite 数据库的内存句柄
- [db_get_result_mem_handle](db_get_result_mem_handle): 获取通过 db_query 执行的 SQLite 查询结果的内存句柄
- [db_debug_openfiles](db_debug_openfiles): 获取已打开的数据库连接数量（用于调试）
- [db_debug_openresults](db_debug_openresults): 获取已打开的结果集数量
