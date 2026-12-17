# Contract v0.10 (draft)

Status: draft from the world side's answers of 2026-12-16. Not yet agreed. Any change bumps the version, updates `examples/`, and is named in the pull request title.

## Coordinates

Copied from the world side, `scripts/build.py:8-11`:

```
LON0, LAT0 = -70.2637, 43.6583
KX = cos(LAT0) * 111412.84 - 93.5 * cos(3 * LAT0)
KY = 111132.92 - 559.82 * cos(2 * LAT0)
x = (lon - LON0) * KX
z = -(lat - LAT0) * KY
```

- Meters in every message. The world side's data files use tenths of a meter; this contract does not.
- +x east, +z south, +y up. The simulation is 2D on x/z; the renderer sets y.
- Heading: radians, 0 = east, counterclockwise seen from above (pi/2 = north = -z).

## Street network (`network.json`)

Built on the world side's `public/data/net.json` (MaineDOT), keeping its edge IDs.

```
{
  "version": "0.10",
  "nodes":   [{ "id", "x", "z" }],
  "edges":   [{ "id", "base", "from", "to", "points": [[x, z], ...],
                "lanes", "speed", "oneway", "width", "reversed", "priority", "bay", "name", "defaulted": [field, ...], "busOnly" }],
  "signals": [{ "node", "offset", "yellow", "source",
                "phases": [{ "duration", "green": [edge id, ...] }] }]
}
```

- `edges` are directed. A two-way street is two edges with the same `base`, the `net.json` edge ID.
- `points` run from `from` to `to`. Lanes are numbered from the right, 3.2 m wide. A two-way edge's lanes start at the centerline; a one-way edge's lanes are centered on it.
- `width` (optional) is the drawn width of the whole street in meters; lanes narrow to fit it, up to 3.2 m. `reversed` is true when `points` run opposite to the `net.json` street's points.
- `priority` (optional, default 0): higher means the street has right of way at intersections without signals. Built from road class: interstate 5, principal arterial 4, minor arterial 3, major collector 2, local 1. Equal priority means first come, first served; within the same priority, left turns yield. Traffic drives on the right.
- `bay` (optional): length in meters of a left-turn bay at the end of the edge, an extra lane numbered after the regular lanes and nearest the middle of the street. Inferred where the drawn street is wide enough for one more lane at least 2.8 m wide.
- `speed` is in m/s. `defaulted` lists the fields filled from defaults by street type.
- `busOnly` (optional): only buses may drive the edge. Car routing, detours and the turn and lane rules ignore it, a car trip that uses it is refused, and `place` refuses a car on it. See Buses for where these edges come from.
- `source` says where a signal's timing comes from: `measured` (city timing plans), `estimated` (Webster's method from modeled busiest-hour volumes, coordinated into green waves along arterials) or `guess`.
- Signals run fixed cycles. A phase lasts `duration` seconds; its last `yellow` seconds are yellow for the listed edges. Edges entering a signal node and listed in no phase are always red.

## How the engine drives a node

