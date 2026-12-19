# Design notes

Why HikePal looks and behaves the way it does. Each decision below is followed by the principle behind it and what it costs.

The app has exactly two jobs, and every screen serves one of them:

1. **Find a trail that suits me.**
2. **Plan a hike and keep track.**

Nothing else was added. Accounts, payments, live location, navigation, recording, chat, reviews and notifications are all out, and the app says in plain words that its data is invented.

---

## 1. The shape of the app

### One clear next step on every screen

Welcome offers Get started. Preferences offers Show me trails. A trail page offers Plan this hike. My Trips offers Find a trail when it is empty. Each screen has exactly one orange button, and orange is used for nothing else.

* **Principle:** Nielsen — match between the system and the real world, and user control; one primary action per view.
* **Trade-off:** a few useful but secondary actions (Mark as visited, Copy link, Near me) are visually quieter and take a moment longer to find. That is the point, but it does mean the second-most-common action is never the fastest one.

### Four tabs, always in the same place

Explore, Map, My Trips and Profile sit in a white bar with a thin line above it. The active tab is green, its label is bold, and it carries `aria-current`. The bar is shown on all four tab screens and on a trail page, where the tab you came from stays marked.

* **Principle:** recognition over recall, and Jakob's law — people already know a bottom tab bar. Keeping the originating tab marked on a trail page preserves the sense of place.
* **Trade-off:** a fixed bar costs about 72 px of a short screen for ever. Every scrolling screen adds matching padding at the end so the last row is never hidden and there is never an empty band under the content.

### A phone frame on a computer, not a stretched page

On a wide screen with a mouse, the app is shown inside a phone frame in an iframe, at its real 390 px width, never scaled down. The outer page's address and title follow the app inside.

* **Principle:** honesty about the medium. This is a phone design; showing it at phone size is the only way to judge it. Letting the outer address bar follow keeps links and refresh working, which is Nielsen's user control.
* **Trade-off:** an iframe is an extra moving part — the two pages have to talk to each other, and a person who wants the app full screen on a desktop has to resize the window or use a phone. Scaling the frame down would have fitted smaller laptops but would have lied about the type size.

---

## 2. Colour

The palette is one page colour (`#F6F8F5`), white cards, a tinted panel (`#E8F0E3`), a near-black green ink (`#1A2B22`), a secondary grey-green, one green (`#2E7D32`), one orange (`#F4A03E`) and a small set of map greens.

### Orange means committing

Only three buttons in the whole app are orange: Get started, Plan this hike and the confirm button in Pick a day. Its label is always the dark ink, never white.

* **Principle:** consistency and standards — a colour that means one thing everywhere is readable at a glance. White on this orange is 1.9:1, which fails WCAG AA outright, so dark text is the only honest option.
* **Trade-off:** dark-on-orange is less punchy than the white-on-orange most apps use. The gain is that the button is legible for everyone, including in sunlight, which is where a hiking app is read.

### Never colour alone

A visited trip carries a tick and the word "Visited"; a planned trip a flag and the word "Planned". The map key repeats both. Weather is drawn as icons, not emoji.

* **Principle:** WCAG 1.4.1 — colour is never the only carrier of meaning. Emoji were dropped because they render differently on every platform and are read aloud oddly by screen readers.
* **Trade-off:** more ink per row, and the icons had to be drawn and contrast-checked rather than typed.

### Contrast is checked by a script, not by eye

`npm run contrast` walks 50 named colour pairs — every text colour on every background it can land on, every icon, every control outline, every button state, and text that sits over a photograph (composited through its scrim first). Text must reach 4.5:1 and icons and outlines 3:1. The script fails the build when a pair does not.

* **Principle:** WCAG AA, enforced rather than intended. A number in a script cannot drift the way a judgement can.
* **Trade-off:** it constrains the palette. Three real failures were found this way and all three were fixed by changing the design rather than the threshold: the white button's pressed label became the darker green, every map pin got a dark-green outline because orange on pale land was 1.74:1, and the lake was given an outline for the same reason.

