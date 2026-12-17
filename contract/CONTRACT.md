# Contract v0.8 (draft)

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
  "version": "0.8",
  "nodes":   [{ "id", "x", "z" }],
  "edges":   [{ "id", "base", "from", "to", "points": [[x, z], ...],
                "lanes", "speed", "oneway", "width", "reversed", "priority", "bay", "name", "defaulted": [field, ...] }],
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
- `source` says where a signal's timing comes from: `measured` (city timing plans), `estimated` (Webster's method from modeled busiest-hour volumes, coordinated into green waves along arterials) or `guess`.
- Signals run fixed cycles. A phase lasts `duration` seconds; its last `yellow` seconds are yellow for the listed edges. Edges entering a signal node and listed in no phase are always red.

## How the engine drives a node

- Stop lines: cars stop short of each node, not at it. The engine cuts every edge back from its ends by a setback worked out from the widths of the streets that meet there and the angles between them: at most 25 m, at least 3 m where three or more streets meet, 2 m where one street bends. Every edge keeps at least 8 m.
- Turning paths: between the stop line and the next street, a car follows a curved path for its movement and lane, and slows to a speed it can corner at. A car enters only when no crossing path is occupied and there is room for its whole length beyond the node.
- Straight on: where no exit runs straight, the exit with the same street name counts as straight on. Failing that, it is the exit on a road at least as important with the gentlest bend, if that bend is under 75 degrees. Straight on gets the through lanes and through right of way.
- Lanes: on an edge shorter than 50 m any lane may make any turn, because there is no room to change lanes. Straight-on paths keep each lane lined up with the lane it meets; right turns start from the right, left turns from the left. Where a road splits into two straight-on branches, the lesser branch is reached from the lanes on its side and the main road keeps every lane.
- Choosing a lane: drivers move toward the lanes for a turn or exit up to 30 seconds of driving ahead, and must be in them within 15 seconds (at least 120 m) of the stop line. A driver who still reaches the stop line in the wrong lane takes an exit that lane allows and gets a new fastest route.
- Freeway merges: a ramp car looks for a gap in the right lane only where one of the two roads is 45 mph (20 m/s) or faster; elsewhere the join is an ordinary node. Freeway drivers ease off for a moving ramp car beside them, not for one standing still. In slow traffic a driver opens a gap for a car signalling to move into its lane.
- Signals: phases are planned from the traffic model's turning volumes. A direction gets its own left-turn phase when its left turns times the oncoming traffic pass 50,000, 90,000 or 110,000 an hour for 1, 2 or 3+ oncoming lanes and there are at least 120 left turns an hour (a common planning rule of thumb, assumed).
- Merges: where two equal streams merge into one lane, a car that has waited a second takes the next turn, so the streams alternate.
- Gridlock: a car stuck for a minute at the head of a queue because its next street is full takes another open exit and a new fastest route. After 15 minutes with no way out it leaves the road and is counted as given up. Nothing jumps.
- Left out: edges whose name contains "Crossover" (median crossovers on I-295) are not driven. Our assumption: they are for emergency and maintenance vehicles only.

## Worker messages

Renderer to worker:

| type | fields |
| --- | --- |
| `init` | `network` |
| `network` | `network`: the edited network. Cars carry over: a car keeps its position, lane and speed if its street still exists in the same direction; a car whose remaining route is broken gets the fastest new route to the same destination, or to the nearest point it can still reach; a car on a removed or reversed street leaves |
| `trips` | `trips: [{ id, depart, route: [edge id, ...], speedFactor? }]` |
| `run` | `speed` (simulated seconds per real second) |
| `pause` | |
| `block` | `edge, lane, s0, s1`: cones close one lane of an engine edge from `s0` to `s1` meters along it (a crash or roadwork). Drivers leave the lane before the cones and nobody drives through them |
| `unblock` | `id` from `blocked` |
| `speed` | `edge, speed?`: a new speed limit in m/s for an engine edge; leave `speed` out to restore the posted one |

Worker to renderer, 10 times a second:

| type | fields |
| --- | --- |
| `frame` | `t` (simulated seconds), `count`, `data`: transferred `Float32Array` |
| `edited` | `kept`, `rerouted`, `dropped`: what happened to the cars after a `network` message |
| `blocked` | `id` of the cones a `block` message placed |

`marks` holds 5 floats per traffic cone: `x, z, heading, base, s`, with `base, s` as for cars. Each block gets a taper across its lane and a line of cones every 4 m along the edge next to the open lane. Cones are not carried over by a `network` message: the renderer places them again.

`data` holds 6 floats per car: `id, x, z, heading, base, s`. `x, z` include the car's lane, and move smoothly between lanes during a lane change or a ramp merge; `heading` turns into the move. While a car crosses a node, `x, z` follow its turning path and `base, s` stay at the end of the street it came from. `base` is the `net.json` edge ID and `s` the distance in meters along that street from its first point, for heights on bridges and hills. Smoothing between frames is the renderer's job.

## Open decisions

- Building IDs: the world side drops OBJECTID and CBL. Demand in week 3 needs one of them kept.
- `net.json` edge IDs are positions in its list and change whenever `scripts/net.py` reruns. Either each data build gets a version that frames and edits name, or the street data gets stable IDs.
- Whether a claude.ai-hosted page can start a Web Worker and fetch data from R2.
