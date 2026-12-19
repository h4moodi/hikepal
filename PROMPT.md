# Prompt: build HikePal

**Before you send it**

1. Make a new empty folder for the app and copy the `screens` folder (next to this file) into it. Those are pictures of every Figma screen, so Claude can see the design even if it cannot open the Figma file.
2. Export the photos from Figma as JPG and put them in a folder called `photos`, using the names in section 5. If you skip this, the app is built with plain placeholder pictures.
3. Check section 1, then paste everything below the line into a new Claude Code session opened in that folder.

---

Build a complete, working mobile web app called HikePal from the specification below. Read the whole specification and look at every picture in `screens/` first. Then give me a short plan, and build it in the order in section 13. Test both tasks in a real browser before you say it is done.

**The design:** https://www.figma.com/design/b4ogOa26dA6j0483zDeTOg/hikepal-project--main-?node-id=1-492

Use the Figma tools if they can open that file. If they cannot, open the link in a browser, or work from `screens/` and say so. Follow the Figma for layout, wording, colour and mood. Where this specification differs from the Figma, follow the specification: section 11 lists every difference and the reason.

## 1. Choices I can change

- **App name:** HikePal
- **Area:** Marin County, California (Mount Tamalpais, Muir Woods)
- **Languages:** English only, with all wording in one file so that more can be added
- **Theme:** light only, as in the Figma
- **Map style:** drawn, as in the Figma (the other choice is a real OpenStreetMap map)
- **Other changes:** none

If I changed any of these, apply the change everywhere: wording, trails, map and photos. If a change makes part of the specification impossible or odd, ask me once, before you start.

## 2. The product

**One sentence:** tell HikePal what kind of hiker you are, and it finds a trail that suits you and keeps track of your hikes.

**User:** a casual hiker choosing a day walk on their phone. Their problems are too many trails to compare, not knowing whether a trail is too hard, and losing track of what they planned and what they have already walked.

**The two tasks, and the whole scope:**
1. Find a trail that suits me: set my preferences, browse or search, and check the details.
2. Plan a hike and keep track: plan it for a day, see it in My Trips, and mark it as visited.

**Leave out:** real accounts, passwords, payments, live location, turn-by-turn navigation, recording a walk, chat, writing reviews and notifications. Ask me before adding anything outside the two tasks.

**Everything is simulated.** Trail facts, ratings and weather are sample data. Say so in plain words on the trail page and in Profile: "Sample data for a prototype. Do not use it to plan a real hike."

## 3. Technology

- Vite, React, TypeScript, Tailwind CSS v4, React Router. A static site with no server.
- Phosphor icons in the light or regular weight, to match the thin outlined icons in the Figma.
- Inter, self-hosted through `@fontsource`, weights 400, 600 and 700.
- `localStorage` for the preferences, saved trails and trips. Damaged or older saved data must not break the app.
- Scripts: `dev`, `build` (type check, then build), `preview`, and `contrast` (checks every colour pair against WCAG AA and lists any that fail).
- Hosting on Netlify or similar: every path must return `index.html`, so a link to a trail opens directly.

## 4. Screens and routes

| Task | Route | Screen | Picture |
|---|---|---|---|
| 1 | `/` | Welcome | 01 |
| 1 | `/preferences` | Hiking preferences | 03 |
| 1 | `/explore` | Explore trails | 04, 05, 06 |
| 1 | `/trail/:id` | Trail details | 09, 10, 11 |
| 1 | `/map` | Map of all trails | 16 |
| 2 | `/trips` | My Trips, Planned and Visited | 17, 18 |
| | `/profile` | Your HikePal | 19 |
| | `*` | Page not found, with a way back | |

Popups, built as one shared dialog component: Log in (02), Choose an area (08), Photos (12), Share (13), and the two new ones, Pick a day and Remove trip.

**Flow:**
- Get Started opens Preferences. Show me trails and Skip both open Explore.
- Log in opens the demo account popup. "Continue with demo account" opens Explore.
- Tapping any trail, anywhere, opens its details.
- Plan this hike asks for a day, then opens My Trips on Planned. Mark as visited opens My Trips on Visited.
- The filter button on Explore and My Trips opens Preferences.
- A person who has already started goes straight to Explore next time. Log out returns them to Welcome.

**Navigation:** four tabs, Explore, Map, My Trips and Profile, in a white bar at the bottom with a thin line above it. The active tab is green with a bold label and `aria-current`. Show it on Explore, Map, My Trips, Profile and Trail details. On a trail page, keep the tab the person came from marked. Back returns to the screen they came from.

## 5. Data

### Trails

