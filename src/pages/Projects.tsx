import { useState } from 'react';
import BandHead from '../components/BandHead';
import KeyTerms from '../components/KeyTerms';
import Segmented from '../components/Segmented';
import { RetryLoopDrawing } from '../components/artwork/drawings';
import FindingChart from '../components/artwork/findings';
import { selectedWork, type SelectedWork } from '../data/selectedWork';
import { FILTER_GROUPS, TAG_GROUPS, type TagGroup } from '../data/tagVocabulary';
import type { Project } from '../data/resume';
import { getProjectCard } from '../lib/projectCards';
import { LIST_ORIGINS, getProjectPageGroups, type ListOrigin } from '../lib/projectPage';

const { building, hackathons, list } = getProjectPageGroups();

const ORIGIN_OPTIONS: { id: 'all' | ListOrigin; label: string }[] = [
  { id: 'all', label: 'All' },
  ...LIST_ORIGINS,
];
const SKILL_OPTIONS: { id: 'all' | TagGroup; label: string }[] = [
  { id: 'all', label: 'All' },
  ...FILTER_GROUPS.map((id) => ({ id, label: TAG_GROUPS[id].label })),
];
const PREVIEW_ROWS = 8;

const NUMBER_WORDS = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
const inWords = (n: number) => NUMBER_WORDS[n] ?? String(n);

/** Hackathon builds that are not in Selected work. Pocket Dojo has no poster, so it is drawn. */
const HACKATHON_IMAGES: Record<string, { src: string; alt: string }> = {
  'Half-time Briefing': {
    src: '/assets/posters/halftime-thumb.webp',
    alt: 'Half-time Briefing summary page',
  },
  'Smart Intersection Concept': {
    src: '/assets/posters/techfest-thumb.webp',
    alt: 'Title slide of the Smart Intersection deck',
  },
};

function demoLabel(href: string) {
  if (href.endsWith('-deck.pdf')) return 'Deck';
  return href.startsWith('/assets/posters/') ? 'Poster' : 'Live demo';
}

function CountTile({
  href,
  count,
  label,
  colour,
  onClick,
}: {
  href: string;
  count: number;
  label: string;
  colour: string;
  onClick?: () => void;
}) {
  return (
    <a href={href} onClick={onClick}>
      <span className="squares" aria-hidden="true" style={{ '--c': colour } as React.CSSProperties}>
        {Array.from({ length: count }, (_, i) => (
          <i key={i} />
        ))}
      </span>
      <b>{count}</b>
      <span>{label}</span>
    </a>
  );
}

/** The first projects get a full row each; the rest sit two to a row. */
const LEADS = 4;

function WorkLinks({ work }: { work: SelectedWork }) {
  const links = [
    [work.poster, 'Full poster'],
    [work.demo, 'Live demo'],
    [work.code, 'Code'],
  ] as const;
  return (
    <div className="card-links">
      {links.map(
        ([href, label]) =>
          href && (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="link"
              aria-label={`${label}: ${work.title}`}
            >
              {label}
            </a>
          ),
      )}
    </div>
  );
}

function WorkCredit({ credit }: Pick<SelectedWork, 'credit'>) {
  if (!credit) return null;
  return (
    <p className="small mt-3">
      {credit.text}{' '}
      {credit.links.map((link, i) => (
        <span key={link.href}>
          {i > 0 && ', '}
          <a href={link.href} target="_blank" rel="noreferrer" className="link">
            {link.label}
          </a>
        </span>
      ))}
    </p>
  );
}

