import { useState } from 'react';
import { Link } from 'react-router-dom';
import BandHead from '../components/BandHead';
import KeyTerms from '../components/KeyTerms';
import Segmented from '../components/Segmented';
import HeroField from '../components/artwork/HeroField';
import { DataDrawing, TraceDrawing, WorkflowDrawing } from '../components/artwork/drawings';
import { SELECTED_WORK_GROUPS, selectedWork, type SelectedWorkGroup } from '../data/selectedWork';

type Pick = 'first' | SelectedWorkGroup;
const PICKS: { id: Pick; label: string }[] = [
  { id: 'first', label: 'First picks' },
  ...SELECTED_WORK_GROUPS,
];

// Dates and titles match resume.ts; each line says what the role was about.
const CAREER_PATH = [
  {
    start: 'Aug 2017',
    title: 'Senior Assurance Associate',
    text: 'Checked and reconciled data for banks and funds.',
  },
  {
    start: 'Dec 2020',
    title: 'Global Affairs Manager & Digital Transformation Consultant',
    text: 'Researched AI and machine learning for business clients.',
  },
  {
    start: 'Dec 2021',
    title: 'Data Optimization & Insights Manager',
    text: 'Led an insights team and put machine learning to work.',
  },
  {
    start: 'Feb 2025',
    title: 'AI Builder',
    text: 'Builds agents, retrieval and data pipelines, with tests and demos.',
  },
];

const HABITS = [
  {
    drawing: <DataDrawing />,
    title: 'Start with the data contract',
    text: 'I define the source, schema, validation, and review path before chasing model complexity.',
  },
  {
    drawing: <WorkflowDrawing />,
    title: 'Ship a usable workflow',
    text: 'The strongest project evidence is runnable: APIs, dashboards, tests, demos, and documented trade-offs.',
  },
  {
    drawing: <TraceDrawing />,
    title: 'Make decisions explainable',
    text: 'I keep retrieval, metrics, diagnostics, and business context visible so reviewers can trust the result.',
  },
];

export default function Home() {
  const [pick, setPick] = useState<Pick>('first');
  const shown =
    pick === 'first' ? selectedWork.slice(0, 3) : selectedWork.filter((w) => w.group === pick);

  return (
    <>
      <header className="hero">
        <div className="hero-text">
          <h1>
            Reliable AI systems from <span className="hand">messy data.</span>
          </h1>
          <div>
            <p className="lead">
              I'm Mike. I help teams turn scattered data into AI products, models and dashboards
              that people can inspect, trust and act on, from first prototype to handover.
            </p>
            <p className="mt-3.5 opacity-85">AI Builder, ML Engineer and AI Consultant in Sydney</p>
            <div className="band-deep mt-6 flex flex-wrap gap-3">
              <Link to="/projects" className="btn">
                View projects
              </Link>
              <Link to="/contact" className="btn btn-quiet">
                Get in touch
              </Link>
            </div>
          </div>
        </div>
        <HeroField />
      </header>

      <section className="band" aria-labelledby="selected-work">
        <BandHead
          id="selected-work"
          kicker="Selected work"
          title="Every project starts with a question"
        >
          The question comes first, then what I built and{' '}
          <mark>what I found, even when the answer is no</mark>. Open a poster to read one in full,
          or see{' '}
          <Link to="/projects" className="link">
            all projects
          </Link>
          .
        </BandHead>
        <div className="mb-7">
          <Segmented label="Kind of work" options={PICKS} value={pick} onChange={setPick} />
        </div>
        <ul className="cards" aria-live="polite">
          {shown.map((work) => (
            <li key={work.id} className="card">
              <img
                src={work.thumb}
                alt={work.alt}
                width={1200}
                height={848}
                loading="lazy"
                className="card-media"
              />
              <p className="small mb-1">{work.label}</p>
              <h3>{work.title}</h3>
              <p className="mt-1.5">
                <KeyTerms text={work.question} />
              </p>
              <div className="card-links">
                <a
                  href={work.poster}
                  target="_blank"
                  rel="noreferrer"
                  className="link"
                  aria-label={`Poster: ${work.title}`}
                >
                  Poster
                </a>
                {work.demo && (
                  <a
                    href={work.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="link"
                    aria-label={`Live demo: ${work.title}`}
                  >
                    Live demo
                  </a>
                )}
                {work.code && (
                  <a
                    href={work.code}
                    target="_blank"
                    rel="noreferrer"
                    className="link"
                    aria-label={`Code: ${work.title}`}
                  >
                    Code
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="band band-light" aria-labelledby="about-me">
        <div className="split">
          <picture>
            <source srcSet="/assets/tuan-profile-warm.webp" type="image/webp" />
            <img
              src="/assets/tuan-profile-warm.jpg"
              alt="Mike looking across the water toward the Sydney skyline"
              width={1200}
              height={1600}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-[20px] object-cover object-[45%_72%]"
            />
          </picture>
          <div>
            <p className="kicker">About me</p>
            <h2 id="about-me">Seven years in business, then I started building AI</h2>
            <p className="lead mt-5">
              I learned what decisions need from data in audit, consulting and e-commerce. Since
              2025, in Sydney, I <mark>build the systems myself</mark>.
            </p>
          </div>
        </div>
        <ol className="steps mt-13 [--cols:4]">
          {CAREER_PATH.map((stop) => (
            <li key={stop.start}>
              <span className="text-[15px] opacity-80">{stop.start}</span>
              <h3>{stop.title}</h3>
              <p>{stop.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="band band-pale" aria-labelledby="how-i-work">
        <BandHead
          id="how-i-work"
          kicker="How I work"
          title="Check the data, ship something usable, show the reasons"
        >
          Three steps I come back to, so that a reviewer can{' '}
          <mark>trace an answer back to its source</mark>.
        </BandHead>
        <ol className="steps [--cols:3]">
          {HABITS.map((habit) => (
            <li key={habit.title}>
              {habit.drawing}
              <h3>{habit.title}</h3>
              <p>{habit.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