Put trail data behind one module, with a 600 ms delay so the loading state is real. The first three trails come from the Figma. All of Dipsea's values are in the Figma. For Cathedral Grove and Alpine Lake, the climb, hours and distance away are made up. The other four trails are invented, so that search, areas and preferences have something to work on.

| id | Name | Park or place | Area | km | Climb | Hours | Level | Outdoors | Rating (reviews) | Weather | Away |
|---|---|---|---|---|---|---|---|---|---|---|---|
| dipsea | Dipsea Trail | Mount Tamalpais State Park | Mount Tamalpais | 7.4 | 420 m | 2.5 | Moderate | forest, mountain | 4.9 (248) | sunny, 19° | 12 km |
| cathedral-grove | Cathedral Grove Loop | Muir Woods | Muir Woods | 5.2 | 140 m | 1.5 | Easy | forest | 4.8 (126) | partly cloudy, 17° | 14 km |
| alpine-lake | Alpine Lake Loop | Marin Watershed | Marin Watershed | 8.1 | 260 m | 2.5 | Moderate | lake | 4.7 (126) | sunny, 20° | 18 km |
| fern-hollow | Fern Hollow Path | Muir Woods | Muir Woods | 3.4 | 80 m | 1 | Easy | forest | 4.6 (74) | cloudy, 16° | 15 km |
| gull-point | Gull Point Walk | Muir Beach | Muir Beach | 4.6 | 110 m | 1.5 | Easy | coast | 4.5 (91) | sunny, 17° | 17 km |
| headland-ridge | Headland Ridge Route | Marin Headlands | Marin Headlands | 14.2 | 690 m | 5 | Hard | coast, mountain | 4.7 (58) | partly cloudy, 16° | 9 km |
| east-peak | East Peak Climb | Mount Tamalpais State Park | Mount Tamalpais | 11.5 | 720 m | 4.5 | Hard | mountain | 4.6 (103) | sunny, 21° | 13 km |

Each trail also has a short heading and description, three facts (shape, outdoors, dogs allowed or not), an hourly forecast of five hours and a list of photos. For Dipsea, use the Figma text:

> **From redwoods to ridgelines.** Wander beneath towering redwoods, then climb into wide-open coastal views. This Dipsea loop brings a little of everything: shaded paths, rolling hills, and a Pacific breeze.

Its facts are Loop trail, Forest and mountain, No dogs. Its forecast is Now 19° sunny, 11 AM 20° sunny, 12 PM 21° partly cloudy, 1 PM 21° sunny, 2 PM 20° sunny. Write the other trails in the same warm, short voice.

### Photos

Look for these in `photos/`. Reuse them across trails of the same kind. If one is missing, draw a simple landscape in the app's greens and label it "Sample picture". Never take photos of a real place from the web without asking me.

| File | Shows | Used for |
|---|---|---|
| `welcome.jpg` | green ridges under a hazy sky | Welcome, Dipsea header |
| `ridge.jpg` | golden ridge at sunset | Mountain, Dipsea card, East Peak |
| `redwoods.jpg` | path through redwoods | Forest, Cathedral Grove, Fern Hollow |
| `redwoods-hiker.jpg` | hiker among tall redwoods | Dipsea photos |
| `lake.jpg` | still lake with forest | Lake, Alpine Lake |
| `coast.jpg` | cliffs above the ocean | Coast, Gull Point, Headland Ridge |
| `desert.jpg` | Joshua trees and rocks | Desert |

### Preferences and matching

- Distance from 1 to 30 km in steps of 1, pace (Easy, Moderate, Hard), outdoors (any number of Forest, Mountain, Lake, Coast, Desert) and weather (Sunny, Cloudy, Any).
- Starting values, as in the Figma: up to 12 km, Moderate, Forest and Mountain, Sunny. Skip uses these too.
- A trail scores one point for each of these: its length is within the distance, its level is the chosen pace, it shares at least one kind of outdoors, and its weather fits. Cloudy accepts cloudy and partly cloudy. No outdoors picked counts as a match for every trail.
- Sort by score, then by rating. With the starting values the order must be Dipsea (4 points), Alpine Lake (3), East Peak (3), Cathedral Grove (2), Fern Hollow (2), Gull Point (2), Headland Ridge (1).
- Only 4 out of 4 shows "A perfect match for you". Otherwise say why it is suggested, for example "Matches your pace and weather".
- Preferences change the order, they never hide trails. If a chosen kind of outdoors has no trail, say so above the list: "No desert trails here yet. These are the closest matches."

### Trips