---

## 3. Type, shape and words

### Nothing smaller than 14 px

The scale runs 56 / 32 / 28 / 18 / 16 / 14. Captions, map labels and the "Sample picture" chip all sit at 14 px, not the 10–12 px the design file used.

* **Principle:** legibility outdoors and for older eyes. Small grey captions are the most common accessibility failure in mobile design.
* **Trade-off:** chips and captions take more room, which forced the map labels to be re-placed so they no longer collide with the key or the pins.

### Sentence case, and no middle dots

Every label is sentence case — "Get started", not "GET STARTED". Facts are joined with commas, line breaks or the word "and", never a middle dot: "7.4 km, Moderate, 4.9".

* **Principle:** sentence case is faster to read than capitals and is what the platform itself uses. A middle dot has no spoken form, so a screen reader either says nothing or says "middle dot" between every fact.
* **Trade-off:** the design file's all-capitals labels were part of its look. Commas are plainer, and a long fact row wraps where a dotted one would not, so rows were kept short.

### Every word in one file

All the wording lives in `src/i18n/en.ts`. A script checked that no key is unused; three stale ones were deleted.

* **Principle:** one source of truth. A second language is a second file, not a hunt through components.
* **Trade-off:** interpolation ("Planned for {day}") has to go through small functions rather than being written where it is read, which is slightly more work for each new string.

---

## 4. Finding a trail

### Scoring is explained, never hidden

A trail is matched on four things and the card says which ones matched: "Matches your distance, pace and outdoors". Only four out of four earns "A perfect match for you".

* **Principle:** visibility of system status, and trust. A recommendation that cannot explain itself is a black box, and people stop believing it the first time it is wrong.
* **Trade-off:** the reason line is another line of text on every card, and it only works because the rules are simple enough to say in a sentence. A cleverer ranking would be harder to explain and so would have to be hidden.

### Preferences re-order, never filter

Changing your preferences changes the order of the list. It never removes a trail. If you ask for desert, the app says there is no desert trail here and shows the closest matches anyway.

* **Principle:** Nielsen — help people recognise, diagnose and recover. An empty list leaves someone stuck with no idea which preference caused it; a re-ordered list with a note tells them exactly what happened and still gives them something to do.
* **Trade-off:** someone with strong preferences still has to scroll past trails that do not suit them. The count ("7 trails") and the reason lines are what keep that honest.

### The search field is real, and the area is a choice

The design file opened a popup to search. Here the field is typed into directly, with live results, a clear button and a count. Choosing an area is a separate button next to it, and "Near me" is a toggle that sorts by distance rather than a filter.

* **Principle:** Fitts' law and directness — a field you can type into is one target instead of three. Keeping Near me as a toggle rather than the default is what lets preferences actually show their effect on the order.
* **Trade-off:** this is a real difference from the design file. Early on, "Near me" was pre-selected as the file shows it, which sorted everything by distance and made the matching invisible. The suggested order is now the default, and Near me is one tap away.

---

## 5. Planning and keeping track

### A day is chosen before a hike is planned

Plan this hike opens a day picker — fourteen days, with days you have already planned that trail for struck through and disabled, and a line saying why the confirm button is off.

* **Principle:** error prevention beats error messages. A disabled button with a stated reason is Nielsen's "help users recognise and recover" applied before the mistake.
* **Trade-off:** one extra step between wanting a hike and having one. Fourteen days is a deliberate limit: a full calendar would be more capable and much heavier on a phone.

### Everything destructive is undoable or confirmed

Planning, marking visited and removing all raise a message with an Undo that lasts eight seconds. Removing also asks first, and names the trail it is about to remove.

* **Principle:** user control and freedom. Undo is better than a confirmation for actions people take often; a confirmation is right for the one that cannot be undone.
* **Trade-off:** the message sits above the tab bar for eight seconds and briefly covers the last row of a list. It is placed with CSS that only raises it when a tab bar is actually on screen, so it never floats over the Welcome buttons.

