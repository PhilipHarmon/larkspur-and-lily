// ============================================================
// All copy comes from the verified content pack
// (build-sheets/jess-knitting-content-2026-12-01.md, researched
// & link-checked 2026-12-01). Do not add shops, events, or URLs
// that aren't in the pack — Philip's broken-link rule.
// Excluded on purpose: Oak City Fibers and DownTown Knits (Apex)
// are permanently closed.
// ============================================================

// ---------- 1. Local yarn & knitting shops (8) ----------

export const shops = [
  {
    name: 'Great Yarns',
    area: 'Raleigh',
    blurb:
      "Raleigh's grand dame of yarn shops — supplying local knitters for more than 30 years from Ridgewood Shopping Center. Deep shelves of beautiful yarn (Sandnes Garn, The Fibre Co., Blue Sky Fibers), staff who will happily hunt Ravelry with you for the perfect pattern, classes, and social stitching nights.",
    address: '1208 Ridge Rd, Raleigh, NC 27607',
    phone: '(919) 832-3599',
    links: [{ label: 'greatyarns.net', url: 'http://greatyarns.net/' }],
  },
  {
    name: 'Parcero Studio',
    area: 'Downtown Raleigh',
    blurb:
      "A cheerful little yarn & gift shop right on Wilmington Street, built around yarns that don't itch — bamboo, eucalyptus, cotton, chenille, and t-shirt yarn — plus chunky knit blankets, handmade gifts by local artists, and knitting & crochet workshops.",
    address: '120 S Wilmington St, Ste 120, Raleigh, NC 27601',
    phone: '(919) 501-0453',
    links: [{ label: 'parcerostudio.com', url: 'http://parcerostudio.com/' }],
  },
  {
    name: 'Craft Habit',
    area: 'Raleigh · Gateway Plaza',
    blurb:
      'A craft-supply wonderland practically in the neighborhood, with a whole yarn department, knitting and crochet classes, and a monthly Fiber Craft Meetup — bring whatever\'s on your needles and stitch in good company.',
    address: '2423 Crabtree Blvd, Raleigh, NC 27604',
    phone: '(984) 200-4530',
    links: [{ label: 'crafthabitraleigh.com', url: 'http://www.crafthabitraleigh.com/' }],
  },
  {
    name: "Warm 'n Fuzzy",
    area: 'Cary',
    blurb:
      "Downtown Cary's hand-dyed yarn haven, specializing in indie-dyed and small-batch skeins you won't find anywhere else nearby. Three stitch groups a week, and a class calendar that goes well beyond basics — brioche, stranded colorwork, spinning, and more.",
    address: '200 S Academy St, Ste 140, Cary, NC 27511',
    phone: '(919) 380-0008',
    links: [{ label: 'warmnfuzzy.com', url: 'http://www.warmnfuzzy.com/' }],
  },
  {
    name: 'Hillsborough Yarn Shop',
    area: 'Hillsborough',
    blurb:
      'Worth every minute of the drive: a beloved shop on historic Churton Street (open since 2006) devoted to natural-fiber yarns, with one of the best class calendars in the Triangle — including multi-session colorwork and sweater classes for knitters who already know their way around a chart.',
    address: '114 S Churton St, Hillsborough, NC 27278',
    links: [{ label: 'hillsboroughyarn.com', url: 'https://hillsboroughyarn.com/classes/' }],
  },
  {
    name: 'The Knotty Sheep',
    area: 'Wake Forest',
    blurb:
      'Everything knit + crochet inside a 100-year-old house in downtown Wake Forest. Walls of squishable color, friendly classes, trunk shows, and Stitch n\' Bitch evenings — the kind of shop that turns "someday" projects into finished ones.',
    address: '214 E Jones Ave, Wake Forest, NC 27587',
    phone: '(919) 435-4561',
    links: [{ label: 'theknottysheepnc.com', url: 'https://www.theknottysheepnc.com/' }],
  },
  {
    name: "Freeman's Creative",
    area: 'Durham',
    blurb:
      "A women-owned craft haven in Durham's Lakewood/Reuse Arts District — yarn, fabric, and handcraft supplies, a pattern-book shelf worth browsing (hello, Laine magazine), classes for every level, and a weekly craft club.",
    address: '2020 Chapel Hill Rd, Ste 25, Durham, NC 27707',
    phone: '(919) 402-9777',
    links: [{ label: 'freemanscreative.com', url: 'http://www.freemanscreative.com/' }],
  },
  {
    name: 'Cozy',
    area: 'Durham · Ninth Street',
    blurb:
      'A Ninth Street institution: part women\'s boutique, part specialty yarn shop, all heart. Quality yarns and needles alongside the clothes and shoes, with an open knitting circle ("Knit Night") on the first Tuesday and first Thursday of the month.',
    address: '770 9th St, Durham, NC 27705',
    phone: '(919) 286-3400',
    note: 'Call ahead to confirm the current knit-night schedule.',
    links: [
      {
        label: 'Cozy on Discover Ninth Street',
        url: 'https://www.discover9thstreet.com/merchant-of-the-month/2017/5/1/deb-nickell-and-emily-wexler-of-cozy',
      },
    ],
  },
];

