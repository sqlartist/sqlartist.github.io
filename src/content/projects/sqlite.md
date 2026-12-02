---
title: "Running 1,000 SQLite Databases Inside SQL Server"
status: made
group: "Other computers"
order: 3
posts:
  - running-1000-standalone-sqlite-databases-inside-sql-server
code: https://github.com/sqlartist/sqlite_in_sql_server
draft: false
---
A SQLite database is just a single file on disk, and a file is just bytes. What happens if you store a complete, standalone SQLite database inside a VARBINARY(MAX) column in SQL Server, and mount it in memory only when a query asks for it?