- A trip has a trail, a date and a status, planned or visited. A trail can be planned and visited more than once, but not planned twice for the same day.
- **Get Started** begins with no trips, so My Trips shows its empty states.
- **The demo account** begins with one planned trip, Alpine Lake Loop on the next Saturday (never today), and three visited trips in the past two months: Cathedral Grove Loop, Fern Hollow Path and Gull Point Walk.
- Count the totals from the trips. The demo account therefore starts at "3 trails, 13.2 km".
- A trip that was visited today reads "Visited today, 7.4 km". A planned one reads "Tomorrow, 25 Oct" or "Sat, 31 Oct". Work dates out from the real day, never from the dates in the Figma.

## 6. Design system

### Colours

The greens and orange were read from pictures of the Figma, so they may be a shade off. If you can open the file, use its exact values, and keep the contrast passing. Switch off Tailwind's own colours so only these exist.

| Role | Colour |
|---|---|
| Page | `#F6F8F5` |
| Card, text field, tab bar | `#FFFFFF` |
| Tinted panel (weather) | `#E8F0E3` |
| Text | `#1A2B22` |
| Secondary text | `#59655D` |
| Green: chosen options, main buttons, links, route line | `#2E7D32`, white label |
| Green text on a tinted panel or the map | `#256428` |
| Orange: the commit action, planned pins | `#F4A03E`, label `#1A2B22` |
| Star and weather icons | `#B45F06` |
| Error | `#B3261E` |
| Outline of a control | `#7F8C84` |
| Decorative line | `#E1E6DD` |
| Map: land, hill, contour lines, lake, road | `#E3ECDC`, `#D3DFC8`, `#C3D0B8`, `#BCDADA`, `#FFFFFF` |

Button states: green goes to `#2A712D` on hover and `#276929` when pressed. Orange goes to `#DE9238` and `#CD8633`. White goes to `#F2F2F2` and `#DCDCDC`. Fade between them in about 150 ms.

Rules:
- Orange means committing to something. Only Get Started, Plan this hike and the confirm button in Pick a day use it. There is at most one orange button on a screen.
- Never put white text or white icons on orange. The contrast is too low.
- Never use colour alone. Visited has a tick and the word, planned has a flag and the word, and every chosen option has a tick or a filled shape as well as colour.

### Type, shape and spacing

- Welcome headline about 56 px, page title 32, popup title 28, section heading 18, body and buttons 16, labels and captions 14. Nothing is smaller than 14 px. Titles are bold with slightly tight letter spacing.
- Body line height is 1.5. Titles use about 1.15.
- Sentence case everywhere, with no all-capitals text. Never use a middle dot as a separator: use a comma, a line break or "and".
- Side margin 24 px. Buttons are 52 px tall with 14 px corners. Cards have 20 px corners and a soft shadow, popups 28 px. Every target is at least 44 by 44 px.

### Voice

Short, warm and calm, as in the Figma: "A good day to get out.", "A little fresh air is better together.", "Views worth the walk". Keep instructions and errors plain.

### Components

Build these once and reuse them: Button (orange, green, white, glass on photos; default, hover, pressed, disabled, busy), ChoiceGroup, PhotoChoice, DistanceSlider, TrailCard, FeaturedCard, SaveButton, StatRow, WeatherRow, TrailMap, MapPin, Popup on the native `<dialog>`, TabBar, EmptyState, ErrorState, Skeleton and Toast.

**Logo:** a thin outlined mountain with two peaks next to "HikePal" in bold. White on photos, green on light. The browser icon is the mountain on a green rounded square.

**TrailMap** is one drawn SVG used everywhere: pale land, a darker rounded hill, fine contour lines, a white road, a lake, and the labels Mount Tamalpais, Muir Woods and Alpine Lake. It can show one route, or many pins. Draw a different simple route for each trail. Label it "Illustrated map, not to scale."

## 7. Task 1 screens

### Welcome
A full-screen photo with a dark green fade at the bottom. The logo is at the top left. At the bottom: a short orange line and "Less scrolling. More wandering.", the headline "Find your next trail", then "Big views. Hidden paths. A little fresh air. Discover hikes that feel like you." Get Started is orange. Log in is a see-through button with a light outline.

**Log in popup:** "Welcome back", "This prototype uses a demo account. No password or personal information is needed.", "HikePal demo hiker", then "Continue with demo account" and "Back to welcome".

### Preferences
- Back, the small label "Make it yours", and Skip. Title "What kind of hiker are you?" and "A few little details. A better trail for you."
- "How far will you go?" with the live value "Up to 12 km" and a slider marked 1 km and 30 km. It must work by touch, mouse and arrow keys.
- "Your pace": three buttons, pick one.
- "Your kind of outdoors", "Pick a few": five photo tiles. A chosen tile has a green outline, a green tick and a bold green label.
- "A little sun, or any sky?": Sunny, Cloudy, Any, with icons from the icon set.
- "Show me trails", and under it "You can always change these later."
- When opened from the filter button, Skip becomes Cancel and leaves everything as it was.

