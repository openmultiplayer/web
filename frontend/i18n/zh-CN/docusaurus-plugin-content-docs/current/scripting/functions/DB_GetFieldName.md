---
title: DB_GetFieldName
sidebar_label: DB_GetFieldName
description: 返回指定索引处的字段名称。
tags: ["sqlite"]
---

## 描述

此函数返回指定索引处的字段名称。

| 参数                   | 说明                                                     |
| ---------------------- | -------------------------------------------------------- |
| DBResult:result        | 查询结果句柄（由[DB_ExecuteQuery](DB_ExecuteQuery)返回） |
| field                  | 要获取的字段索引（从 0 开始）                            |
| output[]               | 存储字段名称的字符数组                                   |
| size = sizeof (output) | 字符数组的最大存储长度                                   |

## 返回值

- **true** - 结果集句柄有效且字段存在
- **false** - 结果集句柄无效或字段不存在

## 示例

```pawn
static DB:gDBConnectionHandle;

public OnGameModeInit()
{
    // ...

    // 建立数据库连接
    gDBConnectionHandle = DB_Open("example.db");

    // 检测数据库连接状态
    if (gDBConnectionHandle)
    {
        // 从'join_log'表中选择第一条记录
        new DBResult:db_result_set = DB_ExecuteQuery(gDBConnectionHandle, "SELECT * FROM `join_log` LIMIT 1");

        if (db_result_set)
        {
            // 获取结果集字段总数
            new columns = DB_GetFieldCount(db_result_set);

            // 预分配字段名称存储空间
            new field_name[32];

            // 遍历所有字段索引
            for (new index; index < columns; index++)
            {
                // 将第index个字段名称存入field_name
                DB_GetFieldName(db_result_set, index, field_name, sizeof(field_name));

                // 输出字段信息
                printf("字段索引 %d 名称: \"%s\"", index, field_name);
            }

            // 释放结果集
            DB_FreeResultSet(db_result_set);
        }
    }
    else
    {
        print("无法连接数据库 \"example.db\"");
    }
}

public OnGameModeExit()
{
    // 关闭数据库连接
    if (DB_Close(gDBConnectionHandle))
    {
        gDBConnectionHandle = DB:0;  // 重置句柄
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