- Stop lines: cars stop short of each node, not at it. The engine cuts every edge back from its ends by a setback worked out from the widths of the streets that meet there and the angles between them: at most 25 m, at least 3 m where three or more streets meet, 2 m where one street bends. Every edge keeps at least 8 m.
- Turning paths: between the stop line and the next street, a car follows a curved path for its movement and lane, and slows to a speed it can corner at. A car enters only when no crossing path is occupied and there is room for its whole length beyond the node.
- Straight on: where no exit runs straight, the exit with the same street name counts as straight on. Failing that, it is the exit on a road at least as important with the gentlest bend, if that bend is under 75 degrees. Straight on gets the through lanes and through right of way.
- Lanes: on an edge shorter than 50 m any lane may make any turn, because there is no room to change lanes. Straight-on paths keep each lane lined up with the lane it meets; right turns start from the right, left turns from the left. Where a road splits into two straight-on branches, the lesser branch is reached from the lanes on its side and the main road keeps every lane.
- Choosing a lane: drivers move toward the lanes for a turn or exit up to 30 seconds of driving ahead, and must be in them within 15 seconds (at least 120 m) of the stop line. A driver who still reaches the stop line in the wrong lane takes an exit that lane allows and gets a new fastest route.
- Freeway merges: a ramp car looks for a gap in the right lane only where one of the two roads is 45 mph (20 m/s) or faster; elsewhere the join is an ordinary node. A road with fewer lanes that slides into the freeway at under 15° counts as a ramp even when both are tagged Interstate, such as the Fore River Parkway ramp onto I-295 southbound. Freeway drivers ease off for a moving ramp car beside them. In slow traffic (under 5 m/s) they also let in a ramp car that has waited a second at the end of the ramp, so the streams alternate. In slow traffic a driver opens a gap for a car signalling to move into its lane.
- Signals: phases are planned from the traffic model's turning volumes. A direction gets its own left-turn phase when its left turns times the oncoming traffic pass 50,000, 90,000 or 110,000 an hour for 1, 2 or 3+ oncoming lanes and there are at least 120 left turns an hour (a common planning rule of thumb, assumed).
- Merges: where two equal streams merge into one lane, a car that has waited a second takes the next turn, so the streams alternate.
- Gridlock: a car stuck for a minute at the head of a queue because its next street is full takes another open exit and a new fastest route. After 15 minutes with no way out it leaves the road and is counted as given up. Nothing jumps.
- Left out: edges whose name contains "Crossover" (median crossovers on I-295) are not driven. Our assumption: they are for emergency and maintenance vehicles only.

## Vehicle kinds

