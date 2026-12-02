---
title: "Doom"
status: made
group: "Games"
order: 1
posts:
  - running-doom-inside-sql-server
code: https://github.com/sqlartist/DoomSQL
draft: false
---
Actual Doom — real WAD, real BSP, real E1M1 — rendered by a relational database. A WAD file is already a relational database, the BSP tree is a recursive CTE, and Doom’s clipping is a window function. About three frames a second at 320×200, on an ordinary desktop instance. I got it there from 0.7 frames a second, eventually.
