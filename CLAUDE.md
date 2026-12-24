# Portland Twin

Interactive 3D model of the Portland, Maine peninsula, built from real city and state data. People look up lots, change streets, and see how modeled traffic reroutes. The full goal is in `docs/spec.md`. It is a large, long-term spec, so work on it one piece at a time.

The code lives in the GitHub repo `thfremont09-oss/portland-3d-sim`, which is public. An older copy from December 15, 2026 is in Cloudflare (`default/portland-twin`); don't work from it.

## Commands

- `npm install`, then `npm run build`: bundles `src/index.js` into `public/app.js`. `public/app.js` is committed, so rebuild it after every change in `src/`.
- `npm run dev`: builds and serves the site locally.
- The live site is https://thfremont09-oss.github.io/portland-3d-sim/ (GitHub Pages, public). It serves the `gh-pages` branch, a copy of main's `public/` folder. It doesn't update on its own: run `scripts/site.sh` after merging into main. (A GitHub Actions workflow could do this automatically, but pushing one needs a GitHub sign-in with the `workflow` permission.) Planning issues people add are not saved there.
- `npm run deploy`: makes the site **public** on Cloudflare too. Only run it when the owner asks in so many words.
- To look at a page in a headless browser, open `index.html#shot`. That stops the draw loop. Then call `twin.frame(.016)` to draw one frame. `window.twin` also has `goTo`, `setMode`, `setTime`, `setSeason`, `select`, `step` and `change`.

## Where things are