// ---------- 2. Clubs, guilds & knit nights (6) ----------

export const clubs = [
  {
    name: "Ol' North State Knitting Guild",
    subtitle: 'Triangle Fiber Guild',
    blurb:
      "Raleigh's dedicated knitting guild — education, service, and the sheer enjoyment of knitting. Monthly meetings feature programs from fiber professionals and seasoned knitters, plus show-and-tell.",
    schedule: '2nd Monday of each month · 6:30 PM casual show & tell, 7:00 PM program',
    place: 'NC State Crafts Center, 210 Jensen Dr, Raleigh',
    links: [{ label: 'Meet the guild on Meetup', url: 'https://www.meetup.com/Ol-North-State-Knitting-Guild/' }],
  },
  {
    name: 'Twisted Threads Fiber Arts Guild',
    blurb:
      'A warm, laughter-filled guild for knitters, spinners, weavers, and crocheters — show-and-tell, skill sharing, charity knitting, farm visits, and an annual stash SWAP. Meetings are free to attend (dues $20/year for extras like SWAP).',
    schedule: '3rd Thursday of each month, 7–9 PM · plus a 2nd-Saturday daytime meeting in members\' homes around the Triangle',
    place: 'NC State Crafts Center, Raleigh',
    links: [{ label: 'Guilds at the NC State Crafts Center', url: 'https://crafts.arts.ncsu.edu/guilds/' }],
  },
  {
    name: "Warm 'n Fuzzy Stitch Groups",
    subtitle: 'Cary',
    blurb:
      'Three stitch groups every week at the shop — the easiest possible way to find your people. Bring a project, settle in, and stitch.',
    links: [{ label: 'warmnfuzzy.com', url: 'http://www.warmnfuzzy.com/' }],
  },
  {
    name: 'Fiber Craft Monthly Meetup',
    subtitle: 'at Craft Habit · Raleigh',
    blurb: 'A relaxed monthly meetup for fiber crafters of all kinds, right on Crabtree Blvd.',
    schedule: '1st Sunday of each month, 2:30–5:30 PM',
    place: 'Craft Habit, 2423 Crabtree Blvd, Raleigh',
    links: [{ label: 'Listing at Visit Raleigh', url: 'https://www.visitraleigh.com/listing/craft-habit/73706/' }],
  },
  {
    name: "Stitch n' Bitch",
    subtitle: 'at The Knotty Sheep · Wake Forest',
    blurb: "Casual evening stitching sessions at the Wake Forest shop — check their site for the current week's start time.",
    links: [{ label: 'theknottysheepnc.com', url: 'https://www.theknottysheepnc.com/' }],
  },
  {
    name: 'Great Yarns Social Stitching Nights',
    subtitle: 'Raleigh',
    blurb: 'Great Yarns hosts social stitching nights at the shop — call or check in store for the current schedule.',
    links: [{ label: 'greatyarns.net', url: 'http://greatyarns.net/' }],
  },
];

// ---------- 3. Fiber events & workshops (6) ----------