### Explore
1. The area, "Marin County, CA", with a pin and an arrow, opens Choose an area. The round filter button is at the right.
2. "A good day to get out." and "Your next favorite place is closer than you think."
3. A real search field, "Search trails, parks, or places". Results update as you type, matching the name, park and area, with a clear button and a count. Nothing found says what was searched and offers "Clear search".
4. Near me and Choose area, pick one. Near me sorts by the sample distance and never asks for the real location. Choose area opens the popup.
5. "Topics for you": a sideways row of large photo cards with the three best matches, each with its reason, name, length, level and rating. The next card shows at the edge. This row hides while searching.
6. "Trails near you" with a count, worked out from the list. Each card has the photo, the level as a small white tag, a heart, the name, place and length, the rating with the number of reviews, and the weather as an icon, a word for screen readers and a temperature.
7. At the end, a leaf icon and "Matched to your pace. Made for your outdoors."

The heart saves a trail. Saved is a filled green circle with a filled white heart, and its accessible name changes from "Save Dipsea Trail" to "Remove Dipsea Trail from saved". Saved trails are listed in Profile.

**Choose an area popup:** "Choose an area", "Browse trails in Marin County.", then Marin County, CA (all trails), Mount Tamalpais, Muir Woods, and Cancel. The current choice has a tick.

### Trail details
- A large photo with round white buttons over it: Back at the left, Share and Save at the right. The match label sits at the bottom left of the photo.
- The park name in green, the trail name, then rating, reviews and "12 km away".
- A white row of four facts, each with an icon: distance, elevation, duration, difficulty.
- "A little look ahead": the map with the route, a tag such as "7.4 km loop", and "Loop route".
- "Good skies ahead" with today's date: five hours of weather on the tinted panel. If the forecast is mostly cloudy, the heading becomes "Today's weather".
- The trail's own heading, description and facts.
- "Views worth the walk": three photos and "See all" with the true number of photos, opening the Photos popup.
- "Plan this hike" in orange, then "Mark as visited" in white.
- If the trail is already planned, the orange button becomes "Planned for Sat, 31 Oct", which opens My Trips.
- The sample data line from section 2.

