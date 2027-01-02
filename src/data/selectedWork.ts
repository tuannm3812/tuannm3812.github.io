// "Selected work" on Home and Projects. Copy rules live in docs/12-design-guideline.md
// (public content): no client names, no internal infrastructure, numbers only
// from the project's own poster, one insight subtitle, role title only.
//
// Key terms are wrapped in [[double brackets]] and rendered with the blue
// marker highlight. Keep it to one or two per sentence.

import type { Tag } from './tagVocabulary';

export type SelectedWorkGroup = 'research' | 'product' | 'event';

export interface SelectedWork {
  id: string;
  group: SelectedWorkGroup;
  /** Title Case: "Type of Work · Problem Area". */
  label: string;
  /** The same title as the project's card in projectCards.ts. */
  title: string;
  /** The finding, 15 words or fewer. It is the heading on Projects. */
  subtitle: string;
  role: string;
  /** Landscape, 1200 px wide. A 1600 px copy sits beside it as `-large.webp`. */
  thumb: string;
  /** Full poster. A PDF also needs a `.jpg` of the same name for the page's viewer. */
  poster: string;
  alt: string;
  question: string;
  built: string;
  answer: string;
  /** One plain caution: what this does not show yet. */
  limit: string;
  /** Exactly 3 tags from tagVocabulary.ts, the same as the project's card. */
  stack: Tag[];
  demo?: string;
  code?: string;
  /** Photo credits the poster itself does not carry, for licences that require one. */
  credit?: { text: string; links: { label: string; href: string }[] };
}

export const SELECTED_WORK_GROUPS: { id: SelectedWorkGroup; label: string }[] = [
  { id: 'product', label: 'Products' },
  { id: 'research', label: 'Client and research' },
  { id: 'event', label: 'Hackathons' },
];

