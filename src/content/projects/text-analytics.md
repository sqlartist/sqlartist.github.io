---
title: "Text analytics on a spatial canvas"
status: made
group: "Language and search"
order: 2
posts:
  - feynmans-postulates-and-spatial-geometry-re-engineer-relational-text-analytics-in-t-sql
draft: false
---
Text processing in a database usually means string splitting, cursors or loops that go through the text a word at a time. This is a text-analytics engine built entirely in T-SQL, loosely based on Feynman’s “all paths” idea: tokenising, TF-IDF weighting and K-Means clustering as set operations, with the result drawn in SQL Server’s Spatial results view.