export const events = [
  {
    name: 'Carolina FiberFest',
    place: 'Raleigh · NC State Fairgrounds',
    blurb:
      "The Triangle's own fiber festival, right at the NC State Fairgrounds: 80+ vendors, 100+ workshops, fleece shows, demos, animals, and a Friday Night Social in the Jim Graham Building.",
    when: 'Every March — 2027 dates announced soon',
    links: [{ label: 'carolinafiberfest.org', url: 'https://carolinafiberfest.org/' }],
  },
  {
    name: 'Southeastern Animal Fiber Fair (SAFF)',
    place: 'Fletcher, NC · WNC Agricultural Center',
    blurb:
      "The Southeast's big fiber weekend near Asheville (about a 3.5-hour drive): vendor halls, workshops Thursday–Sunday, fleece competitions, and demonstrations.",
    when: 'Every late October — most recently October 23–25, 2026',
    links: [{ label: 'saffsite.org', url: 'https://saffsite.org/' }],
  },
  {
    name: 'NC Yarn Tour',
    place: 'Statewide',
    blurb:
      'A summer shop-hop across North Carolina yarn stores — special hours, discounts, and excuses to visit shops from Raleigh to the mountains. Local stops include Great Yarns, Warm \'n Fuzzy, The Knotty Sheep, and Hillsborough Yarn Shop.',
    when: 'Each July',
    links: [{ label: 'ncyarntour.com', url: 'https://ncyarntour.com/' }],
  },
  {
    name: 'Hillsborough Yarn Shop Classes',
    place: 'Hillsborough',
    blurb:
      'Serious classes for serious knitters — top-down construction, German short rows, gauge mastery, and finishing. Upcoming sessions include a Colorwork Sweater class and a Cloud Sweater class.',
    when: 'Colorwork Sweater: Saturdays, Jan 16 – Mar 20, 2027 · Cloud Sweater: Saturdays, Jan 9 – Mar 6, 2027',
    links: [{ label: 'Class calendar', url: 'https://hillsboroughyarn.com/classes/' }],
  },
  {
    name: "Warm 'n Fuzzy Classes",
    place: 'Cary',
    blurb:
      'A rotating weekly calendar — recent offerings include Introduction to Brioche, Introduction to Stranded Colorwork, project help sessions, and wheel spinning.',
    when: 'Weekly, rotating',
    links: [{ label: 'warmnfuzzy.com', url: 'http://www.warmnfuzzy.com/' }],
  },
  {
    name: 'Holiday Patchwork Market',
    place: 'Durham Armory',
    blurb:
      'Sixty-plus local makers under one roof — as much fun to shop as to sell at. Free entry.',
    when: 'December 12–13, 2026 · 12–4 PM · 220 Foster St, Durham',
    links: [{ label: 'thepatchworkmarket.com', url: 'https://thepatchworkmarket.com/' }],
  },
];

// ---------- 4. Project ideas — all patterns free (10) ----------

