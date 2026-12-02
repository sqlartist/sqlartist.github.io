---
title: "Feynman’s Postulate and a spelling corrector"
status: made
group: "Language and search"
order: 3
posts:
  - sum-over-every-path
code: https://github.com/sqlartist/feynman-sql
draft: false
---
This one started with a question I could not get rid of: what would it take to score a line of text data not by checking it against rules, but by considering every possible reading of it at once and letting the best one fall out? That question came from Feynman. Given a line of firewall log text, the engine produces the most likely reading of it with misspellings corrected, and a score for how coherent that reading is. Everything runs in SQL Server.
