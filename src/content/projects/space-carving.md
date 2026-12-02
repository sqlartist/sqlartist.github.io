---
title: "Relational space carving"
status: made
group: "Shape and space"
order: 2
posts:
  - relational-space-carving-in-sql-server-using-my-head
draft: false
---
Here is the complete documentation of how you can turn SQL Server into a crude 3D photogrammetry engine, taking a flat image, mathematically carving it in a database, and outputting a watertight mesh ready for the 3D printer. If a voxel is solid from the front view and solid from the side view on the exact same row, it survives. If not, it is carved away.