- `src/index.js`: entry point. Connects the files below through `hooks`, which `main.js` calls when they exist.
- `src/main.js`: page, camera, lot and street cards, picking, time and season
- `src/menu.js`: the opening menu and the Menu button. `S.menu` is true while it is open.
- `src/verse.js`: how long the poem on the loading screen stays up, and the size of the data the loading bar counts to
- Loading: `load` in `main.js` fetches the files the controls need, tries twice, and shows "The city didn't load" if one is missing. The loading screen lifts in `begin`, which `index.js` calls last, once every button works. Keep it last.
- `wharves` in `src/city.js`: puts the wharf decks back under the harbor buildings. The scan's bare ground leaves them out.
- `src/place.js`: the tree and stop sign surveys don't line up exactly with the pavement and building outlines. A trunk in the roadway or inside a building moves to the nearest clear ground within 3 m, or is left out (11 of 8,773). A stop sign moves as far as it needs to. A parking space with a trunk in it stays empty
- `src/sight.js`: what the camera can see and how closely, when shadows need redrawing, and when to lower the resolution on slow computers
- `src/views.js`: the City and Planning tabs, the map layer buttons, pop-ups, the walking figure and the small City card. `src/layers.js` has the layer rules and the `#p=` part of links, tested by `test/layers.test.mjs`. `S.tab` is `city` or `plan`. `S.land` and `S.street` are the layers on the map, and `S.mode` is the street layer, else the land layer, else `model`.
- `src/history.js` and `public/data/history.json`: the History button in City. A year slider from 1785 to today. Buildings rise in the year they were built, and streets, bridges and the shoreline step back to what old maps show. `S.past` is the year, or null for today. Made by `scripts/history.py`, which says where each date comes from, from the city's historic surveys, the assessor and `scripts/history_traced.json` (streets and shoreline, read by hand off old USGS maps). Rerun it after `export.py`, `net.py` or `heights.py`. If `net.json` changes, the street years in the traced file have to be redone, because they go by order. In past years, anything in the scene not marked `userData.old` is hidden with a camera layer and its updates stop, so new features are hidden in the past unless you mark them with `old()` in `main.js`.
- `src/lost.js` and `public/data/lost.json`: buildings that are gone, drawn on the year slider: 485 along old Franklin Street and near Union Station (1954 Sanborn map), 614 inside the 1866 burned area (1857 county map), and Union Station, shaped by hand. Made by `scripts/lost.py`, which says where each date comes from, out of `scripts/lost_traced.json` (outlines traced off the scanned maps, and `first`, the oldest of the 1886, 1896 and 1909 Sanborn maps that shows each building). Rerun it after `history.py`. The scans aren't in the repo. The 1857 map prints householders' names: don't add them.
- `src/games.js`: the Changes panel in Planning, Hearts of Pine game days, and the plain-words summary of what a change does
- `src/parking.js`: street parking. Parked cars join and leave the moving traffic.
- `src/planning.js`: height limits, allowed uses, planning issues and stand-in buildings
- `src/stadium.js`: the proposed Cassidy Point stadium, modeled by hand from the club's December 2026 drawings (heartsofpine.com/cassidypoint, by SMRT and Gensler). It is built the first time it is shown, hides the five buildings it would replace, and levels the ground under itself while it shows. It also lists every seat, for the crowd. Don't copy the drawings into the repo: they are copyrighted
- `src/sports.js`: pickup games on the real fields and courts, and players and fans on game days. It borrows `figure`, `closeUp` and `cloth` from `src/people.js`. Each position is a formula of the time, so there is no state to keep. `playing(hour, ...)` decides which fields are busy: at least two from early morning to about 11:20 PM, then only the lit sand courts, until 1 AM. Fans are one drawing call per stand. Phones draw half of them
- `src/fields.js` and `public/data/fields.json`: sports fields, courts, stands, outfield walls and light towers, made by `scripts/fields.py`. Outlines are from OpenStreetMap (credit required, it's on the About panel), markings were read by eye from the state's 2022 aerial photo, heights are from the laser scan. It also levels the hills under the big fields.
- `src/streets.js` and `public/data/streets.json`: real pavement, sidewalks, crosswalks, lane lines, arrows, signal poles, flashers and stop signs, made by `scripts/streets.py`. It also says which corners have traffic lights and which have stop signs, and the moving cars obey it. In the Traffic and Parking views the colored streets from `net.json` are drawn over it.
- `src/lots.js` and `public/data/lots.json`: parking lots, driveways and private lanes, made by `scripts/lots.py`. Outlines are the city's. Rows of spaces are found in the 2022 aerial photo (downloaded to `raw/photo/`). The parked cars are simulated.
- `src/draw.js`: small drawing helpers shared by `fields.js`, `streets.js` and `lots.js`
- `public/data/bridges.json`: deck heights along streets that run on a bridge, made by `scripts/bridges.py` from the 2020 laser scan (deck points are class 17). The terrain is bare earth, with bridges taken out, so without it every bridge dips to the road below. It decides which road is on top by checking that the ground just past the deck is at deck height. `lift` raises the real pavement on decks (so far Deering Ave over I-295, Fore River Pkwy over the railway, Cassidy Point Dr). Rerun it after `streets.py`.
- `public/data/roofs.json`: measured heights and roof shapes, made by `scripts/roofs.py` from the 2020 USGS laser scan. It goes with `city.json` by building order, so rerun it after `export.py`.
- `public/data/heights.json`: heights for the 157 outlines `roofs.py` couldn't measure, mostly newer than the 2020 scan. Made by `scripts/heights.py` from, in this order: `scripts/known_buildings.json` (city approvals, permits and other published floor counts and heights, kept by hand, each with a source), roof points in the scan, the assessor's floors, and the middle height of similar measured buildings. A `0` means the building is gone (21 old outlines with only ground inside them in the scan) and the page doesn't draw it. When you learn a real floor count for a new building, add it to `known_buildings.json` and rerun. Good sources: the city's "Major Site Plan Approvals from 2020 to 2025" and "Units Constructed" map layers (links are in that file). `roofs.py` reads the file too: `skip` marks spots where the scan saw something else.
- `src/garages.js` and `public/data/garages.json`: 18 parking garages with open decks, listed by hand. `b` is the building's place in `city.json`, checked against `lot` by a test. `levels` counts the roof and is only given when published, like `spaces`. The parked cars are drawn by `src/lots.js` and are not counted as spaces.
- `src/townhomes.js`: the nine Winter Street Townhomes (39 to 55 Winter St), drawn from the architect's published floor plans. `DRAWN` in `src/city.js` lists buildings drawn this way, by city lot number.
- `LANDMARKS` in `src/city.js`: buildings shaped by hand from scan measurements. So far the Portland Observatory.
- `public/data/rules.json`: height limits and uses by zone, plus limits by city lot number, read off the Height Map (page 137 of the land use code, revised August 24, 2026). Kept by hand.
- `public/data/issues.json`: planning issues that ship with the page, with sources. Kept by hand.
- `src/city.js`: data files to meshes (hills, buildings, streets, shore)
- `src/sim.js`: traffic assignment. The page and `scripts/calibrate.mjs` both import it, so changing it means recalibrating.
- `src/cars.js`: moving cars. The engine in `sim/` drives them along the model's routes. This file hands it the corrected list of lights from `streets.json`.
- `src/stops.js`: makes the engine's cars obey stop signs. The engine has no stop signs of its own, so each signed approach gets a hidden light that turns green once the car has stopped and had its turn. Nothing in `sim/` is changed for this.
- `src/live.js`: the street card's lanes, crash or roadwork, and speed limit buttons
- `src/build.js`: "Put a building here". Placing, dragging and drawing a building, its card, and links (`#b=...` in the address holds the whole plan). `src/plan.js` has the shapes, trip rates and link format, tested by `test/plan.test.mjs`
- `public/data/values.json`: assessed land, building and taxable value and homes for each lot in `parcels.json`, in the same order, made by `scripts/values.py` from the city's FY26 tax book (April 1, 2025). The values inside `parcels.json` are from before 2021 and only feed the height estimates. The tax book lists owners: never copy those columns
- Crosswalks: `src/people.js` tells the engine who is on which crosswalk (`sim.crosswalks`), cars wait for them, and people ask `sim.mayCross` before stepping out. The rules are `WALKERS` in `sim/src/engine.ts`
- `src/foot.js`: "See it from the sidewalk". Eye-level camera, walking, and view links (`#v=...`, which can follow `#b=...&`)
- `src/travel.js` and `public/data/travel.json`: who drives, walks, bikes or takes the bus to a new building, fitted by `scripts/travel.py` to Census job locations and commuting data
- `src/stories.js`: guided stories ("Take a tour"). Each step sets the whole city to one state, and its numbers are read from the model, never typed in. Links are `#t=story~step`. Leaving puts back what the person had
- `sim/src/crowd.ts`: people going to restaurants, bars, shops and shows by day and hour, and the crowds at their doors. Places and posted hours are in `public/data/venues.json`, made by `scripts/venues.py` from OpenStreetMap. Don't add Google or Yelp listings: their terms don't allow it
- `src/sound.js`: street sound, made in the browser from what is near the camera. No recordings
- `src/gulls.js`: 17 gulls over the waterfront, for atmosphere. Each position is a formula of the time. They are drawn larger from far away so they can be seen, and hidden at night and in Planning.
- `src/looks.js`: what each building is made of. Picks wall material, period and window style from the assessor's year built, use and floor count. `FACTS` holds published wall materials for landmarks, with sources; the lot card shows them. Add to it only with a source.
- `src/light.js`: sky, sun color, haze, contact shadows, glow, water, and the grain on pavement, grass and leaves. For looks only: it never moves or adds anything.
- `src/labels.js`: names on the map. Area positions are from OpenStreetMap (credit required), streets from the state's road records, landmarks from city lot records. Don't add a name without a source.
- `src/detail.js`: modeled trim on older fronts (hoods, sills, brackets, shop cornices) and porches and bay windows on wooden homes. Which house has a porch or bay is a guess. Left out on phones.
- `src/signs.js`: shop signs. Names are from `public/data/venues.json` (OpenStreetMap), on the nearest front. Lettering and colors are made up.
- `src/trees.js`: the tree inventory's trees at three levels of detail, by distance
- `src/facade.js`: draws walls, windows, doors, shop fronts and roof texture on the graphics card, from the codes `looks.js` makes. Cornices, eaves, front steps, awnings and chimneys are real geometry, made by `edgeTrim` and `extras` in `src/city.js` (left out on phones).
- `src/vehicles.js`: seven car shapes, a box truck and a bus, plus paint colors. A car's color object also carries its shape (`color.body`), so it stays the same car when it parks. Cars are 4.05 to 4.85 m; the engine treats every car as 4.5 m. The engine sends each vehicle's front, so `cars.js` draws the model half its length behind it.
- Car motion: the engine moves five times a second. `cars.js` draws each car gliding between its last two engine positions, so everything is shown 0.2 s late. Don't go back to `sim.frame(ahead)` for drawing: it holds cars at the end of a block and then jumps them into the junction.
- `test/stops.test.mjs`: checks on GitHub that the engine runs the real lights and that drivers stop at every stop sign.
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
    python3 scripts/parking.py
    python3 scripts/roofs.py
    python3 scripts/heights.py
    python3 scripts/history.py --fetch
    python3 scripts/lost.py
    python3 scripts/fields.py
    python3 scripts/streets.py
    python3 scripts/lots.py
    python3 scripts/bridges.py

Downloads go in `raw/`, which is not committed. `fetch.py` needs network access to `gis.portlandmaine.gov`, `arcgisserver.maine.gov`, `services1.arcgis.com`, `gis.maine.gov`, `overpass-api.de` and `elevation.nationalmap.gov`. `build.py` depends on the exact terrain box and size that `fetch.py` asks for.

## Rules

- **Never invent Portland data.** No made-up geography, zoning rules or statistics. If something is missing, show it as missing.
- **Label every number by where it came from:** measured, state estimate, our estimate, or rough guess. Moving cars are always called a model. Results of a change are "an estimate, not a forecast".
- **Never download or show property owner names or mailing addresses.** The city's layers include them. `fetch.py` asks for fields by name to leave them out, so don't switch parcels, zoning or buildings to `*`.
- Zoning must use the code that took effect December 4, 2024 (ReCode Portland), not the older one.
- Follow `DESIGN.md`. Magenta means "selected or changed" and nothing else.
- Keep secrets and access tokens out of the repo.

## Simulation engine

- `sim/` (TypeScript simulation engine) and `contract/` (formats and messages between the engine and the page) belong to the simulation side.
- Work for the simulation side stays in `sim/` and `contract/`. Changes it needs in `src/` or `public/` go through a pull request for the world side to review.
- Any change to `contract/` bumps its version, updates `contract/examples/`, and is named in the pull request title.
- Commands: `cd sim && npm ci && npm test` runs the engine tests; `npm run typecheck` checks types. GitHub Actions runs both on every pull request that touches `sim/`, `contract/` or `pipeline/`.
- `npm run bench` times the engine on the real network; `npm run compare [street]` closes a street and prints before and after results.
- `pipeline/population/` builds `public/data/population.json`, one person per job with home or work on the peninsula, from Census LODES and ACS PUMS. It uses only the Python standard library. Run `python3 pipeline/population/fetch.py` (downloads into `raw/population/`), then `python3 pipeline/population/build.py`. Tests: `python3 -m unittest discover -s pipeline/population/tests -t pipeline/population`. Every assumption it makes is labeled in the file's `sources`.

## Known limits

- Building looks: shapes are measured, but wall materials are published for only 19 landmarks. Everywhere else material, paint color, windows, doors, awnings and chimneys are guesses from age and use. Many old buildings have 1900 as their year built, which looks like the assessor's stand-in for "old, not sure". Real estate photos are copyrighted and weren't used.
- Where a ramp and the street it joins have different heights in the data, a car now slides between them, but the slope can be too steep (I-295 and Route 77 ramps).
- The mix of car shapes and colors is a guess, not a Portland count.
- Heights: 97% of buildings are measured by the 2020 laser scan (4,435 of 4,571 drawn). Its tile files go in `raw/lidar/` (USGS project ME_SouthCoastal_2020_A20, 16 tiles cover the area, 10 of them have our buildings). Of the other 136: 33 use an approved or published height or floor count, 18 are our estimate with the reason on the card, 37 have one roof height from the scan, 2 use the assessor's floors, and 46 are set to the middle height of similar measured buildings (most are sheds and small additions; the big ones are 165 Sheridan St, 400 Commercial St and 100 W Commercial St Rear). Tested on measured buildings built since 2000, that last method is typically 2.5 m off and not biased. A published floor count becomes 3.2 m a floor plus 2.5 m.
- Trees over roofs: `leaves()` in `roofs.py` throws out laser hits on branches (most pulses nearby split, and some reached something 1.8 m or more lower). Before that, houses under trees came out typically 4.7 m too tall on the card compared with houses of the same assessor floor count, and now 0.4 m too short, with a typical miss of 1.0 m. A building's height is the top of its roof as drawn, so small rooftop rooms and chimneys that aren't drawn don't count.
- New buildings are drawn as plain blocks at one height, even where the real one steps (89 Elm St is 6 to 8 floors, drawn as 7; The Armature at 44 Hanover St is 3 to 8, drawn as 5, its average). Only the Winter Street Townhomes have their real shape. There, sizes are from the plans, heights and front colors are read off the architect's street view, and the back and end walls are a guess.
- The state has no aerial photo of Portland newer than 2022, so nothing built since can be checked from above.
- `roofs.py` tries several ways to draw each roof (flat, pitched, detailed, stepped) on half the laser points, keeps the one that best predicts the other half, then redraws it with all of them. `detailed` is what gives houses their dormers, porches and ells. That tests the fit, not the scan. Independent check: the cathedral spire measures 209 ft against a published 204. Some published heights look wrong (One Monument Square: 110 published, about 144 scanned).
- `city.json` still holds the older guesses, from floor counts, homes per lot, assessed value or a typical height. The page only uses them where nothing above applies. The city's `SQFT` field is lot size, not floor area.
- The traffic model was tuned to the same counts it is compared with, so its R² of 0.97 shows fit, not predictive power. It is weakest on I-295 ramps.
- It keeps the number of car trips fixed. Nobody switches to the bus, cancels a trip or travels at another time.
- The hourly pattern is a typical city pattern, not measured in Portland.
- **`signals` in `net.json` is wrong.** It has 96 corners, but the city's list mixes in crosswalk, school and warning flashers. Only 61 have real traffic lights (`lights` in `streets.json`). The moving cars use the 61. So do `npm run calibrate` in `sim/` (`--listed` goes back to the 96) and `sim/bench/overlap.ts`. `sim.js` and the other tools in `sim/bench/` still use the 96, because fixing that means recalibrating.
- Stop signs are from the 2017-2018 sign survey, so corners changed since then may be wrong. Washington Ave at Fox and at Walnut have lights on OpenStreetMap and in the 2022 photo but not in the city's records, so their poles are placed by guess. Oxford & Preble is on the city's signal list but only has flashing warning lights and stop signs, so it is a stop. Signal timing is estimated from the model's traffic, not the city's real timing. Two of the 61 lights (nodes 386 on State St and 571 at W Commercial St and Fore River Pkwy) always show green, because the engine only runs lights where three or more streets lead in.
- A few stop corners (Spring & Park, Clark & Danforth, Vaughan & West, Oxford & Preble) have a real flashing warning light hung over the road. It is not a traffic light. Red for drivers with a stop sign and yellow for the rest is a guess.
- Pavement, sidewalks and paint cover 965 street segments. Highways, ramps, bridges and private roads are still drawn as plain ribbons.
- Bridges: deck heights are measured, but decks are drawn as the street's ribbon with plain concrete sides. Piers are drawn only in water, since the scan doesn't show where they stand over land. Only the 10 downloaded scan tiles are used; all 37 places where two streets cross without meeting are inside them.
- Parking lots: 999 lots. In 604 of them, software found about 17,950 painted spaces in the 2022 photo. In 275 smaller lots with no visible lines, about 2,150 spaces are a guess and no lines are drawn. 120 have no spaces. Against the six lots on the peninsula with a published count, four matched closely (3 of 3, 4 of 4, 7 of 7, 13 of 15), one was over (36 for 25) and one was missed (0 of 4). Worn lines, shade and parked cars hide some rows. Garages are still plain buildings with no cars on top.
- Moving cars stop where the engine puts the line, worked out from street widths, not at the painted stop line. At some wide corners a car's front reaches the crosswalk.
- Trucks are off (`TRUCKS` in `cars.js`). In the engine as of December 18, 2026, a 7.1 m truck overlaps cars in the next lane on bends and narrow streets, for up to half a minute. The model is ready. Buses are drawn when the engine runs them; the page doesn't start METRO's timetable yet.
- Street parking is simulated, not live. Where people can park comes from the city's 2017-2018 sign survey. Spaces on a crosswalk, at a corner or where a car can't fit are left out (7,650 left of 8,776, and the page skips about 66 more that fall inside a building outline). How full it gets is a typical pattern.
- Game days: crowds and kickoff are sourced. The share of fans who drive (70%), people per car (2.5) and arrival timing are assumptions. Backups at lights are not modeled.
- The West Commercial Street inset on the Height Map was not matched to lots. Setbacks and lot coverage are not in yet.
- The stadium at Cassidy Point follows the club's conceptual drawings. Its position comes from matching their aerial view to three real buildings (the field came out 107 by 64 m, about right for soccer). Heights, seat counts and anything the drawings don't show are our estimate. No plans with measurements have been published.
- Pickup games, players, watchers and fans are made up and feed nothing else. Hadlock Field stays empty. Which courts have lights: the Deering Oaks sand (pole in the 2020 scan and 2022 photo), the basketball courts beside it (pole in the photo, height guessed) and Fitzpatrick. The two volleyball nets are placed by guess.
- History has lost buildings for three places only (old Franklin Street with Vine, Deer and Chatham, Union Station, and the 1866 burned area), so the rest of the city looks emptier than it was. The Franklin Street and Union Station ones are dated by the oldest Sanborn map that shows them: 298 by 1886 (pale from 1867, a guess), 48 by 1896, 39 by 1909, and 100 only in 1954 (pale from 1910, garages 1925). A building that was rebuilt or made much bigger counts from its new shape. Buildings that were on those older maps but gone by 1954 aren't drawn yet. Where nothing says when one went, it goes with the first newer building within 30 m, or in 1975. Which ones the Franklin Arterial took is an estimate: everything within 40 m of the old street, 151 without garages and sheds, against about 130 published. Shapes from the 1857 map are off by about 11 m typically and 30 m at worst, were slid up to 9 m off the streets, and their heights and walls are guesses. The fire destroyed 1,500 to 1,800 buildings, and 614 could be traced. Between the fire and 1886 there is no map, so only pale buildings and what still stands show there. The Library of Congress has not scanned its Sanborn sets from 1918, 1922, 1950 and 1975, so they can't be used from home. Union Station's outline is from the 1954 map, its tower is 138 ft from the railroad historians' Bull Sheet (Wikipedia says 188, but a 1909 photo fits 138), and other heights are judged from that photo. 1,990 or so buildings have a year from the city's historic research, 294 have none we trust and show only at Today. Before 1889 the streets and shore are from the 1889 map, which is too new for those years. Hills, trees, parks, railways, wharves and names are today's. A merged outline gets one year, so an old house inside a newer building can show up late (the McLellan House does).
- Issues people add are saved only on the claude.ai page, in its database (collection `issues`). Anywhere else they last until reload.

- Wharf decks along the harbor: the outline is the city's shoreline and the height is what the 2020 scan measured at the foot of the nearest building (2.2 to 3.9 m), so a deck far from any building is an estimate. Openings between piles aren't drawn. Docks up the Fore River and at the cruise terminal aren't fixed.
- The city's paint layer also traces the shoreline and streets off the peninsula. `streets.py` drops those lines (59 of them, 36 km).

## Next up

1. "What can I build here": height limits and allowed uses are in. Still to do: setbacks, lot coverage and a check of a proposed building against them (spec section 5). The spec is cut off partway through that section, so ask the owner for the rest.
2. Buses (Greater Portland METRO), walking, bikes and lots. Garages are drawn, but moving cars don't use them yet.

## The owner

The owner is not a professional developer. Explain things in plain English, skip the jargon, and be honest about what is real and what is estimated.
