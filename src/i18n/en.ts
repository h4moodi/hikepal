/**
 * Every word the app says, in one place. To add a language, copy this file,
 * translate the values, and register it in `src/i18n/index.ts`. The shape is
 * checked by TypeScript, so a missing key is a build error.
 *
 * House rules: sentence case, no all capitals, no middle dots as separators.
 */
export const en = {
  app: {
    name: 'HikePal',
    tagline: 'Find a trail that suits you',
    skipToContent: 'Skip to the main content',
    sampleData: 'Sample data for a prototype. Do not use it to plan a real hike.',
    samplePicture: 'Sample picture',
  },

  tabs: {
    explore: 'Explore',
    map: 'Map',
    trips: 'My Trips',
    profile: 'Profile',
  },

  levels: {
    Easy: 'Easy',
    Moderate: 'Moderate',
    Hard: 'Hard',
  },

  outdoors: {
    forest: 'Forest',
    mountain: 'Mountain',
    lake: 'Lake',
    coast: 'Coast',
    desert: 'Desert',
  },

  sky: {
    sunny: 'Sunny',
    'partly-cloudy': 'Partly cloudy',
    cloudy: 'Cloudy',
    any: 'Any',
  },

  welcome: {
    eyebrow: 'Less scrolling. More wandering.',
    headline: 'Find your next trail',
    blurb: 'Big views. Hidden paths. A little fresh air. Discover hikes that feel like you.',
    getStarted: 'Get started',
    logIn: 'Log in',
    photoAlt: 'Green ridges rolling into a hazy sky at the end of the day',
  },

  login: {
    title: 'Welcome back',
    body: 'This prototype uses a demo account. No password or personal information is needed.',
    account: 'HikePal demo hiker',
    continue: 'Continue with demo account',
    back: 'Back to welcome',
  },

  preferences: {
    eyebrow: 'Make it yours',
    back: 'Back',
    skip: 'Skip',
    cancel: 'Cancel',
    title: 'What kind of hiker are you?',
    blurb: 'A few little details. A better trail for you.',
    distanceHeading: 'How far will you go?',
    distanceValue: (km: number) => `Up to ${km} km`,
    distanceLabel: 'How far will you go, in kilometres',
    distanceMin: '1 km',
    distanceMax: '30 km',
    paceHeading: 'Your pace',
    outdoorsHeading: 'Your kind of outdoors',
    outdoorsHint: 'Pick a few',
    skyHeading: 'A little sun, or any sky?',
    submit: 'Show me trails',
    footnote: 'You can always change these later.',
    saved: 'Preferences saved',
  },

  explore: {
    title: 'A good day to get out.',
    blurb: 'Your next favorite place is closer than you think.',
    areaLabel: (area: string) => `Area: ${area}. Choose another area`,
    filter: 'Change your hiking preferences',
    searchPlaceholder: 'Search trails, parks, or places',
    searchLabel: 'Search trails, parks or places',
    clearSearch: 'Clear search',
    results: (n: number) => (n === 1 ? '1 trail found' : `${n} trails found`),
    nothingFound: (query: string) => `Nothing found for “${query}”.`,
    nothingFoundBody: 'Try a shorter word, or clear the search to see every trail.',
    nearMe: 'Near me',
    chooseArea: 'Choose area',
    nearMeHint: 'Sorted by how far away each trail is. HikePal never asks for your location.',
    topics: 'Topics for you',
    nearYou: 'Trails near you',
    count: (n: number) => (n === 1 ? '1 trail' : `${n} trails`),
    footer: 'Matched to your pace. Made for your outdoors.',
    noneOfKind: (kinds: string) => `No ${kinds} trails here yet. These are the closest matches.`,
    emptyArea: (area: string) => `No trails in ${area} yet.`,
    emptyAreaAction: 'Show every area',
  },

  match: {
    perfect: 'A perfect match for you',
    reason: (what: string) => `Matches your ${what}`,
    none: 'A different kind of day out',
    criteria: {
      distance: 'distance',
      pace: 'pace',
      outdoors: 'outdoors',
      weather: 'weather',
    },
  },

  trail: {
    back: 'Back',
    share: 'Share this trail',
    away: (km: number) => `${km} km away`,
    reviews: (n: number) => `(${n} reviews)`,
    stats: {
      distance: 'Distance',
      elevation: 'Elevation',
      duration: 'Duration',
      difficulty: 'Difficulty',
    },
    hours: (h: number) => `${h} hrs`,
    lookAhead: 'A little look ahead',
    skies: 'Good skies ahead',
    skiesCloudy: 'Today’s weather',
    today: (date: string) => `Today, ${date}`,
    now: 'Now',
    views: 'Views worth the walk',
    seeAll: (n: number) => `See all ${n}`,
    plan: 'Plan this hike',
    plannedFor: (when: string) => `Planned for ${when}`,
    markVisited: 'Mark as visited',
    saveTrail: (name: string) => `Save ${name}`,
    removeSaved: (name: string) => `Remove ${name} from saved`,
    photoOf: (name: string, n: number) => `${name}, picture ${n}`,
  },

  routeTag: {
    loop: (km: number) => `${km} km loop`,
    return: (km: number) => `${km} km return`,
    route: (km: number) => `${km} km route`,
  },
  routeName: {
    loop: 'Loop route',
    'short-loop': 'Loop route',
    'figure-eight': 'Loop route',
    'out-and-back': 'Out and back',
    'ridge-line': 'Ridge route',
    shore: 'Shore route',
    ascent: 'Climb and return',
  },

  area: {
    title: 'Choose an area',
    body: 'Browse trails in Marin County.',
    all: 'Marin County, CA',
    allHint: 'all trails',
    cancel: 'Cancel',
    chosen: 'Chosen',
  },

  photos: {
    title: 'Views worth the walk',
    subtitle: (name: string) => `${name}, photo preview`,
    back: 'Back to trail',
  },

  share: {
    title: (name: string) => `Share ${name}`,
    body: 'A little fresh air is better together.',
    email: 'Share by email',
    copy: 'Copy link',
    copied: 'Link copied',
    copyFailed: 'Could not copy the link. Select it and copy it by hand.',
    done: 'Done',
    emailSubject: (name: string) => `A trail for us: ${name}`,
    emailBody: (name: string, link: string) =>
      `I found ${name} on HikePal. Have a look: ${link}\n\nHikePal is a prototype, so the trail facts are sample data.`,
  },

  map: {
    title: 'Map of all trails',
    blurb: 'Every trail in Marin County, on one illustrated map.',
    all: 'All',
    planned: 'Planned',
    visited: 'Visited',
    recenter: 'Center the map again',
    view: 'View trail',
    viewTrail: (name: string) => `View ${name}`,
    pin: (name: string, km: number, status: string) => `${name}, ${km} km, ${status}`,
    notPlanned: 'not planned yet',
    emptyPlanned: 'No hikes planned yet.',
    emptyVisited: 'No trails visited yet.',
    caption: 'Illustrated map, not to scale.',
    labels: {
      tam: 'Mount Tamalpais',
      muir: 'Muir Woods',
      lake: 'Alpine Lake',
    },
  },

  pickDay: {
    title: 'When are you going?',
    body: (name: string) => `Pick a day for ${name}.`,
    confirm: (when: string) => `Plan for ${when}`,
    confirmEmpty: 'Plan this hike',
    chooseFirst: 'Choose a day to plan this hike.',
    taken: 'Already planned for this day',
    today: 'Today',
    cancel: 'Cancel',
  },

  removeTrip: {
    title: (name: string) => `Remove ${name}?`,
    body: 'This takes the trip out of My Trips. Nothing else changes.',
    confirm: 'Remove trip',
    cancel: 'Keep it',
  },

  trips: {
    title: 'My Trips',
    totals: (trails: number, km: number) =>
      `${trails === 1 ? '1 trail' : `${trails} trails`}, ${km} km`,
    filter: 'Change your hiking preferences',
    visited: 'Visited',
    planned: 'Planned',
    plannedHeading: 'Your next adventures',
    plannedCount: (n: number) => `${n} planned`,
    visitedHeading: 'Your trail memories',
    visitedCount: (n: number) => `${n} visited`,
    menu: (name: string) => `Options for ${name}`,
    markVisited: 'Mark as visited',
    changeDay: 'Change day',
    remove: 'Remove',
    emptyPlannedTitle: 'No hikes planned yet',
    emptyPlannedBody: 'Find a trail you like and plan it for a day.',
    emptyPlannedAction: 'Find a trail',
    emptyVisitedTitle: 'No trail memories yet',
    emptyVisitedBody: 'Mark a hike as visited and it will show here.',
    emptyVisitedAction: 'Find a trail',
    plannedToast: (name: string, when: string) => `${name} planned for ${when}`,
    visitedToast: (name: string) => `${name} marked as visited`,
    removedToast: (name: string) => `${name} removed`,
    undo: 'Undo',
    sheetLabel: 'Your trips',
  },

  profile: {
    title: 'Your HikePal',
    blurb: 'Make the outdoors feel like you.',
    demoName: 'Demo hiker',
    guestName: 'Guest hiker',
    totals: (trails: number, km: number) =>
      `${trails === 1 ? '1 trail' : `${trails} trails`}, ${km} km explored`,
    preferences: 'Hiking preferences',
    trips: 'My trips',
    savedHeading: 'Saved trails',
    savedCount: (n: number) => (n === 1 ? '1 saved' : `${n} saved`),
    noSavedTitle: 'Nothing saved yet',
    noSaved: 'Tap a heart on any trail and it will be kept here.',
    reset: 'Reset the prototype',
    resetTitle: 'Reset the prototype?',
    resetBody: 'This clears the preferences, saved trails and trips kept on this device.',
    resetConfirm: 'Reset everything',
    resetCancel: 'Keep my data',
    resetDone: 'The prototype was reset',
    logOut: 'Log out',
    logOutHint: 'Your trips stay on this device.',
  },

  states: {
    loading: 'Finding trails near Marin County',
    errorTitle: 'We could not load the trails',
    errorBody: 'Something went wrong on this device. Nothing you saved was lost.',
    tryAgain: 'Try again',
    trailMissingTitle: 'That trail is not here',
    trailMissingBody: 'The link may be old, or the trail may have a different name now.',
    backToExplore: 'Go to Explore',
  },

  notFound: {
    title: 'Page not found',
    body: 'There is no trail at this address. Explore has them all.',
  },

  frame: {
    label: 'HikePal, shown in a phone',
    note: 'HikePal is built for a phone. This is the app at its real size.',
  },
} as const

export type Dictionary = typeof en
