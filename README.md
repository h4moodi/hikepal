# HikePal

Tell HikePal what kind of hiker you are, and it finds a trail that suits you and keeps track of your hikes.

**Live at https://h4moodi.github.io/hikepal/**

A working prototype of a mobile web app for Marin County, California (Mount Tamalpais, Muir Woods and the coast). Everything in it is simulated: there are no real accounts, no passwords, no payments, no live location and no navigation. **The trail data is sample data for a prototype. Do not use it to plan a real hike.** The app says so on the trail page and in Profile.

---

## How to run it

You need Node 20 or newer.

```
npm install
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173).

| Script | What it does |
| --- | --- |
| `npm run dev` | Starts the development server. |
| `npm run build` | Type checks the whole project (`tsc -b`), then builds into `dist/`. |
| `npm run preview` | Serves the built `dist/` folder, for checking the real build. |
| `npm run contrast` | Checks every colour pair in the design system against WCAG AA and lists any that fail. It exits with an error if one does. |

`npm run build` and `npm run contrast` both pass. The contrast script checks 50 pairs; all 50 pass.

### On a computer

On a screen at least 900 px wide and 640 px tall with a mouse or trackpad, the app shows itself inside a phone frame in the middle of the page, with a simple status bar. The app inside is 390 px wide and is not scaled down, so what you see is the real size. The address bar and the tab title of the outer page follow the app inside, so you can copy a link to any screen or refresh and stay where you were.

Phones and touch tablets get the app directly, with no frame.

---

## The screens

| Path | Screen |
| --- | --- |
| `/` | Welcome |
| `/preferences` | What kind of hiker are you? |
| `/explore` | Explore: search, topics for you, trails near you |
| `/trail/:id` | Trail details |
| `/map` | Map of every trail |
| `/trips` | My Trips, with a Visited and a Planned side |
| `/profile` | Profile |
| anything else | A short "we could not find that page" screen |

Popups (log in, choose an area, photos, share, pick a day, remove a trip) are all one shared component built on the browser's own `<dialog>`, so Escape closes them and focus goes back to the button that opened them.

---

## The data

All seven trails live in [`src/data/trails.ts`](src/data/trails.ts). They are invented but consistent: each one has a name, a park, an area, a length, a climb, a walking time, a level, the kinds of outdoors it crosses, a rating with a number of reviews, today's weather, how far away it is, a description, four facts, a five-hour forecast and a simple drawn route for the map.

| id | Name | Park | km | Climb | Hours | Level | Outdoors | Rating |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `dipsea` | Dipsea Trail | Mount Tamalpais State Park | 7.4 | 420 m | 2.5 | Moderate | forest, mountain | 4.9 (248) |
| `cathedral-grove` | Cathedral Grove Loop | Muir Woods | 5.2 | 140 m | 1.5 | Easy | forest | 4.8 (126) |
| `alpine-lake` | Alpine Lake Loop | Marin Watershed | 8.1 | 260 m | 2.5 | Moderate | lake | 4.7 (126) |
| `fern-hollow` | Fern Hollow Path | Muir Woods | 3.4 | 80 m | 1 | Easy | forest | 4.6 (74) |
| `gull-point` | Gull Point Walk | Muir Beach | 4.6 | 110 m | 1.5 | Easy | coast | 4.5 (91) |
| `headland-ridge` | Headland Ridge Route | Marin Headlands | 14.2 | 690 m | 5 | Hard | coast, mountain | 4.7 (58) |
| `east-peak` | East Peak Climb | Mount Tamalpais State Park | 11.5 | 720 m | 4.5 | Hard | mountain | 4.6 (103) |

Nothing is hard-coded on a screen: every count, total and date is worked out from this table and from your own trips, and every date is worked out from the real day you open the app.

The data is reached through one small module, [`src/data/trailsApi.ts`](src/data/trailsApi.ts), which waits 600 ms before answering so that the loading states are real.

### How a trail is matched to you

Your preferences are a distance (1–30 km), a pace (Easy, Moderate or Hard), any number of kinds of outdoors (Forest, Mountain, Lake, Coast, Desert) and a weather choice (Sunny, Cloudy or Any). A trail scores one point for each of these:

* its length is within your distance,
* its level is your pace,
* it crosses at least one kind of outdoors you picked (picking none matches every trail),
* its weather fits (Cloudy accepts both cloudy and partly cloudy).

Trails are sorted by score, then by rating. Preferences change the order; they never hide a trail. Only a trail that scores four out of four is called "a perfect match for you" — the rest say what they matched, such as "Matches your pace and weather". If you pick a kind of outdoors nothing has, the list says so ("No desert trails here yet. These are the closest matches.") and still shows every trail.

The starting preferences are up to 12 km, Moderate, Forest and Mountain, Sunny. Skip uses the same ones. With those, the order is Dipsea Trail, Alpine Lake Loop, East Peak Climb, Cathedral Grove Loop, Fern Hollow Path, Gull Point Walk, Headland Ridge Route.

### Trips

A trip is a trail, a day and a status (planned or visited). You can plan the same trail for several days and visit it many times, but not plan it twice for the same day — the day picker strikes those days out. Your totals ("3 trails, 13.2 km") are counted from the trips you have marked visited.

### What is kept between visits

Your account, your preferences, your saved trails and your trips are kept in `localStorage` under keys starting `hikepal.v1.`. Refreshing any screen keeps all of it. Damaged or older saved data cannot break the app: everything read back is repaired first, so a half-written preference falls back to the starting one and a trip pointing at a trail that no longer exists is dropped rather than crashing the list.

---

## Demo switches

| Switch | What it does |
| --- | --- |
| **Get started** on the Welcome screen | Starts a new person: no trips, no saved trails, starting preferences. |
| **Log in** on the Welcome screen | Opens the demo popup, then signs you in as the demo hiker, who begins with one planned trip (Alpine Lake Loop on the coming Saturday) and three visited ones in the past two months. Totals start at "3 trails, 13.2 km". No password is asked for and none would be accepted. |
| `/explore?demo=error` | Makes the first load of the trail list fail, so you can see the error screen. **Try again** recovers. It only fails once per page load. |
| `/preferences?from=filter` | How the filter button on Explore and My Trips opens preferences: Skip becomes Cancel and sends you back where you were. |
| `/trips?show=visited` | Opens My Trips on the Visited side instead of Planned. |
| `/trips?trip=<id>` | Opens My Trips with one trip selected and its pin highlighted on the map. The app sends you here after you plan a hike. |
| **Reset the prototype** in Profile | Asks first, then clears everything kept on this device and returns to the Welcome screen. |
| **Log out** in Profile | Returns to the Welcome screen. |

---

## Hosting

The app is a static site: there is no server and nothing to configure.

**It is live at https://h4moodi.github.io/hikepal/.** Every push to `main` rebuilds it and puts it there, through [`.github/workflows/pages.yml`](.github/workflows/pages.yml). That workflow runs `npm run contrast` first, so a colour pair that fails WCAG AA stops the deployment.

To host it somewhere else:

```
npm run build
```

and upload `dist/`. Two things matter.

**The folder it is served from.** At the root of a domain, nothing to do. From a sub-folder, build with `BASE_PATH` set to it — the GitHub Pages workflow uses `BASE_PATH=/hikepal/` — and the asset links, the router and the phone frame all follow:

```
BASE_PATH=/hikepal/ npm run build
```

**Answering every path with the app.** The app uses real paths, not hashes, so `/trail/dipsea` has to open the app rather than a missing page. Netlify reads [`public/_redirects`](public/_redirects):

```
/*  /index.html  200
```

GitHub Pages has no such file, so the build also writes `dist/404.html` as a copy of `index.html`: Pages serves it for any path it does not recognise, and the app then shows the right screen. On another host, use its own rule — a rewrite to `/index.html` on Vercel or Cloudflare Pages, `try_files $uri /index.html` on nginx.

---

## Pictures

The seven photographs live in [`src/photos/`](src/photos/). They come from [Unsplash](https://unsplash.com) and are used under the [Unsplash License](https://unsplash.com/license), which allows free use without permission. Every photographer is credited in [src/photos/README.md](src/photos/README.md).

**None of them is a photograph of the place the app names.** They are landscapes that suit each kind of trail, on an app whose trail data is invented and which says so on every trail page.

A photo is optional. [`Photo.tsx`](src/components/Photo.tsx) picks up any file in that folder named `welcome.jpg`, `ridge.jpg`, `redwoods.jpg`, `redwoods-hiker.jpg`, `lake.jpg`, `coast.jpg` or `desert.jpg`; remove one and the app draws that picture instead, in its own greens, labelled "Sample picture". Replacing a photo is a matter of dropping a file over it, with no code change.

The map is always a drawing, on purpose, and is labelled "Illustrated map, not to scale."

---

## Wording

Every word the app says lives in [`src/i18n/en.ts`](src/i18n/en.ts). The app is English only, but adding another language is a matter of writing a second file beside it and adding it to the registry in [`src/i18n/index.ts`](src/i18n/index.ts). Nothing in the wording file is unused.

---

See [DESIGN.md](DESIGN.md) for why the app looks and behaves the way it does.
