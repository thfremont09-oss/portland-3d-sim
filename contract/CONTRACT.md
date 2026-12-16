# Contract v0.6 (draft)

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
  "version": "0.6",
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

## Worker messages

Renderer to worker:

| type | fields |
| --- | --- |
| `init` | `network` |
| `network` | `network`: the edited network. Cars carry over: a car keeps its position, lane and speed if its street still exists in the same direction; a car whose remaining route is broken gets the fastest new route to the same destination; a car on a removed street leaves |
| `trips` | `trips: [{ id, depart, route: [edge id, ...], speedFactor? }]` |
| `run` | `speed` (simulated seconds per real second) |
| `pause` | |

Worker to renderer, 10 times a second:

| type | fields |
| --- | --- |
| `frame` | `t` (simulated seconds), `count`, `data`: transferred `Float32Array` |
| `edited` | `kept`, `rerouted`, `dropped`: what happened to the cars after a `network` message |

`data` holds 6 floats per car: `id, x, z, heading, base, s`. `x, z` include the car's lane, and move smoothly between lanes during a lane change. `base` is the `net.json` edge ID and `s` the distance in meters along that street from its first point, for heights on bridges and hills. Smoothing between frames is the renderer's job.

## Open decisions

- Building IDs: the world side drops OBJECTID and CBL. Demand in week 3 needs one of them kept.
- `net.json` edge IDs are positions in its list and change whenever `scripts/net.py` reruns. Either each data build gets a version that frames and edits name, or the street data gets stable IDs.
- Whether a claude.ai-hosted page can start a Web Worker and fetch data from R2.