### Totals are counted, never written down

"3 trails, 13.2 km" is summed from the trips marked visited. Dates are worked out from the real day: "Visited today", "Tomorrow, 21 Dec", "Sat, 26 Dec".

* **Principle:** one source of truth again, and visibility of status — the number moves the moment you mark a hike, which is the whole reward of the second task.
* **Trade-off:** local-calendar arithmetic has to be done carefully. An early version used UTC and showed a hike marked at nine in the evening as "Visited yesterday"; every date now goes through one local-day helper.

---

## 6. The map

One drawn SVG map is used everywhere: pale land, a darker rounded hill, fine contour lines, a white road, a lake, and the three place names. A trail page draws one route; the Map and My Trips screens drop pins. It is labelled "Illustrated map, not to scale."

* **Principle:** honesty first — a prototype that draws a real-looking map invites someone to navigate by it. Drawing it also means no tiles to load, no key, no attribution and no network at all.
* **Trade-off:** it cannot be zoomed or panned, and the routes are suggestive rather than accurate. The map is built on a 0–100 coordinate box with non-scaling strokes so that pins and labels, which are ordinary HTML on top, line up exactly with the drawing at any size.

---

## 7. Pictures

The app was built photograph-free: every picture was a landscape drawn in the app's greens and labelled "Sample picture", because no photograph of a real place may be taken from the web without being asked for. Once it was asked for, seven photographs from [Unsplash](https://unsplash.com), under a licence that allows free use, replaced the drawings. Every photographer is credited in [`src/photos/README.md`](src/photos/README.md).

* **Principle:** honesty about provenance. None of the seven is a photograph of the place the app names, and the app says on every trail page that its data is invented, so no one is told a picture is something it is not. A photo with a brand logo on it was rejected and replaced, because a logo in a hero reads as an endorsement.
* **Trade-off:** photographs are 1.4 MB that drawings were not, and they are the part of the app most likely to need replacing. So a photo stays optional: `Photo.tsx` picks up whatever is in `src/photos/`, and removing a file brings its drawing back, chip and all. Each drawing was composed so its subject sits in the middle band of the frame, because the first version was cropped into stripes by the 16:9 cards.
* **What real photographs changed:** a drawing's brightness was known, a photograph's is not. The scrim at the top of the Welcome screen was deepened from 0.55 to 0.7 so that the logo clears 4.5:1 over a photograph of a bright sky, and the contrast script now checks that pair too — against white, the worst case any photograph can be.

---

## 8. States and accessibility

Every screen that shows data has four states: loading, empty, error and success. Loading says what it is doing — "Finding trails near Marin County" — rather than spinning silently.

* Focus moves to the title of each new screen, and there is a skip link to the main content.
* Escape closes every popup and returns focus to the button that opened it, because the popups are the browser's own `<dialog>`.
* Messages are announced politely rather than interrupting.
* Focus rings are visible everywhere, and white over photographs.
* `prefers-reduced-motion` turns off every animation, including smooth scrolling.
* The app works from 375 px with no sideways scrolling, and every target is at least 44 × 44 px.

* **Principles:** Nielsen's visibility of system status and error recovery; Gestalt proximity and common region to group cards, facts and the map key; Fitts' law for target size and for putting the primary action within thumb reach; recognition over recall for the tabs, the saved trails and the reason lines.
* **Trade-off:** 44 px targets and 14 px minimum text mean fewer rows fit on a screen. On a trail page, the primary action is far enough down that it is kept in a small bar above the tabs, so it is reachable at 375 px without scrolling to the end.

---

## 9. Where this differs from the design file

All of these were deliberate, and all are applied.

