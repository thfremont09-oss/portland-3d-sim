# Graph Report - graph  (2026-12-15)

## Corpus Check
- 15 files · ~15,743 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 207 nodes · 455 edges · 12 communities (7 shown, 5 thin omitted)
- Extraction: 91% EXTRACTED · 9% INFERRED · 0% AMBIGUOUS · INFERRED: 42 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- main.js
- city.js
- Cars
- inspect
- calibrate.mjs
- json
- build.py
- rules.js
- Q

## God Nodes (most connected - your core abstractions)
1. `boot()` - 31 edges
2. `inspect()` - 18 edges
3. `planUI()` - 16 edges
4. `makeBuildings()` - 14 edges
5. `ui()` - 14 edges
6. `Cars` - 12 edges
7. `Mesh3` - 12 edges
8. `makeStreets()` - 12 edges
9. `setMode()` - 12 edges
10. `rerun()` - 11 edges

## Surprising Connections (you probably didn't know these)
- `indexAll()` --indirect_call--> `pts()`  [INFERRED]
  src/main.js → src/city.js
- `boot()` --calls--> `Cars`  [EXTRACTED]
  src/main.js → src/cars.js
- `boot()` --calls--> `makeGround()`  [EXTRACTED]
  src/main.js → src/city.js
- `boot()` --calls--> `waterMask()`  [EXTRACTED]
  src/main.js → src/city.js
- `paintRoads()` --calls--> `rgb()`  [EXTRACTED]
  src/main.js → src/city.js

## Import Cycles
- None detected.

## Communities (12 total, 5 thin omitted)

### Community 0 - "main.js"
Cohesion: 0.08
Nodes (44): bytes(), hash(), inRing(), makeTerrain(), add(), boot(), CONG, DIFF (+36 more)

### Community 1 - "city.js"
Cohesion: 0.18
Nodes (21): box(), BRICK, cone(), dm(), groundTone(), HOUSE, makeBuildings(), makeGround() (+13 more)

### Community 2 - "Cars"
Cohesion: 0.12
Nodes (14): carGeo(), Cars, PAINT, change(), net(), signals(), solve(), assign() (+6 more)

### Community 3 - "inspect"
Cohesion: 0.15
Nodes (23): area(), base(), drawClock(), esc(), idle(), inspect(), legend(), num() (+15 more)

### Community 4 - "calibrate.mjs"
Cohesion: 0.10
Nodes (17): A, As, big, enc, g, gv, inn, net (+9 more)

### Community 6 - "build.py"
Cohesion: 0.22
Nodes (5): baseY(), demv(), height(), P(), polys()

### Community 8 - "rules.js"
Cohesion: 0.22
Nodes (6): HOURS, PALETTES, useGroup, USES, zoneInfo, ZONES

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Cars` connect `Cars` to `main.js`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `boot()` (e.g. with `base()` and `loop()`) actually correct?**
  _`boot()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **Should `main.js` be split into smaller, more focused modules?**
  _Cohesion score 0.08067375886524823 - nodes in this community are weakly interconnected._
- **Why does `boot()` connect `main.js` to `city.js`, `Cars`, `inspect`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `makeBuildings()` (e.g. with `.build()` and `.tri()`) actually correct?**
  _`makeBuildings()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `Cars` be split into smaller, more focused modules?**
  _Cohesion score 0.12 - nodes in this community are weakly interconnected._
- **Why does `Mesh3` connect `city.js` to `main.js`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._