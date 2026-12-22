# Portland Twin

An interactive 3D model of the Portland, Maine peninsula, built from city and state map data. Look up any lot, change a street or turn on a game day, and see in plain words what it does to modeled traffic and parking.

This is a model, not an official map or a traffic study.

## Run it

    npm install
    npm run dev

The live site is https://thfremont09-oss.github.io/portland-3d-sim/, served by GitHub Pages from the `gh-pages` branch. After merging into main, run `scripts/site.sh` to update it.

`npm run deploy` makes it public on Cloudflare.

## What's here

| Folder | What it does |
|---|---|
| `public/` | The finished site and its data files |
| `src/main.js` | The page: camera, time, map views, panels |
| `src/streets.js` | Real pavement, sidewalks, crosswalks, traffic lights and stop signs |
| `src/lots.js` | Parking lots, driveways and the cars in them |
| `src/city.js` | Turns data into hills, buildings and streets |
| `src/sim.js` | Traffic model: quickest routes as streets fill up |
| `src/cars.js` | Moving cars that follow the model's routes |
| `src/games.js` | Game days, and what a change does in plain words |
| `src/fields.js` | Sports fields, stands, walls and light towers |
| `src/parking.js` | Simulated street parking |
| `src/planning.js` | Height limits, allowed uses and planning issues |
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
    python3 scripts/parking.py
    python3 scripts/roofs.py
    python3 scripts/heights.py
    python3 scripts/fields.py
    python3 scripts/streets.py
    python3 scripts/lots.py
    python3 scripts/bridges.py

Downloads go in `raw/`, which isn't saved in the repo.

## Data

- City of Portland, Maine GIS and assessor: buildings, lots, zoning (May 1, 2026), historic districts, pavement, parking lots, driveways, sidewalks, road markings, signals, trees, rail, shoreline. Downloaded December 15, 2026. Owners' names and mailing addresses were not downloaded.
- MaineDOT: 2025 average daily traffic, lanes, capacity, one-way streets.
- USGS 3D Elevation Program: terrain.
- Wikipedia, "List of tallest buildings in Maine": ten building heights. Also the 2026 Hearts of Pine season, for crowds and kickoff times.
- OpenStreetMap contributors (ODbL): outlines of sports fields, courts and stands. Also used to check which corners have traffic lights.
- Maine GeoLibrary 2022 aerial photo: painted parking spaces, field markings and Hadlock's seat colors.
- City land use code, revised August 24, 2026: height limits and allowed uses.
- City street sign survey, 2017-2018: stop signs, and where parking is allowed. How full parking gets is simulated.
- News reports and Publick meeting summaries: planning issues. Each one links to its sources.

About 96% of building heights and roof shapes are measured from a 2020 USGS laser scan. The rest are estimates. Click a building to see where its height came from.

## Not built yet

Setbacks and lot coverage, checking a proposal against the rules, buses, walking, bikes, parking garages and lots, and anything off the peninsula.
