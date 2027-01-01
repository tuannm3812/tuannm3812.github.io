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
  /** Short name for the project index row. */
  short: string;
  /** Title Case: "Type of Work · Problem Area". */
  label: string;
  /** The same title as the project's card in projectCards.ts. */
  title: string;
  /** One insight line, 15 words or fewer, that does not repeat the question. */
  subtitle: string;
  role: string;
  thumb: string;
  /** Full poster, opened when the thumbnail is clicked. */
  poster: string;
  alt: string;
  question: string;
  built: string;
  answer: string;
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
    short: 'Text-to-SQL',
    label: 'AI Product · Live Demo',
    title: 'Text-to-SQL Agent',
    subtitle: 'Ask in English. Inspect the SQL before you trust the answer.',
    role: 'AI Engineer',
    thumb: '/assets/posters/t2sql-thumb.webp',
    poster: '/assets/posters/t2sql.jpg',
    alt: 'Poster: Ask your data. Inspect the answer.',
    question: 'How can business users ask a database questions without trusting [[a black box]]?',
    built:
      'An agent that picks the relevant tables, drafts SQL, and [[checks it before running it read-only]] on SQLite, DuckDB or PostgreSQL.',
    answer: 'People [[see the SQL before the answer]], and [[raw records never reach the model]].',
    stack: ['Text-to-SQL', 'RAG', 'Python'],
    demo: 'https://aipa-text-to-sql-agent.streamlit.app/',
    code: 'https://github.com/tuannm3812/text-to-sql-agent',
  },
  {
    id: 'agent-harness',
    group: 'research',
    short: 'Agent Harness',
    label: 'Industry Project · AI Agent Evaluation',
    title: 'Agent Harness Evaluation',
    subtitle: 'Same model, different harness: a fair test before any claim of improvement.',
    role: 'Lead AI Engineer',
    thumb: '/assets/posters/harness-thumb.webp',
    poster: '/assets/posters/harness.jpg',
    alt: 'Poster: AI agent harness evaluation, does a custom harness beat Terminus 2 when the model is held constant?',
    question:
      'Can a custom agent harness beat Terminus 2 on Terminal-Bench when [[the model stays the same]]?',
    built:
      'A [[LangGraph harness]] inside Harbor, tested against Terminus 2 in [[paired three-attempt trials]] on a frozen protocol.',
    answer:
      '[[No accuracy advantage]] was established, and the frozen protocol now gives [[a fair way]] to test any future harness change.',
    stack: ['LLM Agents', 'Agent Evaluation', 'Python'],
  },
  {
    id: 'transit-lakehouse',
    group: 'product',
    short: 'Transit Lakehouse',
    label: 'Data Engineering · Live Dashboard',
    title: 'Sydney Transit Lakehouse',
    subtitle: 'Live feeds show where the timetable and the street disagree.',
    role: 'Data Engineer',
    thumb: '/assets/posters/transit-thumb.webp',
    poster: '/assets/posters/transit.jpg',
    alt: 'Poster: Sydney Transport Live Lakehouse, can one small server turn live transport feeds into answers riders can check?',
    question:
      'Which scheduled buses [[went missing from the live feed]], and where do buses arrive [[in clumps]]?',
    built:
      'A [[live lakehouse]] on the transport real-time feeds: an always-on collector, replayable raw snapshots and [[Iceberg tables]].',
    answer:
      'Of [[490,857 trips]] checked, 400 went missing from the live feed; a ghost-trip tracker and bunching radar are live on a public dashboard, with a [[plain-English analyst]] that writes the SQL.',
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
    short: 'Wildfire Prediction',
    label: 'Applied Research · Wildfire Risk',
    title: 'Wildfire Prediction',
    subtitle: 'Where you test a fire model matters more than which model you pick.',
    role: 'ML Researcher',
    thumb: '/assets/posters/fire-thumb.webp',
    poster: '/assets/posters/fire.pdf',
    alt: 'Poster: Which fire-prediction gains survive new regions?',
    question:
      'Which gains in daily fire prediction still hold in [[a region the model has never seen]]?',
    built:
      'Satellite hotspots, weather, fuel moisture and land cover for the Greater Blue Mountains, compared from logistic regression to [[TabPFN and a mixture of experts]] on [[spatially blocked folds]].',
    answer:
      'Newer learners helped, but [[holding a region out moved scores more]] than the choice of model did.',
    stack: ['Machine Learning', 'Geospatial Analysis', 'Python'],
  },
  {
    id: 'meal-planner',
    group: 'product',
    short: 'Meal Planner',
    label: 'AI Product · Live Demo',
    title: 'AI Meal Planner',
    subtitle: 'Four agents plan one meal that fits your body and your budget.',
    role: 'AI Engineer',
    thumb: '/assets/posters/meal-thumb.webp',
    poster: '/assets/posters/meal.jpg',
    alt: 'Poster: AI Meal Planner',
    question: 'Can an AI plan one meal that actually fits [[your body and budget]]?',
    built:
      '[[Four agents]] that work like one kitchen: one sets the calories, one picks the meal, one checks the nutrition and one prices the shop.',
    answer:
      'Three fixes took plans on target from 10 to [[all 72 of 72]], and 143 of 144 on a harder workout-day check.',
    stack: ['Multi-Agent Systems', 'RAG', 'FastAPI'],
    demo: 'https://tuannm3812-ai-meal-planner.streamlit.app/',
    code: 'https://github.com/tuannm3812/ai-meal-planner',
  },
  {
    id: 'farmlens',
    group: 'event',
    short: 'FarmLens',
    label: 'Hackathon Build · Crop Suitability',
    title: 'FarmLens',
    subtitle: 'Every crop score comes with the reasons behind it.',
    role: 'AI Builder',
    thumb: '/assets/posters/farmlens-thumb.webp',
    poster: '/assets/posters/farmlens.jpg',
    alt: 'Showcase: FarmLens, a clearer starting point for your land',
    question: 'What could grow on this land, and [[why]]?',
    built:
      'A map-first explorer that pulls climate, soil and imagery for any point in NSW and screens it against [[15 crop profiles]].',
    answer:
      'Up to three crop candidates, each with [[a visible reason for every score]], and unknown data left labelled.',
    stack: ['Geospatial Analysis', 'Data Pipelines', 'Python'],
    code: 'https://github.com/tuannm3812/FarmLens',
  },
  {
    id: 'kiva',
    group: 'event',
    short: 'Kiva Loans',
    label: 'Hackathon Finalist · UNSW Marketing Analytics 2026',
    title: 'Kiva Loan Funding Speed',
    subtitle: 'Spot the loans that will wait for funding on the day they are listed.',
    role: 'Data Scientist',
    thumb: '/assets/posters/kiva-thumb.webp',
    poster: '/assets/posters/kiva.jpg',
    alt: 'Poster: Getting slow loans funded faster',
    question: 'Why do some Kiva loans wait weeks for funding, and can we [[spot them on day one]]?',
    built:
      'Analysed [[1.45 million loans]] and built [[a flag]] that marks likely slow loans when they are listed.',
    answer:
      'The flag at listing caught the slowest fifth of loans [[2.6 to 4.0 times better than chance]], against 2.0 to 2.7 for a historical lookup, in every year tested.',
    stack: ['Machine Learning', 'NLP', 'Python'],
    code: 'https://github.com/tuannm3812/unsw-ma-hackathon-2026',
  },
  {
    id: 'specpilot',
    group: 'research',
    short: 'SpecPilot',
    label: 'Applied NLP · Telecom Standards',
    title: 'SpecPilot',
    subtitle: 'Every answer names its clause, and one click opens it.',
    role: 'NLP Engineer',
    thumb: '/assets/posters/specpilot-thumb.webp',
    poster: '/assets/posters/specpilot.jpg',
    alt: 'Poster: SpecPilot, ask the standard, check the clause',
    question:
      'How can engineers trust answers from 3GPP standards when [[the conditions are spread across clauses]]?',
    built:
      'An agent that runs [[hybrid retrieval]] over Release 19, answers with clause references and [[checks every citation]] in code.',
    answer:
      'Search finds the right clause in the [[top 5 for 65%]] of questions, and clause filters lift the gold parent from 67% to 93%.',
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
