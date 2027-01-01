import BandHead from '../components/BandHead';
import KeyTerms from '../components/KeyTerms';
import OrgLogo from '../components/OrgLogo';
import { EMPLOYER_LOGO } from '../data/orgLogos';
import { resumeData } from '../data/resume';
import { careerMonths } from '../lib/careerMonths';

const CAREER = careerMonths(resumeData.experience);
const SQUARE_COLOURS = ['#4a66c9', 'var(--color-sky)', 'var(--color-sky-light)', '#fff'];

const anchor = (company: string) => company.toLowerCase().replace(/[^a-z]+/g, '-');

function Entry({
  id,
  logo,
  period,
  title,
  place,
  points,
}: {
  id?: string;
  logo?: string;
  period: string;
  title: string;
  place: string;
  points: string[];
}) {
  return (
    <li id={id} className="role">
      <div className="flex flex-row-reverse items-center justify-end gap-4 md:flex-col md:items-start md:justify-start">
        <p className="font-semibold">{period}</p>
        <OrgLogo id={logo} size={48} />
      </div>
      <div>
        <h3 className="max-w-[36ch] text-[26px] leading-[1.15] tracking-[-0.015em]">{title}</h3>
        <p className="mt-1.5 text-soft">{place}</p>
        <ul>
          {points.map((point) => (
            <li key={point}>
              <KeyTerms text={point} />
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export default function Experience() {
  return (
    <>
      <header className="hero">
        <div className="hero-text">
          <h1>
            Where I've done <span className="hand">the work.</span>
          </h1>
          <div>
            <p className="lead">
              Seven years across audit, AI consulting and ML insights, now building AI systems in
              Sydney.
            </p>
            <p className="mt-3.5 opacity-85">
              One square is one month. Choose a role to jump to it.
            </p>
          </div>
        </div>
        <div className="counts [--cols:4]">
          {CAREER.map(({ role, months }, i) => (
            <a key={role.company} href={`#${anchor(role.company)}`}>
              <span
                className="squares"
                aria-hidden="true"
                style={{ '--c': SQUARE_COLOURS[i] } as React.CSSProperties}
              >
                {Array.from({ length: months }, (_, n) => (
                  <i key={n} />
                ))}
              </span>
              <b>{role.period.split(' ')[1]}</b>
              <span>
                {role.company === 'Independent' ? 'AI Builder, Sydney' : role.company}, {months}{' '}
                months
              </span>
            </a>
          ))}
        </div>
      </header>

      <section className="band" aria-labelledby="work-heading">
        <BandHead
          id="work-heading"
          kicker="Work"
          title="From checking the data to building with it"
        >
          I started in audit, moved into AI consulting, led an insights team, and now build the
          systems myself. Results and key skills are <mark>marked in blue</mark>.
        </BandHead>
        <ol className="roles">
          {resumeData.experience.map((exp) => {
            const [title, team] = exp.role.split(' · ');
            return (
              <Entry
                key={exp.company}
                id={anchor(exp.company)}
                logo={EMPLOYER_LOGO[exp.company]}
                period={exp.period}
                title={title}
                place={[exp.company, team, exp.location].filter(Boolean).join(' · ')}
                points={exp.points}
              />
            );
          })}
        </ol>
      </section>

      <section className="band band-light" aria-labelledby="education-heading">
        <BandHead
          id="education-heading"
          kicker="Education"
          title="Economics first, then data science"
        >
          Two degrees, both with High Distinction: one in how businesses work, one in how to build
          with data.
        </BandHead>
        <ol className="roles">
          {resumeData.education.map((edu) => (
            <Entry
              key={edu.institution}
              logo={EMPLOYER_LOGO[edu.institution]}
              period={edu.period}
              title={edu.degree}
              place={`${edu.institution} · ${edu.location}`}
              points={edu.points}
            />
          ))}
        </ol>
      </section>

      <section className="band band-pale" aria-labelledby="skills-heading">
        <BandHead
          id="skills-heading"
          kicker="Skills"
          title="The tools I use, from raw data to a live product"
        >
          Six groups, each with what I use it for and the tools I reach for first.
        </BandHead>
        <ul className="cards">
          {resumeData.technologyStack.map((stack) => (
            <li key={stack.title} className="card">
              <h3>{stack.title}</h3>
              <p className="mt-1.5">{stack.description}</p>
              <p className="small mt-auto pt-4 font-medium">{stack.tools.join(', ')}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