function WorkFacts({ work }: { work: SelectedWork }) {
  const facts = [
    ['Question', work.question],
    ['Built', work.built],
    ['Result', work.answer],
    ['Not yet', work.limit],
  ];
  return (
    <dl className="facts">
      {facts.map(([name, text]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>
            <KeyTerms text={text} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** One project: its main result as a chart, and the finding as its heading. */
function Work({ work, lead }: { work: SelectedWork; lead: boolean }) {
  return (
    <article id={work.id} className={lead ? 'work work-lead' : 'work'}>
      <FindingChart id={work.id} />
      <div className="flex flex-col">
        <p className="work-name">
          <b>{work.title}</b>
          <span>{work.label}</span>
        </p>
        <h3>{work.subtitle}</h3>
        <WorkFacts work={work} />
        <p className="small mt-4">
          My role: {work.role}. {work.stack.join(', ')}
        </p>
        <WorkLinks work={work} />
        <WorkCredit credit={work.credit} />
      </div>
    </article>
  );
}

function HackathonCard({ project }: { project: Project }) {
  const card = getProjectCard(project);
  const image = HACKATHON_IMAGES[card.title];
  return (
    <li className="card">
      {card.title === 'Pocket Dojo' && <RetryLoopDrawing />}
      {image && (
        <img
          src={image.src}
          alt={image.alt}
          width={1200}
          height={848}
          loading="lazy"
          className="card-media"
        />
      )}
      <h3>{card.title}</h3>
      <p className="mt-1.5">{card.description}</p>
      <div className="card-links">
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noreferrer" className="link">
            {demoLabel(project.demo)}
          </a>
        )}
        {project.github && (
          <a href={project.github} target="_blank" rel="noreferrer" className="link">
            Code
          </a>
        )}
      </div>
    </li>
  );
}

function ListRow({ project }: { project: Project }) {
  const card = getProjectCard(project);
  const href = project.github ?? project.demo;
  const body = (
    <>
      <h3>{card.title}</h3>
      <span className="text-soft">{card.description}</span>
      <span className="small">{card.tags.join(', ')}</span>
    </>
  );
  return (
    <li>
      {href ? (
        <a href={href} target="_blank" rel="noreferrer" className="row">
          {body}
        </a>
      ) : (
        <div className="row">{body}</div>
      )}
    </li>
  );
}

export default function Projects() {
  const [origin, setOrigin] = useState<'all' | ListOrigin>('all');
  const [skill, setSkill] = useState<'all' | TagGroup>('all');
  const [showAll, setShowAll] = useState(false);

  const matches = list.filter(
    (item) =>
      (origin === 'all' || item.origin === origin) &&
      (skill === 'all' || getProjectCard(item.project).group === skill),
  );
  const rows = showAll ? matches : matches.slice(0, PREVIEW_ROWS);
  const openOrigin = (id: ListOrigin) => {
    setOrigin(id);
    setSkill('all');
    setShowAll(false);
  };
  const count = (id: ListOrigin) => list.filter((item) => item.origin === id).length;

  return (
    <>
      <header className="hero">
        <div className="hero-text">
          <h1>
            Everything <span className="hand">I've built.</span>
          </h1>
          <div>
            <p className="lead">
              AI agents, ML models, data pipelines and competition work. My own projects come first.
            </p>
            <p className="mt-3.5 opacity-85">
              One square is one project. Choose a group to jump to it.
            </p>
          </div>
        </div>
        <div className="counts [--cols:5]">
          <CountTile
            href="#work"
            count={selectedWork.length + (building ? 1 : 0)}
            label="Selected work"
            colour="#fff"
          />
          <CountTile
            href="#hackathons"
            count={hackathons.length}
            label="More hackathons"
            colour="var(--color-sky-light)"
          />
          {LIST_ORIGINS.map(({ id, label }, i) => (
            <CountTile
              key={id}
              href="#more"
              count={count(id)}
              label={label}
              colour={['var(--color-sky)', '#4a66c9', '#3a4f9f'][i]}
              onClick={() => openOrigin(id)}
            />
          ))}
        </div>
      </header>

      <section id="work" className="band" aria-labelledby="work-heading">
        <BandHead
          id="work-heading"
          kicker="Selected work"
          title={`${inWords(selectedWork.length)} questions, and what each one found`}
        >
          Each chart shows the project's <mark>main result</mark>, and “Not yet” says what it does
          not prove. The posters have the full story.
        </BandHead>
        <nav aria-label="Selected work" className="jump">
          {selectedWork.map((work) => (
            <a key={work.id} href={`#${work.id}`}>
              {work.short}
            </a>
          ))}
        </nav>
        <div>
          {selectedWork.slice(0, LEADS).map((work) => (
            <Work key={work.id} work={work} lead />
          ))}
        </div>
        <div className="work-grid">
          {selectedWork.slice(LEADS).map((work) => (
            <Work key={work.id} work={work} lead={false} />
          ))}
        </div>
      </section>

      {building && (
        <section className="band band-light" aria-labelledby="building-heading">
          <div className="split">
            <div>
              <p className="kicker">Building now</p>
              <h2 id="building-heading">Dinksight reads a pickleball match from video</h2>
              <p className="lead mt-5">
                {getProjectCard(building).description} Ball tracking and the bounce check are still
                being built.
              </p>
              <a
                href="/assets/posters/dinksight.jpg"
                target="_blank"
                rel="noreferrer"
                className="btn mt-6"
              >
                Open the poster
              </a>
            </div>
            <img
              src="/assets/posters/dinksight-thumb.webp"
              alt="Dinksight poster: your doubles match, turned into insights"
              width={1200}
              height={848}
              loading="lazy"
              className="w-full rounded-[20px]"
            />
          </div>
        </section>
      )}

      <section id="hackathons" className="band band-pale" aria-labelledby="hackathons-heading">
        <BandHead
          id="hackathons-heading"
          kicker="Hackathons"
          title={`${inWords(hackathons.length)} more builds from hackathons and events`}
        >
          FarmLens and Kiva Loan Funding Speed also began at hackathon events. They are in{' '}
          <a href="#work" className="link">
            selected work
          </a>
          .
        </BandHead>
        <ul className="cards">
          {hackathons.map((project) => (
            <HackathonCard key={project.title} project={project} />
          ))}
        </ul>
      </section>

      <section id="more" className="band" aria-labelledby="more-heading">
        <BandHead
          id="more-heading"
          kicker="Everything else"
          title={`${list.length} more, in one list you can filter`}
        >
          Kaggle competitions, other projects and coursework. Each row opens its{' '}
          <mark>code on GitHub</mark>.
        </BandHead>
        <div className="mb-6 flex flex-wrap gap-x-6 gap-y-3.5">
          <div>
            <p className="small mb-1.5">Where it comes from</p>
            <Segmented
              label="Where it comes from"
              options={ORIGIN_OPTIONS}
              value={origin}
              onChange={(id) => {
                setOrigin(id);
                setShowAll(false);
              }}
            />
          </div>
          <div>
            <p className="small mb-1.5">Kind of work</p>
            <Segmented
              label="Kind of work"
              options={SKILL_OPTIONS}
              value={skill}
              onChange={(id) => {
                setSkill(id);
                setShowAll(false);
              }}
            />
          </div>
        </div>
        <p className="mb-3 font-semibold" aria-live="polite">
          {matches.length} {matches.length === 1 ? 'project' : 'projects'}
        </p>
        <ul className="rows">
          {rows.map(({ project }) => (
            <ListRow key={project.title} project={project} />
          ))}
        </ul>
        {matches.length > rows.length && (
          <div className="mt-6">
            <button type="button" className="btn btn-quiet" onClick={() => setShowAll(true)}>
              Show all {matches.length}
            </button>
          </div>
        )}
      </section>
    </>
  );
}
