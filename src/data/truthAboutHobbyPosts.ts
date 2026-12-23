export interface HobbyPost {
  slug: string;
  number: number;
  title: string;
  dek: string;
  publishedLabel: string;
  readTime: string;
  author: 'Ethan Jaynes';
  category: string;
  image: string;
  introParagraphs: string[];
  bodyParagraphs: string[];
  keyTakeaway: string;
  epnCtaLabel: string;
  amazonGearLabel: string;
}

export const TRUTH_ABOUT_HOBBY_POSTS: HobbyPost[] = [
  {
    slug: 'who-i-am-and-where-this-series-is-going',
    number: 1,
    title: 'Who I Am and Where This Series Is Going',
    dek: 'Before pop reports and grading slabs, the hobby started as a kid chasing cardboard in Utah.',
    publishedLabel: 'Pre-Age 13 • Issue #1',
    readTime: '3 min read',
    author: 'Ethan Jaynes',
    category: 'Origin Story',
    image: '/brand/post-placeholder.svg',
    introParagraphs: [
      'Most hobby sites start with market charts, flip rates, and grading multipliers. This series starts earlier—with who I am, how I fell in love with sports cards before age 13, and why those early lessons still shape every buy today.',
    ],
    bodyParagraphs: [
      'Across these opening chapters, we are walking through the real story from the ground up: first sparks in Utah, corner-store wax packs, learning value the hard way, and the playground trades that taught me more than any price guide.',
      'Whether you are buying your first graded rookie under $100 or building a long-term vintage box, understanding how collectors actually think is the edge.',
    ],
    keyTakeaway: 'Every smart collecting strategy starts with knowing why you collect—and learning what actually holds value over time.',
    epnCtaLabel: 'Browse Verified Graded Cards on eBay (EPN Placeholder)',
    amazonGearLabel: 'Essential Slab Storage & Sleeves (Amazon Placeholder)',
  },
  {
    slug: 'first-sparks-in-utah',
    number: 2,
    title: 'First Sparks in Utah',
    dek: 'How a handful of beat-up 1990s stars and a quiet Utah living room turned into an obsession.',
    publishedLabel: 'Pre-Age 13 • Issue #2',
    readTime: '3 min read',
    author: 'Ethan Jaynes',
    category: 'Utah Years',
    image: '/brand/post-placeholder.svg',
    introParagraphs: [
      'Growing up in Utah, you did not have a major card convention on every corner. A single binder page of Jazz and MLB stars felt like treasure.',
    ],
    bodyParagraphs: [
      'I still remember sorting base cards by team on the carpet, memorizing back-of-card stat lines before I ever knew what centering or surface grades meant.',
      'That early curiosity—studying every photo, border, and stat box—is the exact same habit that helps you spot clean vintage and undervalued slabs today.',
    ],
    keyTakeaway: 'Fall in love with studying the card itself first; the grading eye develops naturally from paying attention.',
    epnCtaLabel: 'Explore 1990s Utah & NBA Classics on eBay (EPN Placeholder)',
    amazonGearLabel: '9-Pocket Archival Binder Pages (Amazon Placeholder)',
  },
  {
    slug: 'wax-packs-corner-stores-and-small-town-scarcity',
    number: 3,
    title: 'Wax Packs, Corner Stores, and Small-Town Scarcity',
    dek: 'When two packs from a local rack was the whole weekend budget—and why scarcity still rules.',
    publishedLabel: 'Pre-Age 13 • Issue #3',
    readTime: '4 min read',
    author: 'Ethan Jaynes',
    category: 'Collector Math',
    image: '/brand/post-placeholder.svg',
    introParagraphs: [
      'When your weekly allowance only covers a couple of wax packs at the corner store, you learn quickly what scarcity feels like—and how fast base commons pile up.',
    ],
    bodyParagraphs: [
      'Back then, you hoped a single pack held one star rookie. Today, modern hobby boxes cost multiples of what a proven graded single costs on the open market.',
      'Ripping packs is fun in small doses, but buying the exact slabbed card you want beats chasing box odds every time.',
    ],
    keyTakeaway: 'Treat wax as entertainment and graded singles as the foundation of your collection.',
    epnCtaLabel: 'Compare Graded Singles Under $100 (EPN Placeholder)',
    amazonGearLabel: 'Penny Sleeves & Rigid Toploaders (Amazon Placeholder)',
  },
  {
    slug: 'learning-value-the-hard-way',
    number: 4,
    title: 'Learning Value the Hard Way',
    dek: 'The bad trades, dinged corners, and Beckett-book myths that taught me what comps really mean.',
    publishedLabel: 'Pre-Age 13 • Issue #4',
    readTime: '4 min read',
    author: 'Ethan Jaynes',
    category: 'Market Basics',
    image: '/brand/post-placeholder.svg',
    introParagraphs: [
      'Every young collector makes a trade they regret—giving up a clean flagship rookie for shiny hype or trusting a printed price column over real buyers.',
    ],
    bodyParagraphs: [
      'Condition and liquidity decide everything. A creased card with a famous name is not worth the same as a sharp, well-centered copy, and an asking sticker is never a real comp.',
      'That lesson is why we built the Deal Check Calculator: compare Asking Price against real Sold Comps in seconds before you pull the trigger.',
    ],
    keyTakeaway: 'Sticker prices are wishes; recent completed sales and true condition are the only facts that count.',
    epnCtaLabel: 'Check Recent Sold Comps on eBay (EPN Placeholder)',
    amazonGearLabel: 'Collector Loupe & Centering Tool (Amazon Placeholder)',
  },
  {
    slug: 'trading-tables-playground-politics-and-leaving-utah',
    number: 5,
    title: 'Trading Tables, Playground Politics, and Leaving Utah',
    dek: 'Packing up the binders before age 13—and carrying the lessons of local tables into the wider hobby.',
    publishedLabel: 'Pre-Age 13 • Issue #5',
    readTime: '4 min read',
    author: 'Ethan Jaynes',
    category: 'Chapter Close',
    image: '/brand/post-placeholder.svg',
    introParagraphs: [
      'Before leaving Utah, local card tables and playground trades taught me how negotiation actually works: who holds leverage, who rushes, and who walks away.',
    ],
    bodyParagraphs: [
      'Packing those binders for the move closed my pre-teen Utah chapter, but the fundamentals never changed—know your comps, protect your best cards, and never chase out of FOMO.',
      'Up next in the magazine: how those early rules apply to modern pop reports, PSA vs. SGC slabs, and spotting real deals today.',
    ],
    keyTakeaway: 'Patience at the table wins more deals than any hot tip—walk away whenever the spread is against you.',
    epnCtaLabel: 'Browse Curated Graded Picks on eBay (EPN Placeholder)',
    amazonGearLabel: 'Graded Slab Carrying Case (Amazon Placeholder)',
  },
];
