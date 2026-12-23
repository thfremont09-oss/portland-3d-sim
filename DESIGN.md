# Portland Twin: design

The city is the interface. Panels are quiet, solid and small; the model fills the screen.

**Idea:** a harbor chart that stands up. NOAA charts print land in buff, shallow water in pale blue and every annotation in magenta. Here magenta means one thing only: something the user selected or changed.

Not based on UXKIN examples (that library wasn't connected).

## Opening menu
- The page opens on a low view over the wharves in fall morning light, drifting slowly (still when reduced motion is on). Three ways in: Explore the city, Plan a change, Take a tour. Links to a place, plan or tour skip the menu.
- White text sits on a dark shade that is at least 74% solid behind every line. Pointing at Plan a change previews zoning.
- `public/preview.jpg` is the picture shown when the link is shared. It is this view at 1200 by 630. Take a new one if the view changes.

## Two tabs
- **City** is for exploring. The model fills the screen, with one bar of six controls at the bottom. Nothing is colored by data. A click opens a small card. Controls are always dark, so the city stays the bright thing on screen.
- **Planning** is for work. Tools are docked left, details docked right. One land layer and one street layer can be on together, each with its key. It is always drawn in daylight, so colors match the key.
- Changes made in Planning stay in City, with a note that says so.
- **History**, opened from the City bar, swaps the bar and the tabs for one panel: the year, a slider over a small chart of when today's buildings went up, jumps to the mapped years, and one line that says what the streets and shore are based on. Buildings with a shaky year are paler. Lost buildings wear the same skin as today's and sink in the year they went. Three links fly to the best places to watch: the 1866 fire, Union Station and old Franklin Street. Old streets are one neutral color, because we don't know their paving.

## Color
| Token | Light | Dark | Role |
|---|---|---|---|
| panel | #ffffff | #10262c | Panels |
| ink | #12282e | #e9f1f1 | Text |
| soft | #4d6369 | #a3b8bb | Secondary text, 4.5:1 or better |
| line | #d5dfe0 | #2a444b | Dividers |
| wash | #eef3f2 | #18343b | Input and control fills |
| harbor | #0b5563 | #7cc6d2 | Buttons, links, focus |
| chart magenta | #b5157a | #ff7cc4 | Selected or changed, nothing else |

Congestion: #3f9e86, #d9b92f, #dd7a2e, #ab2038. Change: teal for less traffic, magenta for more.
Zoning follows planning convention: homes yellow to brown, business red, industry purple, parks green, waterfront blue.

## Type
Overpass (drawn from US highway signs). 20/700 title, 17/700 panel heading, 15 body, 13 notes. Tabular numerals. Sentence case.

## Shape
4px spacing steps. Panels 10px radius, controls 6px. One soft shadow on panels. Icons are 1.75px strokes.

## Words
Every number says where it came from: Measured, State estimate, Our estimate, or Typical pattern. Moving cars are always called a model.
