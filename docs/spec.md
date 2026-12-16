# Project spec

Written by the project owner. It stops partway through section 5.

```text
PROJECT: PORTLAND, MAINE — INTERACTIVE 3D URBAN DIGITAL TWIN
1. Project Vision

Build a sophisticated, highly interactive, browser-based 3D digital twin of the Portland, Maine peninsula.

The experience should combine:

The visual appeal and interactivity of The Sims.
The urban planning mechanics of SimCity and Cities: Skylines.
The geographic accuracy of Google Earth.
The analytical capabilities of professional urban planning and transportation simulation software.

This is NOT simply a 3D map or a city-building game.

It is a detailed, geographically accurate, data-driven simulation of the Portland peninsula that allows users to experiment with real-world development proposals, transportation changes, zoning modifications, and infrastructure projects.

The user should be able to explore Portland, select individual properties, modify the built environment, introduce hypothetical developments, and see how these changes affect traffic, pedestrians, parking, accessibility, land use, and the surrounding city.

The initial geographic scope is the Portland peninsula, Maine. Design the architecture so that the rest of Portland and eventually surrounding municipalities can be added later.

2. Visual Design and User Experience

Create a beautiful, polished, immersive 3D environment.

The visual experience is one of the highest priorities.

3D City Environment
Render the Portland peninsula as a fully navigable 3D environment.
Use geographically accurate streets, intersections, coastlines, blocks, parcels, and building footprints.
Represent individual buildings with realistic footprints, heights, facades, and approximate architectural characteristics wherever data is available.
Include Portland's waterfront, Old Port, downtown, West End, East End, Bayside, Munjoy Hill, and surrounding neighborhoods.
Include realistic terrain and elevation.
Use actual geographic coordinates rather than creating an approximate fictional city.
Visual Style

Aim for a premium, realistic miniature-city aesthetic.

Think:

A detailed miniature version of Portland.
Realistic buildings with appropriate shadows and lighting.
Tiny moving vehicles and pedestrians.
Seasonal and time-of-day lighting.
Smooth camera movement and cinematic transitions.
Subtle environmental animation.
Clean, modern interface design.

Allow users to:

Rotate the city.
Zoom from a peninsula-wide view to an individual building.
Tilt the camera.
Navigate freely.
Select individual buildings, parcels, streets, and intersections.
Switch between realistic 3D and simplified planning visualization modes.

Include day/night cycles and a time slider.

3. Live City Simulation

The city should feel alive.

Vehicles

Simulate vehicles traveling through Portland's actual street network.

Include:

Passenger cars.
Delivery vehicles.
Buses.
Emergency vehicles.
Bicycles.
Pedestrians.

Vehicles should follow actual roads and intersections.

Traffic behavior should respond dynamically to:

Traffic volume.
Road capacity.
Number of lanes.
Road direction.
Traffic signals.
Turning movements.
Road closures.
Construction.
Events.
Parking availability.
Pedestrian crossings.

Traffic should visibly change when the user modifies the transportation network.

For example, converting a street to a one-way street should alter vehicle routing, intersection demand, travel times, and congestion throughout the surrounding network.

Pedestrians

Represent pedestrians moving through sidewalks, intersections, public spaces, commercial districts, and destinations.

Pedestrian demand should respond to:

Residential density.
Employment density.
Restaurants and retail.
Public transportation.
Events.
Waterfront attractions.
Parking locations.
Walkability and connectivity.
Simulation Time

Allow users to advance simulated time.

Include:

Real-time mode.
15-minute increments.
Hourly increments.
Daily simulation.
Event-day simulation.
Rush-hour simulation.
Weekday versus weekend scenarios.

The simulation should support comparing conditions before and after a proposed change.

IMPORTANT: Visually animated traffic must not be mistaken for a validated traffic forecast. Clearly distinguish measured data, modeled estimates, and illustrative animation.

4. Real Portland Data Integration

Use real municipal and regional data wherever possible.

Do not invent geographic features or present fabricated statistics as actual Portland data.

Investigate and integrate available datasets from:

City of Portland, Maine.
Portland GIS and municipal open-data resources.
Portland Planning and Urban Development.
Portland zoning maps and zoning ordinances.
Portland tax assessor and parcel data.
Portland building footprint and building permit records.
Maine GeoLibrary.
MaineDOT.
Greater Portland Council of Governments (GPCOG).
Greater Portland METRO.
U.S. Census Bureau.
American Community Survey.
OpenStreetMap.
NOAA and relevant elevation datasets.
Available traffic counts and transportation studies.
Building and Parcel Database

Every identifiable property should ideally have:

Parcel identification.
Property boundaries.
Street address.
Existing building footprint.
Existing building height, if available.
Existing land use.
Assessed value.
Lot area.
Building area.
Zoning district.
Applicable development restrictions.
Existing parking information, if available.

Selecting a parcel should open a detailed information panel.

Display the source and date of the data, and indicate missing or estimated fields.

Street and Transportation Database

Capture:

Street geometry.
Street classification.
Directionality.
Lane count, where available.
Posted speed limits, where available.
Traffic signals.
Intersections.
Bicycle infrastructure.
Sidewalks.
Bus routes and stops.
Available traffic counts.
Parking restrictions and public parking facilities.

Use real data to establish baseline conditions.

5. Interactive Zoning and Development System

This is one of the most important components.

Users should be able to click any parcel on the peninsula and explore what could legally be built there.

Parcel Selection

When a parcel is selected, show a development dashboard containing:

Address.
Parcel boundaries.
Parcel size.
Current building.
Existing land use.
Zoning designation.
Maximum permitted height.
Applicable density limits.
Setbacks.
Lot coverage.
Parking requirements.
Permitted uses.
Conditional uses.
Relevant overlays.
Historic district considerations.
Other applicable development restrictions.

Use Portland's actual zoning ordinance and maps.

Development Feasibility Checker

Allow the user to propose a development and check it against applicable regulations.

Examples:

Apartment building.
Mixed-use development.
Office building.
Hotel.
Retail building.
Restaurant.
Parking garage.
Residential tower.
Institutional building.
Stadium or event venue.

For every proposal, produce:

Whether the proposed use appears permitted.
Whether it requires conditional approval.
Whether a zoning amendment or variance
```