| kind | code | length | acceleration | comfortable braking | hardest braking | source |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| `car` | 0 | 4.5 m | 2.5 m/s² | 2.5 m/s² | 9 m/s² | our estimate (the engine's car before v0.9) |
| `bus` | 1 | 12 m | 0.9144 m/s² | 0.6096 m/s² | 7.0 m/s² | published: Texas DOT Roadway Design Manual, section 22.3.4, transit vehicles: "normal acceleration" 3 ft/s², "normal deceleration" 2 ft/s². Length and hardest braking: SUMO's documented defaults for its `bus` class (`length`, `emergencyDecel`) |
| `truck` | 2 | 7.1 m | 1.3 m/s² | 4.0 m/s² | 7.0 m/s² | SUMO's documented defaults for its `truck` class |

- Every kind keeps the car's 1.5 m gap when stopped, 1.0 s time gap and 0.5 m closest approach (our estimate). We found no cited reason to change them.
- A vehicle's position `s` is its front. Gaps are measured to the rear of the vehicle ahead, so drivers behind a bus keep their distance from a point 12 m behind its front. Room at spawn, in a node and in a lane change, merge or yield check counts the length of the vehicle that fills the space. Each driver accelerates and brakes by its own kind's numbers.
- None of these numbers were measured in Portland.
- The same TxDOT section limits braking to 8 ft/s² (2.4 m/s²) where riders stand. The engine does not enforce it: a bus still brakes up to 7.0 m/s² to avoid a crash. The Transit Capacity and Quality of Service Manual (TCQSM) is reported to assume 4.0 ft/s² (1.2 m/s²) for bus acceleration and braking; we could not open TRB's copy to confirm it, so it is not used.
- `trips` are always cars. The engine's `place` takes an optional kind after `speedFactor`.

## Clock

- The engine keeps a time of day in seconds after midnight, from 0 up to 86,400, that moves forward with every step and wraps at midnight. It starts at 0. `t` stays the simulated seconds since the start, and signals still run on `t`.
- A network edit carries the clock over.

## Scheduled vehicles and stops

`schedule` takes `[{ id?, kind, route: [edge id, ...], depart, stops?: [{ edge, s, dwell }] }]`.

- `depart` is a time of day in seconds. The vehicle enters at the start of its first edge the next time the clock reaches `depart`, wrapping at midnight. If its first lane has no room it waits, and no later scheduled vehicle on the same first edge enters before it. Setting the clock moves vehicles that are not yet due to the next time the new clock reaches their `depart`.
- `id` is optional. Without it the engine counts down from 16,777,215, the largest whole number a frame's 32-bit float holds exactly; cars placed by the page count up from 1. `schedule` returns the ids in order.
- `stops` run in route order. `edge` is an engine edge on the route, `s` meters along it from its start (kept at least 0.5 m short of its end), `dwell` seconds. Before each stop the vehicle moves to its rightmost lane and, from the point where it needs to, brakes at a steady rate no harder than its own comfortable braking to halt with its front at `s`, waits `dwell` seconds and goes on. It counts as at the stop within 0.5 m of `s` once it is slow enough to halt within one step at that braking (under 0.5 m/s for a car, 0.12 m/s for a bus). A stop whose edge is no longer ahead on the route, after a detour or an edit, is skipped.
- `onStop(vehicle, stopIndex, clock)`: when set on the engine, its return value in seconds replaces `dwell`. `clock` is the time of day. `stopIndex` counts from 0 in the vehicle's `stops`. The worker cannot set it.
- Drivers behind a stopped vehicle change lanes to pass it where the street has two or more lanes, and wait behind it on one lane. A vehicle at a stop does not ask for its turn at the node, and its waiting does not count toward detours, giving up or the page's stuck limit.
- `events` on the engine collects `{ type, id, stop?, clock }`: `depart` when the vehicle enters, `stop` when it halts at stop number `stop`, `leave` when that stop's dwell is over, `arrive` at the end of its route. `clock` is the time of day. Whoever reads `events` empties it.
- A network edit carries scheduled vehicles over like cars, keeping kind, stops and the time left at a stop. Vehicles not yet departed carry over too; a route that no longer exists is replaced by the fastest route from its first edge to the same destination, or to the nearest point it can still reach. One whose first edge is gone is dropped.
- Scheduled vehicles also appear in `finished` when they arrive. Every `finished` entry carries the vehicle's `kind`.
- `enter(entry, idx, s, v = 0)` places a scheduled vehicle already on its way: front at `s` meters along route edge number `idx`, moving at `v`. Give it only the stops still ahead. It returns false when there is no room there. It sends a `depart` event.
- `unschedule(ids)` drops vehicles not yet due from the timetable and takes those on the road off it.

## Buses

`sim/src/transit.ts` runs Greater Portland METRO's buses from `public/data/transit.json` (published GTFS timetable; see its `sources`). `npm run buses [7-9]` in `sim/` runs a weekday window with and without them, and once more without them with every car trip 2 s later, to show how much a run varies by chance.

- `busLanes(spec, bases)`: for each `net.json` edge in `bases` that the spec drives one way only, adds a `busOnly` edge the other way, with a new id after the largest. Both directions then lay their lanes out like a two-way street, so the bus lane sits beside the car lane. If the edge ends at a signal, the bus lane gets green with the most nearly parallel street entering there. Call it on `toSpec`'s output with `transit.stats.wrongWayEdges`: today `[310]`, 54 m of Western Promenade at Bramhall St that Route 8 drives against `net.json`'s one-way coding. Our assumption: Route 8 really drives it, so either the coding is wrong there or buses are allowed. We did not check which.
- `new Transit(file, network, { people?, gates?, perRun? })` matches every pattern to engine edges (`unroutable` lists failures; none today) and every stop to its edge and position. `people` are decoded `population.json` people; `gates` the gate nodes (the first `gates` of `zones`).
- `runs(day)`: the trips on `'weekday'`, `'saturday'` or `'sunday'`, with their riders.
- `serve(sim, day, until)`: takes this Transit's buses off the sim, then places every bus already under way at the clock where its timetable puts it, and schedules the rest that start before `until` (seconds of the service day). Returns `{ scheduled, placed, missed }`. Call it again after setting the clock. It sets `sim.onStop` and passes other vehicles to any hook that was there.
- `measures()`: the bus measures since the last `serve`. A bus's id is 16,000,000 plus its trip's position in `trips`.

Where buses go:
- A trip that starts off the map (`gi` ≥ 0) enters at that gate at its gate time. Otherwise it enters at the start of its first stop's street early enough to get there at the speed limit plus 30 s (our estimate), and waits there until the published time.
- A bus under way after a clock jump is placed at the distance along its route found by straight-line interpolation between the timetable points before and after the clock, or up to 100 m further back if there is no room.
- A bus stops only where someone boards or alights, and at its first stop when it starts there (our estimate). It does not wait for the timetable at later stops: `transit.json` does not say which stops are timepoints.

Riders:
- Commuters (weekdays): each leg of a `population.json` person whose mode is `transit`, home to work at `am` and back at `pm`. A leg boards at the first stop within 400 m of its start zone (our estimate: a quarter mile, a common planning rule of thumb) on the trip that reaches a stop within 400 m of its end zone soonest, leaving no earlier than its time and within an hour of it (our estimate). A home or job off the peninsula boards or leaves at the bus gate nearest its road out of town (our estimate). No transfers. Legs with no such trip are counted in `unassigned` (306 of 674 today) and left out.
- Everyone else: our estimate, scaled from METRO's published ridership. METRO's site says ridership "peaked in 2019 with over 2.1 million trips" and monthly ridership is "about 64% of 2019" (gpmetro.org, About Us, Performance Statistics). So 2,100,000 × 0.64 = 1,344,000 boardings a year (our estimate: that share holds all year), spread evenly over the year's bus trips in `transit.json`: 260 weekdays × 698 + 52 Saturdays × 451 + 52 Sundays × 0 (the feed's Sunday has no trips) = 204,932 trips, 6.6 boardings each. Every trip gets 6.6 riders less the day's matched commuter legs per trip, rounded at random, each boarding and leaving at random points along it (gate in, stops, gate out). So every hour's trips carry the same on average. The 70 trips that never reach the map and any real Sunday service are left out of the count of trips, which makes 6.6 too high.

