---
title: DB_ExecuteQuery
sidebar_label: DB_ExecuteQuery
description: 此函数用于在已打开的SQLite数据库上执行SQL查询语句。
tags: ["sqlite"]
---

## 描述

此函数用于在已打开的 SQLite 数据库上执行 SQL 查询语句。

| 参数             | 说明                       |
| ---------------- | -------------------------- |
| DB:db            | 要执行查询的数据库连接句柄 |
| const query[]    | 需要执行的 SQL 查询语句    |
| OPEN_MP_TAGS:... | 不定数量的任意类型参数     |

## 返回值

执行成功时返回查询结果索引（从 1 开始），失败返回 0。

## 示例

```pawn
// 实体存储模块

EntityStorage_SpawnAll(DB:connectionHandle)
{
    // 从"entities"表中选择所有条目
    new DBResult:db_result_set = DB_ExecuteQuery(connectionHandle, "SELECT * FROM `entities`");

    // 验证数据库结果集句柄有效性
    if (db_result_set)
    {
        // 执行相关操作...

        // 释放结果集
        DB_FreeResultSet(db_result_set);
    }
}
```

```pawn
// 游戏模式主文件

#include <entity_storage>

static DB:gDBConnectionHandle;

// ...

public OnGameModeInit()
{
    // ...

    // 创建数据库连接
    gDBConnectionHandle = DB_Open("example.db");

    // 检测数据库连接状态
    if (gDBConnectionHandle)
    {
        print("成功连接数据库 \"example.db\"");
        EntityStorage_SpawnAll(gDBConnectionHandle);
    }
    else
    {
        print("无法连接数据库 \"example.db\"");
    }

    // ...

    return 1;
}

public OnGameModeExit()
{
    // 关闭数据库连接
    if (DB_Close(gDBConnectionHandle))
    {
        // 清理句柄
        gDBConnectionHandle = DB:0;
    }

    // ...

    return 1;
}
```

## 值得了解

:::warning

务必使用[DB_FreeResultSet](DB_FreeResultSet)释放查询结果！

:::

## 相关函数

- [DB_Open](DB_Open_Modern): 建立 SQLite 数据库连接
- [DB_Close](DB_Close_Modern): 关闭 SQLite 数据库连接
- [DB_ExecuteQuery](DB_ExecuteQuery): 执行 SQL 查询语句
- [DB_FreeResultSet](DB_FreeResultSet): 释放查询结果集内存
- [DB_GetRowCount](DB_GetRowCount): 获取结果集行数
- [DB_SelectNextRow](DB_SelectNextRow): 跳转至下一行数据
- [DB_GetFieldCount](DB_GetFieldCount): 获取结果集字段数量
- [DB_GetFieldName](DB_GetFieldName): 通过索引获取字段名称
- [DB_GetFieldString](DB_GetFieldString): 从当前结果行按索引获取字段内容
- [DB_GetFieldStringByName](DB_GetFieldStringByName): 从当前结果行按名称获取字段内容
- [DB_GetFieldInt](DB_GetFieldInt): 从当前结果行按索引获取整型字段内容
- [DB_GetFieldIntByName](DB_GetFieldIntByName): 从当前结果行按名称获取整型字段内容
- [DB_GetFieldFloat](DB_GetFieldFloat): 从当前结果行按索引获取浮点字段内容
- [DB_GetFieldFloatByName](DB_GetFieldFloatByName): 从当前结果行按名称获取浮点字段内容
- [DB_GetMemHandle](DB_GetMemHandle): 获取通过 DB_Open 打开的 SQLite 数据库的内存句柄
- [DB_GetLegacyDBResult](DB_GetLegacyDBResult): 获取通过 DB_ExecuteQuery 执行的 SQLite 查询结果的内存句柄
- [DB_GetDatabaseConnectionCount](DB_GetDatabaseConnectionCount): 调试用-获取已打开的数据库连接数
- [DB_GetDatabaseResultSetCount](DB_GetDatabaseResultSetCount): 获取已打开的数据库结果集数量
