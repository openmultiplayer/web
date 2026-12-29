---
title: DB_GetLegacyDBResult
sidebar_label: DB_GetLegacyDBResult
description: 获取通过DB_ExecuteQuery分配的SQLite查询结果内存句柄
tags: ["sqlite"]
---

## 描述

此函数用于获取通过[DB_ExecuteQuery](DB_ExecuteQuery)执行的 SQLite 数据库查询结果的内存句柄。

| 参数            | 说明                                                       |
| --------------- | ---------------------------------------------------------- |
| DBResult:result | 数据库查询句柄（由[DB_ExecuteQuery](DB_ExecuteQuery)返回） |

## 返回值

返回数据库查询结果集句柄的内存地址。

## 示例

```pawn
static DB:gDBConnectionHandle;

// ...

public OnGameModeInit()
{
    // ...

    // 建立数据库连接
    gDBConnectionHandle = DB_Open("example.db");

    // 检测数据库连接状态
    if (gDBConnectionHandle)
    {
        // 执行数据库查询
        new DBResult:result_set = DB_ExecuteQuery(gDBConnectionHandle, "SELECT * FROM `examples`");
        print("成功连接数据库 \"example.db\"");

        if (result_set)
        {
            // 输出传统查询结果内存句柄
            printf("传统查询结果内存句柄: 0x%x", DB_GetLegacyDBResult(result_set));
            DB_FreeResultSet(result_set);  // 释放结果集
        }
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
    if (DB_Close(gDBConnectionHandle))
    {
        // 重置句柄
        gDBConnectionHandle = DB:0;
    }
    return 1;
}
```

## 值得了解

:::warning

使用零以外的非法结果集句柄将导致服务器崩溃！请始终通过[DB_ExecuteQuery](DB_ExecuteQuery)获取有效的查询结果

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