export const patterns = [
  {
    name: 'Flax',
    designer: 'Tin Can Knits',
    tags: ['First sweater', 'Top-down'],
    blurb:
      "The beloved first-sweater… or fifteenth. A seamless top-down pullover sized from newborn to 6XL, so the whole family can match if you're feeling dangerous. Free, with step-by-step tutorials.",
    links: [{ label: 'Free pattern on Ravelry', url: 'https://www.ravelry.com/patterns/library/flax-worsted?buy=1' }],
  },
  {
    name: 'Plumage Paradise',
    designer: 'Firefly Knitting',
    tags: ['Advanced colorwork'],
    blurb:
      "An Icelandic-style stranded yoke sweater with shaping options galore — a genuinely satisfying challenge for a knitter who's ready to show off.",
    links: [{ label: 'Free pattern on Ravelry', url: 'https://www.ravelry.com/patterns/library/plumage-paradise' }],
  },
  {
    name: 'Nordic Winter Village Sweater',
    designer: 'Laura Venho',
    tags: ['Colorwork'],
    flag: 'Free on Ravelry only until December 31, 2026 — grab it now',
    blurb:
      'A whole-family top-down sweater with a charming Nordic village yoke in just two colors — free on Ravelry as a release gift until the end of the year, so grab it now.',
    links: [{ label: 'Free pattern on Ravelry', url: 'https://www.ravelry.com/patterns/library/nordic-winter-village-sweater' }],
  },
  {
    name: 'Apple Valley',
    designer: 'Knitty',
    tags: ['Colorwork yoke'],
    blurb:
      'A geometric stranded-colorwork yoke pullover from Knitty, the free online knitting magazine — worked top-down with a clever chart.',
    links: [{ label: 'Free pattern at Knitty', url: 'https://knitty.com/ISSUEdf19/PATTapplevalley/TEMPLATEpatternFF18.html' }],
  },
  {
    name: 'The Freedom Collection: Hat',
    designer: 'Anna Stephenson',
    tags: ['Stash-busting colorwork'],
    blurb:
      "Turn all those leftover DK scraps hiding in the project bag into a striking colorwork hat — newborn to adult sizes, and the yarn's already paid for.",
    links: [{ label: 'Free pattern on Ravelry', url: 'http://www.ravelry.com/patterns/library/the-freedom-collection-hat' }],
  },
  {
    name: 'Fuzzy Hat & Cowl',
    designer: 'Deena Epstein',
    tags: ['Cables'],
    blurb:
      'Cables, cables everywhere: cabled hearts and classic cables in nearly every row, in squishy super-bulky chenille — fast, dramatic, and deeply cozy. For experienced cable lovers.',
    links: [{ label: 'Free pattern on Ravelry', url: 'https://www.ravelry.com/patterns/library/fuzzy-hat--cowl' }],
  },
  {
    name: 'Rothesay Cowl',
    designer: 'Jennifer Pierce',
    tags: ['Cables', 'Giftable'],
    blurb:
      'Elegant horseshoe cables in a chunky cowl designed to wrap double — a weekend project that looks like it took all winter. Lovely gift material.',
    links: [{ label: 'Free pattern on Ravelry', url: 'http://www.ravelry.com/patterns/library/rothesay-cowl' }],
  },
  {
    name: 'The Giving Hat',
    designer: 'Purl Soho',
    tags: ['Quick win', 'Gifts'],
    blurb:
      'A lickety-split ribbed-and-stockinette hat in sizes baby through adult — the pattern you\'ll knit again and again, "for you, and you, and you."',
    links: [{ label: 'Free pattern at Purl Soho', url: 'https://www.purlsoho.com/create/2025/12/06/giving-hat/' }],
  },
  {
    name: 'Mitered Corner Blanket',
    designer: 'Purl Soho',
    tags: ['Color play'],
    blurb:
      'As close to painting as knitting gets: mitered squares in watercolor palettes that build into a throw. Meditative, gorgeous, and endlessly customizable.',
    links: [{ label: 'Free pattern at Purl Soho', url: 'https://www.purlsoho.com/create/2020/01/24/mitered-corner-blanket-in-new-colors/' }],
  },
  {
    name: 'Minilopapeysa Keyring',
    designer: 'RodPrjónar',
    tags: ['Just for fun'],
    blurb:
      'A miniature Icelandic sweater — complete with stranded yoke — small enough to hang on your keys. All the sweater skills, none of the commitment.',
    links: [{ label: 'Free pattern', url: 'https://www.amazingknitting.com/2020/02/MinilopapeysaKeyring.html' }],
  },
];

// ---------- 5a. Instructional channels (4) ----------

export const channels = [
  {
    name: 'VeryPink Knits',
    blurb:
      'Staci Perry\'s nearly 1,000 technique videos answer almost any "wait, how do I…?" in knitting: Fair Isle floats, magic loop, lifelines, jogless stripes, and slow-motion stitch demos.',
    links: [{ label: 'verypink.com', url: 'https://verypink.com/' }],
  },
  {
    name: 'Sheep & Stitch',
    blurb:
      "Davina Choy's beautifully paced project tutorials walk you stitch-by-stitch from cast-on to woven-in ends — wonderful for learning a new construction or knitting along to a whole project.",
    links: [{ label: 'Watch a stitch-by-stitch tutorial', url: 'https://urbaki.com/knitting/seed-stitch-cowl-knitting-tutorial/' }],
  },
  {
    name: 'ARNE & CARLOS',
    blurb:
      'The beloved Norwegian duo: Scandinavian colorwork, traditional patterns, and the cozy "Sit and Knit for a Bit" podcast-style episodes. Their free Christmas Stocking Mystery Knit-Along runs daily through Christmas 2026 — six new rows a day, with the pattern clues on their blog.',
    flag: 'Christmas Stocking Mystery Knit-Along — running daily through Christmas 2026',
    links: [
      { label: 'Watch on YouTube', url: 'https://www.youtube.com/watch?v=nIJmplZS_Ss' },
      { label: 'Clues & blog', url: 'https://arnecarlos.com/blog' },
    ],
  },
  {
    name: 'More channels knitters swear by',
    blurb:
      'NimbleNeedles (technique deep-dives), Yay for Yarn, and Wool and the Gang — rounded up in one handy list.',
    links: [
      {
        label: 'The roundup',
        url: 'https://benable.com/CandySkullCraftsUK/the-best-knitting-tutorial-channels-on-youtube-the-best-knitting-tutorial-channels-on-youtube',
      },
    ],
  },
];