**Share popup:** "Share Dipsea Trail", "A little fresh air is better together.", the park, length, level and rating, then "Share by email" (opens the person's own email app with the link filled in), "Copy link" and Done.

### Map
A full-screen TrailMap with a pin for every trail, a filter for All, Planned and Visited, and a card for the chosen trail at the bottom with "View trail". Pins are buttons with names such as "Dipsea Trail, 7.4 km, planned". A round button centres the map again.

## 8. Task 2 screens

### Pick a day (new)
Opened by Plan this hike. "When are you going?", a row of the next 14 days with today marked, and the orange button "Plan for Sun, 25 Oct". It is off until a day is chosen, with a line saying why. A day that already has this trail planned cannot be picked and says so.

### My Trips
- The map fills the top, with the title "My Trips", the totals, the filter button, a Visited and Planned switch, and a small key: Visited with a tick, Planned with a flag.
- Pins: visited is a green circle with a white tick, planned is an orange circle with a dark flag. The chosen trip shows a small label with its name, date and length. A round button centres the map again.
- A white sheet with a handle rises over the map.
- **Planned:** "Your next adventures", "2 planned", soonest first.
- **Visited:** "Your trail memories", newest first.
- Each row has a photo, name, date and length. Tapping it opens the trail. A small menu offers, for a planned trip, Mark as visited, Change day and Remove, and for a visited trip, Remove.
- **After planning or visiting:** open the right side of the switch, choose the new trip on the map, and show a message such as "Dipsea Trail planned for tomorrow" with Undo for 8 seconds.
- Marking a planned trail as visited moves its trip rather than adding a second one. If a trail has more than one planned trip, move the soonest.
- Remove asks first and names the trail.
- **Empty Planned:** "No hikes planned yet" and "Find a trail". **Empty Visited:** "No trail memories yet. Mark a hike as visited and it will show here."

### Profile
"Your HikePal", "Make the outdoors feel like you.", the name ("Demo hiker" or "Guest hiker"), the totals, Hiking preferences, My trips, the saved trails, the sample data line, "Reset the prototype" (asks first, then clears everything saved on this device) and Log out, which keeps the trips on the device.

## 9. Shown in a phone on computers

On a screen at least 900 px wide and 640 px tall with a mouse or trackpad, show the app inside a phone frame in the middle of the page. Use an iframe 390 px wide and up to 844 px tall, with a simple status bar (9:41, signal, wifi, battery). Do not scale it down. The address bar and tab title of the outer page follow the app inside, so a refresh or a copied link opens the same screen. Phones and touch tablets get the app directly, without the drawn status bar.

## 10. States and accessibility

- Every screen with data has loading, empty, error and success states. Loading says what it is doing ("Finding trails near Marin County"). Empty says why and offers an action. Errors say what happened and offer Try again.
- `/explore?demo=error` shows the loading error once, for demonstrations. Try again then recovers.
- WCAG AA contrast: 4.5:1 for text and 3:1 for icons and the outlines of controls. Check the text over photos as well.
- A visible focus ring everywhere, a skip link, and full keyboard use. Escape closes every popup and returns focus to the button that opened it.
- Moving to a new screen puts focus on its title. Messages are announced politely.
- `prefers-reduced-motion` turns off animation, including smooth scrolling.
- Works from 375 px wide upwards with no sideways page scrolling.

Design principles to follow, and to name when you explain a decision: Nielsen's ten heuristics, Gestalt grouping, Fitts' law, recognition over recall, and one clear next step on each screen.

## 11. Where this differs from the Figma, and why

| In the Figma | Build this instead | Reason |
|---|---|---|
| Search opens a popup with three fixed trails | A search field you can type in | The field looks like it accepts typing |
| The Map tab opens a popup, with Explore still marked | A real Map screen | A tab should show where you are |
| Profile is a popup with a Done button | A Profile screen | Same reason |
| Cathedral Grove and Alpine Lake open small popups, Dipsea opens a full page | Every trail opens the full page | The same action should always do the same thing |
| Plan this hike saves straight away, with no day asked | Pick a day first | My Trips shows a date, so the person should choose it |
| "24 trails", "See all 38", "12 trails, 86 km" | Numbers counted from the data | The lists do not match those numbers |
| Fixed dates in October | Dates worked out from today | They go out of date |
| Some small labels look under 14 px | 14 px or more | Easier to read outdoors |
| Small labels in all capitals, some headings in title case | Sentence case everywhere | Easier to read, and consistent |
| Dots between facts | Commas or line breaks | House rule |
| Weather emoji on the preference buttons | Icons from the icon set | Emoji look different on each phone |
| White flag on the orange pin | Dark flag | White on orange has too little contrast |
| Nothing for removing a trip, undoing, or an empty list | Added | People make mistakes, and new users have no trips |
| "7.4 km loop" for Dipsea | Keep it, marked as sample data | The real Dipsea Trail is about 7.4 miles one way, so this must not look like real advice |

## 12. Known traps

These went wrong or were left unfinished in an earlier app of mine. Get them right this time:

- A screen with a fixed bar at the bottom must not hide its last item or leave an empty band under the bar.
- The main next step should be visible on a 375 px phone without hunting for it. If "Plan this hike" is far down the trail page, keep it in a bar above the tabs.
- No unused wording in the wording file.
- Test reduced motion and a screen reader for real if you can. List what you could not test.

## 13. Build order

1. Project setup, colours, font, base components and the page shell with tabs.
2. Data: trails, matching, preferences and trips.
3. Task 1: Welcome, Preferences, Explore, Trail details.
4. Task 2: Pick a day, My Trips, Profile.
5. The Map screen, search, sharing and saved trails.
6. The phone frame on computers.
7. Compare every screen with its picture in `screens/`, and review it against section 10 at 375 px. List each problem, its heuristic and its severity from 0 to 4, then fix them.

Also write a `README.md` (how to run it, the data, demo switches, hosting) and a `DESIGN.md` (each design decision, the principle behind it and the trade-off).

## 14. Done means

- [ ] `npm run build` and `npm run contrast` pass.
- [ ] Task 1 works in the browser: Get Started, set preferences, Explore, open a trail. Changing the preferences changes the order.
- [ ] Task 2 works in the browser: plan Dipsea for a day, see it in Planned and on the map, mark it as visited, and see the totals go up.
- [ ] Undo, change day and remove all work.
- [ ] Get Started shows empty trips, and the demo account shows the sample trips.
- [ ] Refreshing on any screen keeps the preferences, saved trails and trips.
- [ ] Both tasks can be done with the keyboard only.
- [ ] There are no errors in the browser console.
- [ ] You have told me what you could not test, and which photos are placeholders.

Do not commit, push or publish anything unless I ask.
