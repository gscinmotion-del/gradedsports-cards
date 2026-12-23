export type CardCategory = 'Vintage Blue-Chips' | 'Modern Low-Pop' | 'Under $100';

export interface RecommendedCard {
  id: string;
  title: string;
  player: string;
  year: number;
  grader: 'PSA' | 'SGC' | 'BGS';
  grade: string;
  category: CardCategory;
  estComp: string;
  whyWeLikeIt: string;
  epnUrl: string;
  amazonSupplyUrl: string;
  image: string;
}

export const CARD_CATEGORIES: Array<'All' | CardCategory> = [
  'All',
  'Vintage Blue-Chips',
  'Modern Low-Pop',
  'Under $100',
];

export const RECOMMENDED_CARDS: RecommendedCard[] = [
  {
    id: '1956-topps-mantle-sgc3',
    title: '1956 Topps Mickey Mantle #135',
    player: 'Mickey Mantle',
    year: 1956,
    grader: 'SGC',
    grade: '3 VG',
    category: 'Vintage Blue-Chips',
    estComp: '$1,450–$1,700',
    whyWeLikeIt: 'Iconic gray-back Mantle with classic eye appeal in an SGC tuxedo slab.',
    epnUrl: '#epn-placeholder-1956-mantle',
    amazonSupplyUrl: '#amazon-placeholder-slab-case',
    image: '/brand/card-placeholder.svg',
  },
  {
    id: '1986-fleer-jordan-psa7',
    title: '1986 Fleer Michael Jordan #57',
    player: 'Michael Jordan',
    year: 1986,
    grader: 'PSA',
    grade: '7 NM',
    category: 'Vintage Blue-Chips',
    estComp: '$3,900–$4,400',
    whyWeLikeIt: 'The flagship modern-vintage basketball blue-chip with deep daily liquidity.',
    epnUrl: '#epn-placeholder-1986-jordan',
    amazonSupplyUrl: '#amazon-placeholder-uv-frame',
    image: '/brand/card-placeholder.svg',
  },
  {
    id: '2018-prizm-luka-silver-psa10',
    title: '2018 Panini Prizm Luka Doncic Silver #280',
    player: 'Luka Doncic',
    year: 2018,
    grader: 'PSA',
    grade: '10 GEM MT',
    category: 'Modern Low-Pop',
    estComp: '$2,100–$2,450',
    whyWeLikeIt: 'Silver Prizm rookie with strong centering scarcity relative to base.',
    epnUrl: '#epn-placeholder-luka-silver',
    amazonSupplyUrl: '#amazon-placeholder-graded-sleeves',
    image: '/brand/card-placeholder.svg',
  },
  {
    id: '2020-select-herbert-tie-dye-bgs95',
    title: '2020 Select Justin Herbert Tie-Dye /25',
    player: 'Justin Herbert',
    year: 2020,
    grader: 'BGS',
    grade: '9.5 GEM',
    category: 'Modern Low-Pop',
    estComp: '$680–$820',
    whyWeLikeIt: 'True serial-numbered /25 rookie avoids the high-pop base trap.',
    epnUrl: '#epn-placeholder-herbert-tiedye',
    amazonSupplyUrl: '#amazon-placeholder-slab-box',
    image: '/brand/card-placeholder.svg',
  },
  {
    id: '1989-upper-deck-griffey-psa9',
    title: '1989 Upper Deck Ken Griffey Jr. #1',
    player: 'Ken Griffey Jr.',
    year: 1989,
    grader: 'PSA',
    grade: '9 MINT',
    category: 'Under $100',
    estComp: '$65–$85',
    whyWeLikeIt: 'Most recognizable baseball rookie of a generation under $100 in PSA 9.',
    epnUrl: '#epn-placeholder-griffey-psa9',
    amazonSupplyUrl: '#amazon-placeholder-penny-sleeves',
    image: '/brand/card-placeholder.svg',
  },
  {
    id: '2018-topps-update-ohtani-psa9',
    title: '2018 Topps Update Shohei Ohtani #US1',
    player: 'Shohei Ohtani',
    year: 2018,
    grader: 'PSA',
    grade: '9 MINT',
    category: 'Under $100',
    estComp: '$55–$75',
    whyWeLikeIt: 'Clean flagship rookie entry point without paying the PSA 10 multiplier.',
    epnUrl: '#epn-placeholder-ohtani-us1',
    amazonSupplyUrl: '#amazon-placeholder-toploaders',
    image: '/brand/card-placeholder.svg',
  },
];