Dwell and load:
- `onStop` sets each dwell from the riders: door time plus the longer of boarders × boarding time (front door) and alighters × alighting time (rear door), the doors working at once. This is the TCQSM's dwell formula for the busiest door; the door split is our estimate.
- Published, from the Transit Capacity and Quality of Service Manual's defaults as reproduced in Reilly and Levinson, Public Transport Capacity Analysis Procedures for Developing Cities (World Bank, 2011), Table 3-10: boarding 3.5 s a rider (smart card, or single ticket or token), 0.5 s more when riders are standing, alighting by the rear door 2.1 s. Door opening and closing: 4 s; search excerpts of TCQSM 2nd edition Part 4 give 2 to 5 s as reasonable, with 4 s in its example. We could not open TRB's copies of TCRP Report 165 (3rd edition) or Report 100 to confirm any of these. METRO's fare mix and low-floor boarding are not modeled.
- Load: riders board until the bus holds 74; the rest are counted as left behind. Published: METRO Title VI Program (April 2025), Table 7: its 40-foot New Flyer buses from 2019 to 2021 have 37 seats, a total capacity of 56 and a maximum load of 74 (twice the seats). Riders stand above 37. We do not know which bus runs which trip.

Bus measures (`busResults` in `metrics.ts`):
- On time: the share of stop departures from 59 s early to 5:59 late, METRO's standard ("no more than one (1) minute early and six (6) or more minutes late (00:59 early to 5:59 late)", Title VI Program 2025, section 6.3; METRO's web page says 0 to 5 minutes late instead). Measured at every stop a bus serves. Also the shares early and late and the average lateness.
- Bunching: for buses one after another on the same route and direction at the same stop, the actual gap minus the scheduled gap. `headwayCv` is the spread of that difference over the average scheduled gap (the form of the TCQSM's headway adherence measure; not checked against the text). `bunched` is the share of gaps under half the scheduled gap (our definition).
- Average dwell (doors and riders only, not waiting for the first departure), riders carried (including those on board when a bus enters at a gate), left behind, and the peak load with its route.
- `summarize` leaves buses out of trips, trip time, speed, time stopped, car miles and vehicles on the road. Street counts and queues still include them.

## Worker messages

Renderer to worker:

| type | fields |
| --- | --- |
| `init` | `network`, `dt?` (seconds per engine step, default 0.2) |
| `network` | `network`: the edited network. Cars carry over: a car keeps its position, lane and speed if its street still exists in the same direction; a car whose remaining route is broken gets the fastest new route to the same destination, or to the nearest point it can still reach; a car on a removed or reversed street leaves |
| `trips` | `trips: [{ id, depart, route: [edge id, ...], speedFactor? }]` |
| `run` | `speed` (simulated seconds per real second): the worker steps and sends a frame 10 times a second |
| `pause` | |
| `step` | `seconds`: move the simulation forward that many simulated seconds, then send one frame |
| `block` | `edge, lane, s0, s1`: cones close one lane of an engine edge from `s0` to `s1` meters along it (a crash or roadwork). Drivers leave the lane before the cones and nobody drives through them |
| `unblock` | `id?` from `blocked`; leave `id` out to remove every block |
| `speed` | `edge, speed?`: a new speed limit in m/s for an engine edge; leave `speed` out to restore the posted one |
| `clock` | `seconds`: set the time of day |
| `schedule` | `entries`: scheduled vehicles, as above |
| `flows` | `graph: { n, m, from, to, edge, dir, lanes }`, `zones`, `od`, `assignment: { t, trees }`: the traffic model's graph, zone nodes, trips between zones and shortest-path trees. The worker draws car routes from them. Send it after every `init` or `network` |
| `fill` | `count`: how many vehicles the page wants on the road. The worker adds cars anywhere along sampled routes, or removes vehicles of kind `car`, to reach it at once. After every `step` or `run` tick it then removes any vehicle stuck more than 75 seconds and starts up to 12 new cars at the start of sampled routes while it is short. Without `flows` it does neither |
| `join` | `edge, s`: a car enters the rightmost lane of an engine edge `s` meters along it, at 1.5 m/s, following the route of a car already on that edge, or just that edge. The worker answers `joined` |
| `remove` | `id`: take a car off the road |

Worker to renderer:

| type | fields |
| --- | --- |
| `frame` | `t` (the simulated seconds the positions show), `clock` (time of day), `count`, `data`: transferred `Float32Array`, `marks`: transferred `Float32Array`, `kinds`: transferred `Uint8Array`, `edges`: transferred `Int32Array`, `events`: scheduled-vehicle events since the last frame. Sent after `init`, `network`, each `step` and each `run` tick |
| `edited` | `kept`, `rerouted`, `dropped`: what happened to the cars after a `network` message |
| `blocked` | `id` of the cones a `block` message placed |
| `scheduled` | `ids` of the vehicles a `schedule` message added, in order |
| `joined` | `id` of the car a `join` message placed, or 0 when there was no room |

`marks` holds 5 floats per traffic cone: `x, z, heading, base, s`, with `base, s` as for cars. Each block gets a taper across its lane and a line of cones every 4 m along the edge next to the open lane. Cones are not carried over by a `network` message: the renderer places them again.

`kinds` holds one byte per car in `data` order: 0 car, 1 bus, 2 truck.

`edges` holds the engine edge each car is on, in `data` order. While a car crosses a node it is the turning path's edge.

Between engine steps a frame moves each car on along its lane at its current speed, so frames can come more often than the engine steps.

The page sends `step` once it has 0.1 simulated seconds to catch up, and waits for that frame before sending the next, so requests never pile up; one `step` asks for at most 0.5 seconds. It draws 0.2 seconds behind its own clock, between the two frames around that time. Car ids from `fill` and `join` count up from 1 in the worker. If the worker can't start or fails, the page runs the same messages on its own thread (`sim/src/host.ts`).

`data` holds 6 floats per car: `id, x, z, heading, base, s`. `x, z` are the middle of the car's front and include its lane; its body runs its kind's length back along `heading`. They move smoothly between lanes during a lane change or a ramp merge; `heading` turns into the move. While a car crosses a node, `x, z` follow its turning path and `base, s` stay at the end of the street it came from. `base` is the `net.json` edge ID and `s` the distance in meters along that street from its first point, for heights on bridges and hills. Smoothing between frames is the renderer's job.

## Decided

- Frames keep sending each vehicle's front. The page draws each model half its kind's length behind `x, z`, so a 12 m bus doesn't draw into the vehicle ahead. Until the page does that, `drawnOverlaps` checks what the page draws today and `bodyOverlaps` checks where vehicles really are.

## Open decisions

- Building IDs: the world side drops OBJECTID and CBL. Demand in week 3 needs one of them kept.
- `net.json` edge IDs are positions in its list and change whenever `scripts/net.py` reruns. Either each data build gets a version that frames and edits name, or the street data gets stable IDs.
- Whether a claude.ai-hosted page can start a Web Worker and fetch data from R2.
- SUMO's comfortable braking for trucks (4.0 m/s²) is harder than our car's (2.5 m/s²). Buses now use TxDOT's 2 ft/s²; trucks still need a cited number.
- Bus messages for the worker: none yet. The page needs a way to start a service day (`Transit.serve`) and to serve again after a `clock` message.