// Order follows the flagship ranking in projectPriority.ts: Text-to-SQL leads.
export const selectedWork: SelectedWork[] = [
  {
    id: 'text-to-sql',
    group: 'product',
    label: 'AI Product · Live Demo',
    title: 'Text-to-SQL Agent',
    subtitle: 'The same question can have two right answers, so show the SQL',
    role: 'AI Engineer',
    thumb: '/assets/posters/t2sql-thumb.webp',
    poster: '/assets/posters/t2sql.jpg',
    alt: 'Poster: Ask your data. Inspect the answer.',
    question: 'How can business users ask a database questions without trusting [[a black box]]?',
    built:
      'An agent that picks the tables, writes the SQL and [[checks that it only reads]] before it runs.',
    answer:
      'People [[read the SQL with every answer]]. All 45 read-only tests passed, and [[result rows never reach the model]].',
    limit: 'About one answer in three still did not match on a public benchmark.',
    stack: ['Text-to-SQL', 'RAG', 'Python'],
    demo: 'https://aipa-text-to-sql-agent.streamlit.app/',
    code: 'https://github.com/tuannm3812/text-to-sql-agent',
  },
  {
    id: 'agent-harness',
    group: 'research',
    label: 'Industry Project · AI Agent Evaluation',
    title: 'Agent Harness Evaluation',
    subtitle: 'A fair test, and no clear win for our harness',
    role: 'Lead AI Engineer',
    thumb: '/assets/posters/harness-thumb.webp',
    poster: '/assets/posters/harness.jpg',
    alt: 'Poster: AI agent harness evaluation, does a custom harness beat Terminus 2 when the model is held constant?',
    question:
      'Can a custom agent harness beat the benchmark’s own when [[the model stays the same]]?',
    built:
      'A harness in LangGraph, tested against Terminus 2 on Terminal-Bench with [[three paired attempts per task]] and rules fixed in advance.',
    answer:
      '[[No accuracy advantage]]. The reference moved more between two of its own runs than the gap between us, so [[both sides need repeats]].',
    limit: 'About 15 tasks and one reference harness: findings to test again, not a ranking.',
    stack: ['LLM Agents', 'Agent Evaluation', 'Python'],
  },
  {
    id: 'transit-lakehouse',
    group: 'product',
    label: 'Data Engineering · Live Dashboard',
    title: 'Sydney Transit Lakehouse',
    subtitle: 'Almost every trip ran, and the missing few can now be found',
    role: 'Data Engineer',
    thumb: '/assets/posters/transit-thumb.webp',
    poster: '/assets/posters/transit.jpg',
    alt: 'Poster: Sydney Transport Live Lakehouse, can one small server turn live transport feeds into answers riders can check?',
    question: 'Did my bus run, and why do [[two arrive at once]]?',
    built:
      'One small server that collects the live feeds, [[keeps every raw file]] and rebuilds a public dashboard each day.',
    answer:
      'Of [[490,857 trips]] checked over 11 days, 98.9% ran. Buses bunched most [[between 4 and 6 pm]] on weekdays.',
    limit: 'Eleven days is not a trend, and a ghost trip is not proof that a bus did not run.',
    stack: ['Lakehouse', 'Big Data', 'Python'],
    // Public dashboard live since 10 Dec; trip counts from the 14 Dec final report (repo docs/reports).
    demo: 'https://sydney-transit-lakehouse.pages.dev',
    code: 'https://github.com/tuannm3812/sydney-transit-lakehouse',
    credit: {
      text: 'Poster bus photos by -wuppertaler, cropped:',
      links: [
        {
          label: 'York Street 002',
          href: 'https://commons.wikimedia.org/wiki/File:AUS_Sydney,_Central_Business_District,_York_Street_002.jpg',
        },
        {
          label: 'York Street 008',
          href: 'https://commons.wikimedia.org/wiki/File:AUS_Sydney,_Central_Business_District,_York_Street_008.jpg',
        },
        { label: 'CC BY 4.0', href: 'https://creativecommons.org/licenses/by/4.0/' },
      ],
    },
  },
  {
    id: 'fire-prediction',
    group: 'research',
    label: 'Applied Research · Wildfire Risk',
    title: 'Wildfire Prediction',
    subtitle: 'Where you test a fire model matters more than which model you pick',
    role: 'ML Researcher',
    thumb: '/assets/posters/fire-thumb.webp',
    poster: '/assets/posters/fire.pdf',
    alt: 'Poster: Which fire-prediction gains survive new regions?',
    question:
      'Which gains in daily fire prediction still hold in [[a region the model has never seen]]?',
    built:
      'Satellite hotspots, weather, fuel moisture and land cover for the Greater Blue Mountains, [[tested on regions held out]] of training.',
    answer:
      'Newer models helped, but [[the region held out moved the score more]] than the choice of model did.',
    limit: 'One season in one region. The scores rank risk; they are not probabilities.',
    stack: ['Machine Learning', 'Geospatial Analysis', 'Python'],
  },
  {
    id: 'meal-planner',
    group: 'product',
    label: 'AI Product · Live Demo',
    title: 'AI Meal Planner',
    subtitle: 'Three fixes took plans on target from 10 to all 72',
    role: 'AI Engineer',
    thumb: '/assets/posters/meal-thumb.webp',
    poster: '/assets/posters/meal.jpg',
    alt: 'Poster: AI Meal Planner',
    question: 'Can an AI plan one meal that actually fits [[your body and budget]]?',
    built:
      '[[Four small agents]] that work like one kitchen: set the calories, pick the meal, check the nutrition, price the shop.',
    answer:
      'All [[72 of 72]] test plans now meet their targets, and 143 of 144 on a harder workout-day check.',
    limit: 'Tested against nutrition targets, not yet with people.',
    stack: ['Multi-Agent Systems', 'RAG', 'FastAPI'],
    demo: 'https://tuannm3812-ai-meal-planner.streamlit.app/',
    code: 'https://github.com/tuannm3812/ai-meal-planner',
  },
  {
    id: 'dinksight',
    group: 'product',
    label: 'Computer Vision · Sports Analytics',
    title: 'Dinksight',
    subtitle: 'One camera can follow four players and a ball, but not call bounces',
    role: 'Computer Vision Engineer',
    thumb: '/assets/posters/dinksight-thumb.webp',
    poster: '/assets/posters/dinksight.jpg',
    alt: 'Poster: Your doubles match, turned into insights',
    question: 'How much of a pickleball doubles match can [[one camera]] measure?',
    built:
      'A match review app that plays the video beside [[a court map]] with player paths, rallies, team spacing and landing spots.',
    // Numbers from the repo README and case study, marked finished on 2 Jan 2027.
    answer:
      'It found [[103 of 104]] visible players in a club clip, and the ball within 10 pixels on [[802 of 887]] ball frames of a broadcast match.',
    limit:
      'Tested on short parts of two recordings. Finding bounces automatically was not reliable enough, so a person checks the landing spots.',
    stack: ['Computer Vision', 'Dashboards', 'Python'],
  },
  {
    id: 'farmlens',
    group: 'event',
    label: 'Hackathon Build · Crop Suitability',
    title: 'FarmLens',
    subtitle: 'Every crop score comes with its weakest point',
    role: 'AI Builder',
    thumb: '/assets/posters/farmlens-thumb.webp',
    poster: '/assets/posters/farmlens.jpg',
    alt: 'Showcase: FarmLens, a clearer starting point for your land',
    question: 'What could grow on this land, and [[why]]?',
    built:
      'A map that pulls climate, soil and imagery for any point in NSW and screens it against [[15 crop profiles]].',
    answer:
      'Up to three crops, each with [[a visible reason for its score]]. Unknown data stays labelled as unknown.',
    limit: 'The weights still need a local agronomist’s review.',
    stack: ['Geospatial Analysis', 'Data Pipelines', 'Python'],
    code: 'https://github.com/tuannm3812/FarmLens',
  },
  {
    id: 'kiva',
    group: 'event',
    label: 'Hackathon Finalist · UNSW Marketing Analytics 2026',
    title: 'Kiva Loan Funding Speed',
    subtitle: 'A flag on day one finds slow loans better than history does',
    role: 'Data Scientist',
    thumb: '/assets/posters/kiva-thumb.webp',
    poster: '/assets/posters/kiva.jpg',
    alt: 'Poster: Getting slow loans funded faster',
    question: 'Why do some Kiva loans wait weeks for funding, and can we [[spot them on day one]]?',
    built:
      'A study of [[1.45 million loans]] and a flag that marks likely slow ones when they are listed.',
    answer:
      'The flag caught [[2.6 to 4.0 times]] as many slow loans as a random pick, and beat a historical lookup every year.',
    limit: 'Checked on past, funded loans only. It needs a pilot with one lending partner.',
    stack: ['Machine Learning', 'NLP', 'Python'],
    code: 'https://github.com/tuannm3812/unsw-ma-hackathon-2026',
  },
  {
    id: 'specpilot',
    group: 'research',
    label: 'Applied NLP · Telecom Standards',
    title: 'SpecPilot',
    subtitle: 'The right clause is in the top five for 65% of questions',
    role: 'NLP Engineer',
    thumb: '/assets/posters/specpilot-thumb.webp',
    poster: '/assets/posters/specpilot.jpg',
    alt: 'Poster: SpecPilot, ask the standard, check the clause',
    question:
      'How can engineers trust answers from telecom standards when [[the conditions are spread across clauses]]?',
    built:
      'An agent that searches 435 specifications, [[names a clause for every claim]] and checks each citation in code.',
    answer:
      'Search puts the right clause [[first for about half]] of the questions, and one click opens it beside the answer.',
    limit: 'Finding the clause is not yet proof that the answer is right.',
    stack: ['RAG', 'LLM Agents', 'NLP'],
  },
];

/** Splits "a [[key]] b" into plain and highlighted segments. */
export function splitKeyTerms(text: string): { text: string; key: boolean }[] {
  return text
    .split(/(\[\[.*?\]\])/)
    .filter(Boolean)
    .map((part) =>
      part.startsWith('[[') && part.endsWith(']]')
        ? { text: part.slice(2, -2), key: true }
        : { text: part, key: false },
    );
}