| Design file | Here | Why |
| --- | --- | --- |
| Search opens a popup | A real, typable field with live results and a count | Fewer steps; a field is a better target than a button that opens a field |
| Map and Profile are pictures | Real screens | Four tabs that are not all real is a dead end |
| Some trails open a preview | Every trail opens the full page | Consistency |
| Plan this hike plans straight away | A day is chosen first | A hike without a day cannot be kept track of |
| Numbers and dates are drawn in | Counted from the data and from the real day | Nothing can go stale or contradict itself |
| Labels in capitals, headings in title case | Sentence case everywhere | Faster to read, matches the platform |
| Facts joined with middle dots | Commas, line breaks or "and" | A middle dot has no spoken form |
| Captions at 10–12 px | Nothing under 14 px | Legibility |
| Weather as emoji | Drawn icons | Emoji differ by platform and read oddly aloud |
| A pale flag on the orange pin | A dark flag, and a dark outline on every pin | 1.74:1 is not a contrast ratio |
| No way to remove or undo | Remove, change day and undo, with empty states | A list you cannot correct is not a list you will trust |

---

## 10. What the final review found

The seventh step of the build was to compare every screen with its picture and review it against the accessibility and state rules at 375 px. Severity is 0 (not a problem) to 4 (unusable). Everything listed was fixed.

| # | Problem | Heuristic | Severity |
| --- | --- | --- | --- |
| 1 | "Near me" was selected by default, so the list was sorted by distance and preferences appeared to do nothing | Visibility of system status | 4 |
| 2 | Drawn pictures did not appear at all on Welcome — a positioning class fought the caller's | Aesthetic and minimalist design (nothing rendered) | 4 |
| 3 | Marking a hike visited in the evening showed "Visited yesterday" — the date was worked out in UTC | Match between system and the real world | 3 |
| 4 | White button label failed contrast when pressed; map pins were 1.74:1 on pale land; the lake had no outline | Accessibility, WCAG 1.4.3 and 1.4.11 | 3 |
| 5 | The undo message floated over the Welcome buttons, where there is no tab bar to sit above | User control and freedom | 3 |
| 6 | "Mark as visited" wrapped inside the sticky bar and put two strong buttons side by side | Consistency and standards | 2 |
| 7 | Pictures were cropped into stripes by the 16:9 cards; routes looked flat because the map box is not square | Aesthetic and minimalist design | 2 |
| 8 | Button icons stacked above their labels because the CSS reset makes SVG a block | Consistency and standards | 2 |
| 9 | Two clear buttons in the search field — the browser's own and ours | Consistency and standards | 2 |
| 10 | Captions, the picture chip and map labels were 12 px | Accessibility | 2 |
| 11 | Map place names collided with the key and the pins | Gestalt proximity | 2 |
| 12 | Spaces before commas: "7.4 km , Moderate" | Aesthetic and minimalist design | 1 |
| 13 | Profile's empty saved list repeated the "Saved trails" heading | Recognition over recall | 1 |
| 14 | "View trail" wrapped on the map card | Aesthetic and minimalist design | 1 |
| 15 | An "Open it full screen" link in the phone frame fell below the fold and was never seen | Aesthetic and minimalist design | 1 |
| 16 | Three wording keys were no longer used by anything | Consistency and standards | 0 |

### What could not be tested

* **A real screen reader.** The roles, labels, live regions, focus order and `aria-current` were checked in the accessibility tree, and every popup was opened and closed with the keyboard alone, but no screen reader was run against the app on this machine.
* **`prefers-reduced-motion`.** The rule is in the stylesheet and turns off animation, transition and smooth scrolling, but the test browser could not be made to report the setting, so it was verified by reading the CSS rather than by watching it.
* **The photographs on other screens and devices.** All seven were looked at in the app at 375 px, in the cards, the heroes and the photo rows, but not on a real phone screen or in bright sunlight.

Everything else was tested in a real browser: both tasks end to end, the keyboard-only path through both, the production build with a deep link, damaged saved data, the error demo, and all four states of each data screen. The browser console is clean.
