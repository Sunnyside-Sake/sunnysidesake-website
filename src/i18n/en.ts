/**
 * ALL user-facing UI strings live here. Never inline English in a component.
 *
 * This is the single discipline that keeps a future /ja/ tree cheap. See PLAN.md §4:
 * accents now, a scoped Japanese subset later (brand + process + batches, NOT the
 * journal). Adding Japanese should be `ja.ts` plus routing config — not a hunt through
 * every template for hardcoded strings.
 */

export const en = {
  locale: 'en',

  brand: {
    name: 'Sunnyside Sake',
    nameJa: 'サニーサイド',
    /**
     * Was "Small-batch experimental. Published in full." The paired-fragment
     * cadence read as machine-written, and the second half claimed something
     * the site cannot currently back: no batch has a readings.csv yet.
     * Restore the fuller line only once there is data behind it.
     *
     * No terminal period. It was only ever the separator between those two
     * fragments and has no job with one fragment left, it is the only
     * punctuated tagline on the site (all eight batch taglines run bare), and
     * at display size a lone full stop hangs in the whitespace as a speck.
     * A restored two-part line would need it back.
     */
    tagline: 'Small-batch experimental',
  },

  nav: {
    batches: 'Sake',
    makgeolli: 'Makgeolli',
    artists: 'Artists',
    journal: 'Journal',
    about: 'About',
  },

  home: {
    activeBatchLabel: 'Currently fermenting',
    latestReleaseLabel: 'Latest release',
    viewBatch: 'View brew data',
  },

  batches: {
    title: 'Batches',
    // Framing, not concealment — see PLAN.md §2.
    //
    // Dropped "published in full" from the middle. It read as a claim about
    // what is already on the page, and nothing backs it: no batch has a
    // readings.csv. The rest is intent, not inventory — what this page is for
    // — so it stays. Put the phrase back once a batch ships with its readings.
    intro: 'R&D batches. Every reading, every mistake.',
    empty: 'No batches published yet.',
    released: 'Released',
    active: 'Active',
    batchNumber: 'Batch',
  },

  batch: {
    thesisLabel: 'What we were trying',
    vitalsLabel: 'Vitals',
    sensoryLabel: 'Tasting',
    dataLabel: 'Fermentation data',
    notesLabel: 'Batch notes',
    labelArtBy: 'Label art by',

    thanksLabel: 'With thanks to',
    labelLabel: 'Labels',

    rice: 'Rice',
    polishRatio: 'Polishing ratio',
    koji: 'Koji',
    yeast: 'Yeast',
    water: 'Water',
    abv: 'ABV',
    smv: 'SMV',
    acidity: 'Acidity',
    brewStarted: 'Brew started',
    released: 'Released',
    servingTemp: 'Serving temp',
    pairing: 'Pairs with',

    // Moromi stages — the three-step addition. Left in Japanese deliberately;
    // this is the accent strategy, and the audience reads these natively.
    stages: {
      hatsuzoe: 'Hatsuzoe 初添',
      nakazoe: 'Nakazoe 仲添',
      tomezoe: 'Tomezoe 留添',
      odori: 'Odori 踊り',
    },

    day: 'Day',
    noReadings: 'No readings recorded for this batch.',
    stillFermenting: 'This batch is still fermenting. Data updates as readings come in.',
  },

  gallery: {
    title: 'In the wild',
    titleJa: '野生',
    intro: 'Bottles out of the brewery.',
    empty: 'Nothing here yet.',
    footnote: 'Spotted a bottle somewhere? hello@sunnysidesake.com',
    navLabel: 'Wild',
  },

  makgeolli: {
    title: 'Makgeolli',
    titleKo: '막걸리',
    intro: 'Korean rice wine. A detour, not a line — made to see what happened.',
    asideLabel: 'Off menu: makgeolli',
    asideBody:
      'Two one-off experiments in Korean rice wine, including a sakegolli that runs nuruk and koji together. Published here for the same reason everything else is.',
    empty: 'No makgeolli published yet.',
    batchNumber: 'Batch',
    revision: 'Revision',
    nuruk: 'Nuruk',
    extras: 'Extras',
  },

  artists: {
    title: 'Artists',
    intro: 'Every batch gets a label. Every label gets an artist.',
    empty: 'No collaborations published yet.',
    batchesBy: 'Batches with',
  },

  journal: {
    title: 'Journal',
    empty: 'Nothing posted yet.',
    readMore: 'Read',
  },

  about: {
    title: 'About',
  },

  notFound: {
    code: '404',
    title: 'Nothing here',
    body: 'This page does not exist.',
    /**
     * A QR code printed on a bottle outlives the page it points at, and a
     * bottle can reach someone long before — or long after — its batch is
     * published. That reader has a physical object in hand and no idea why
     * the link failed, so the page says so explicitly rather than leaving
     * them at a generic dead end.
     */
    scanned: 'Scanned a bottle and landed here? That batch may not be published yet.',
    contact: 'hello@sunnysidesake.com',
    toBatches: 'All batches',
    toGallery: 'In the wild',
  },

  newsletter: {
    heading: 'Get notified when a batch drops',
    placeholder: 'you@example.com',
    submit: 'Subscribe',
    /** Visually hidden — the placeholder is not an accessible name. */
    label: 'Email address',
    /**
     * A plain form POST hands the subscriber to Buttondown's confirmation
     * page, so say that before they click rather than letting the site
     * appear to break.
     */
    note: 'Opens a confirmation step. No sales, no forwarding — batch notes only.',
  },

  footer: {
    alsoMakgeolli: 'Also: makgeolli',
    gallery: 'In the wild',
    responsibly: 'Please drink responsibly.',
    rights: 'All rights reserved.',
  },

  meta: {
    /**
     * Fallback <meta name="description"> for any page that passes none — in
     * practice the home page and /batches, the two most-linked pages on the
     * site. Batch pages override it with their own tagline.
     *
     * Was "...Every batch published in full — fermentation data, tasting
     * notes, and label collaborations." All three of those clauses were
     * unbacked: no batch has a readings.csv (b/[id].astro renders "No readings
     * recorded for this batch."), `sensory` is empty on all seven, and
     * `labelArtBy` is empty on all seven, so no collaborator is credited
     * anywhere. This was the same overclaim that got the tagline's second half
     * cut — it had just survived here, where it was less visible.
     *
     * What replaced it is checked against the content: rice, koji, yeast and
     * both label images are present on 7/7 batches. Keep it that way — if a
     * clause here stops being true of every batch, cut the clause rather than
     * letting the description drift ahead of the data again.
     */
    defaultDescription:
      'Small-batch experimental sake from Sunnyside, Queens. Every R&D batch with its rice, koji, yeast, and label art.',
  },
} as const;

export type Strings = typeof en;
export const t = en;
