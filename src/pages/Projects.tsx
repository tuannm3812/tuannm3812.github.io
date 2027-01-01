import { useState } from 'react';
import BandHead from '../components/BandHead';
import KeyTerms from '../components/KeyTerms';
import Segmented from '../components/Segmented';
import { RetryLoopDrawing } from '../components/artwork/drawings';
import PosterViewer from '../components/PosterViewer';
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

/** One project: its poster, and the finding as the heading. */
function Work({ work, onOpen }: { work: SelectedWork; onOpen: () => void }) {
  return (
    <article id={work.id} className="work">
      <button
        type="button"
        onClick={onOpen}
        className="poster"
        aria-label={`Open the ${work.title} poster at full size`}
      >
        <img
          src={work.thumb}
          srcSet={`${work.thumb} 1200w, ${work.thumb.replace('-thumb', '-large')} 1600w`}
          sizes="(max-width: 900px) 92vw, 760px"
          alt={work.alt}
          width={1200}
          height={848}
          loading="lazy"
        />
      </button>
      <div>
        <p className="work-name">
          <b>{work.title}</b>
          <span>{work.label}</span>
        </p>
        <h3>{work.subtitle}</h3>
        <WorkFacts work={work} />
        <p className="small mt-3">
          My role: {work.role}. {work.stack.join(', ')}
        </p>
        <WorkLinks work={work} />
        <WorkCredit credit={work.credit} />
      </div>
    </article>
  );
}

/** Posters moving slowly across the opening band. Each one jumps to its project.
 *  The second copy only closes the loop, so it is hidden from screen readers. */
function PosterStrip() {
  const posters = (copy: boolean) => (
    <div className="strip-set" aria-hidden={copy || undefined}>
      {selectedWork.map((work) => (
        <a key={work.id} href={`#${work.id}`} tabIndex={copy ? -1 : undefined}>
          <img src={work.thumb} alt="" width={1200} height={848} />
          <span>{work.title}</span>
        </a>
      ))}
    </div>
  );
  return (
    <nav className="strip" aria-label="Selected work">
      <div className="strip-track">
        {posters(false)}
        {posters(true)}
      </div>
    </nav>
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
  const [open, setOpen] = useState<SelectedWork | null>(null);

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
            Work you can <span className="hand">check.</span>
          </h1>
          <div>
            <p className="lead">
              {inWords(selectedWork.length)} projects in AI agents, machine learning and data
              engineering. Each one starts with a question and shows what the evidence says, even
              when the answer is no.
            </p>
            <p className="band-deep mt-4 flex flex-wrap gap-x-5 gap-y-1">
              <a href="#hackathons" className="link">
                {hackathons.length} more hackathon builds
              </a>
              {LIST_ORIGINS.map(({ id }) => (
                <a key={id} href="#more" className="link" onClick={() => openOrigin(id)}>
                  {count(id)} {{ kaggle: 'Kaggle', other: 'other', coursework: 'coursework' }[id]}{' '}
                  projects
                </a>
              ))}
            </p>
          </div>
        </div>
        <PosterStrip />
      </header>

      <section id="work" className="band" aria-labelledby="work-heading">
        <BandHead
          id="work-heading"
          kicker="Selected work"
          title="One question each, answered on one poster"
        >
          Each poster comes with a short version. <mark>Click a poster</mark> to open it at full
          size and zoom in.
        </BandHead>
        <div>
          {selectedWork.map((work) => (
            <Work key={work.id} work={work} onOpen={() => setOpen(work)} />
          ))}
        </div>
      </section>
      {open && <PosterViewer work={open} onClose={() => setOpen(null)} />}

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