// ---------- 5b. Pattern booklets & free collections (4) ----------

export const collections = [
  {
    name: 'Tin Can Knits — The Simple Collection',
    blurb:
      'A whole learn-to-knit booklet series, all free: Wheat scarf, Malt blanket, Barley hat, Oats cowl, Maize mitts, Flax pullover, Rye socks, and the Harvest cardigan, each with tutorials.',
    links: [{ label: 'Start with Flax on Ravelry', url: 'https://www.ravelry.com/patterns/library/flax-worsted?buy=1' }],
  },
  {
    name: 'LoveCrafts Free Pattern Library',
    blurb:
      'One of the largest free pattern libraries anywhere: 22,000+ patterns (12,500+ for knitting alone), every one an instant, printable PDF download — no subscription.',
    links: [{ label: 'Browse the free library', url: 'https://www.lovecrafts.com/en-us/collections/free-knitting-patterns' }],
  },
  {
    name: 'Purl Soho Free Patterns',
    blurb:
      '300+ free, beautifully photographed patterns — shawls, wraps, hats, blankets, and baby knits — with printable pattern pages.',
    links: [{ label: 'Browse Purl Soho patterns', url: 'https://www.knittingpatternsgalore.com/yarn_brand-purl-soho.html' }],
  },
  {
    name: 'Knitty',
    blurb:
      'The long-running free online knitting magazine: a new issue of free patterns (sweaters, socks, lace, colorwork) every quarter, plus a deep archive.',
    links: [{ label: 'Read the latest issue', url: 'https://knitty.com/ISSUEdf19/PATTapplevalley/TEMPLATEpatternFF18.html' }],
  },
];

// ---------- 6. Someday, a shop (4 routes) ----------

export const selling = [
  {
    name: 'Etsy',
    blurb:
      'The classic first shop window. Finished hand-knits (hats, cowls, baby knits, chunky blankets) sell well, and digital patterns are the highest-margin move of all: make it once, sell it forever. This step-by-step guide covers niches, pricing your hours fairly, and shop setup.',
    links: [{ label: 'How to start an Etsy knitting shop', url: 'https://craftpilot.io/guides/how-to-start-an-etsy-knitting-shop' }],
  },
  {
    name: 'Holiday Patchwork Market — Durham',
    blurb:
      "The Triangle's beloved juried makers market (60+ vendors, Durham Armory). The holiday edition runs December 12–13, 2026 — vendor applications for future editions open on their site (the 2026 holiday deadline was Sept 30, so think spring for next year).",
    links: [{ label: 'thepatchworkmarket.com', url: 'https://thepatchworkmarket.com/' }],
  },
  {
    name: 'Durham Craft Market',
    blurb:
      'A member-led makers collective holding markets every Saturday at the Durham Central Park pavilion (501 Foster St), plus a big Holiday Market each December (Dec 13, 2026, 10 AM–3 PM). A friendly, low-key way to test selling in person.',
    links: [
      {
        label: 'Triangle holiday markets guide',
        url: 'https://nceatandplay.com/play/triangle-christmas-markets-2026-holiday-markets-craft-fairs-and-tree-lightings/',
      },
    ],
  },
  {
    name: 'Consignment & shop-local routes',
    blurb:
      "Parcero Studio (downtown Raleigh) stocks handmade gifts by local artists, and Freeman's Creative hosts a staff & artisan holiday market each December — both worth a friendly ask about carrying a local knitter's work.",
    links: [
      { label: 'Parcero Studio', url: 'http://parcerostudio.com/' },
      { label: "Freeman's Creative", url: 'http://www.freemanscreative.com/' },
    ],
  },
];
