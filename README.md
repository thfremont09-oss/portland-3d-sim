# Portland Twin

An interactive 3D model of the Portland, Maine peninsula, built from city and state map data. Look up any lot, change a street, and see how modeled traffic reroutes.

This is a model, not an official map or a traffic study.

## Run it

    npm install
    npm run dev

`npm run deploy` makes it public on Cloudflare.

## What's here

| Folder | What it does |
|---|---|
| `public/` | The finished site and its data files |
| `src/main.js` | The page: camera, time, map views, panels |
| `src/city.js` | Turns data into hills, buildings and streets |
| `src/sim.js` | Traffic model: quickest routes as streets fill up |
| `src/cars.js` | Moving cars that follow the model's routes |
| `src/rules.js` | Zoning and land-use groups, typical daily traffic pattern |
| `scripts/` | Downloads and prepares the data |
| `DESIGN.md` | Colors, type and wording rules |
| `CLAUDE.md` | Guide for Claude Code |
| `docs/spec.md` | The full project spec |
| `docs/code-map.md` | Graphify map of how the code connects |

## Rebuild the data

    pip install -r scripts/requirements.txt
    python3 scripts/fetch.py
    python3 -W ignore scripts/build.py
    python3 -W ignore scripts/net.py
    python3 -W ignore scripts/export.py
    node scripts/calibrate.mjs

Downloads go in `raw/`, which isn't saved in the repo.

## Data

- City of Portland, Maine GIS and assessor: buildings, lots, zoning (May 1, 2026), historic districts, signals, trees, rail, shoreline. Downloaded December 15, 2026. Owners' names and mailing addresses were not downloaded.
- MaineDOT: 2025 average daily traffic, lanes, capacity, one-way streets.
- USGS 3D Elevation Program: terrain.
- Wikipedia, "List of tallest buildings in Maine": ten building heights.

Most building heights are estimates. Click a building to see where its height came from.

## Not built yet

Height limits, setbacks and allowed uses, development proposals, buses, walking, bikes, parking, events, and anything off the peninsula.
