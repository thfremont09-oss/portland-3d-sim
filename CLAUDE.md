# Portland Twin

Interactive 3D model of the Portland, Maine peninsula, built from real city and state data. People look up lots, change streets, and see how modeled traffic reroutes. The full goal is in `docs/spec.md`. It is a large, long-term spec, so work on it one piece at a time.

The code lives in the private GitHub repo `thfremont09-oss/portland-3d-sim`. An older copy from December 15, 2026 is in Cloudflare (`default/portland-twin`); don't work from it.

## Commands

- `npm install`, then `npm run build`: bundles `src/main.js` into `public/app.js`. `public/app.js` is committed, so rebuild it after every change in `src/`.
- `npm run dev`: builds and serves the site locally.
- `npm run deploy`: makes the site **public**. Only run it when the owner asks in so many words.
- To look at a page in a headless browser, open `index.html#shot`. That stops the draw loop. Then call `twin.frame(.016)` to draw one frame. `window.twin` also has `goTo`, `setMode`, `setTime`, `setSeason`, `select`, `step` and `change`.

## Where things are

- `src/main.js`: page, camera, panels, picking, time and season
- `src/city.js`: data files to meshes (hills, buildings, streets, shore)
- `src/sim.js`: traffic assignment. The page and `scripts/calibrate.mjs` both import it, so changing it means recalibrating.
- `src/cars.js`: moving cars that follow the model's routes
- `src/rules.js`: zone and land-use groups, hourly traffic pattern
- `docs/code-map.md`: Graphify map of the code from December 15, 2026. It may be out of date.

Units: metres in code, decimetres in the data files. x is east, y is up, z is south.

## Rebuilding the data

`pip install -r scripts/requirements.txt`, then in order:

    python3 scripts/fetch.py
    python3 -W ignore scripts/build.py
    python3 -W ignore scripts/net.py
    python3 -W ignore scripts/export.py
    node scripts/calibrate.mjs

Downloads go in `raw/`, which is not committed. `fetch.py` needs network access to `gis.portlandmaine.gov`, `arcgisserver.maine.gov` and `elevation.nationalmap.gov`. `build.py` depends on the exact terrain box and size that `fetch.py` asks for.

## Rules

- **Never invent Portland data.** No made-up geography, zoning rules or statistics. If something is missing, show it as missing.
- **Label every number by where it came from:** measured, state estimate, our estimate, or rough guess. Moving cars are always called a model. Results of a change are "an estimate, not a forecast".
- **Never download or show property owner names or mailing addresses.** The city's layers include them. `fetch.py` asks for fields by name to leave them out, so don't switch parcels, zoning or buildings to `*`.
- Zoning must use the code that took effect December 4, 2024 (ReCode Portland), not the older one.
- Follow `DESIGN.md`. Magenta means "selected or changed" and nothing else.
- Keep secrets and access tokens out of the repo.

## Known limits

- Heights: ten are published. The rest are estimated from floor counts, homes per lot, assessed value or a typical height. The city's `SQFT` field is lot size, not floor area.
- The traffic model was tuned to the same counts it is compared with, so its R² of 0.97 shows fit, not predictive power. It is weakest on I-295 ramps.
- It keeps the number of car trips fixed. Nobody switches to the bus, cancels a trip or travels at another time.
- The hourly pattern is a typical city pattern, not measured in Portland.

## Next up

1. "What can I build here": height limits, setbacks, allowed uses and a check of a proposed building against them (spec section 5). The spec is cut off partway through that section, so ask the owner for the rest.
2. Buses (Greater Portland METRO), walking, bikes, parking and events.

## The owner

Lila is not a professional developer. Explain things in plain English, skip the jargon, and be honest about what is real and what is estimated.
