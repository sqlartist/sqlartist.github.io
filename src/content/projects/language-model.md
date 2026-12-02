---
title: "A ~~large~~ language model"
status: made
group: "Language and search"
order: 1
posts:
  - i-built-a-language-model-entirely-inside-sql-server
code: https://github.com/sqlartist/the-language-model
draft: false
---
Everyone knows a language model is matrix multiplication wearing a hat. Fewer people notice that matrix multiplication is just GROUP BY over a join, which means your database server has been capable of this all along. So I built one: weights in tables, forward pass as a query, back propagation as a sequence of UPDATE statements. I trained it on a curated corpus of 122 idiomatic SQL queries, so the thing generates SQL.
