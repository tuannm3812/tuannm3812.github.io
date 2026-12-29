import { motion } from 'motion/react';
import { resumeData } from '../data/resume';
import OrgLogo from '../components/OrgLogo';
import SectionHeading from '../components/SectionHeading';
import SketchIcon, { type SketchIconName } from '../components/artwork/SketchIcon';
import { EMPLOYER_LOGO } from '../data/orgLogos';

// Skill groups each get a Material icon. Since the clean redesign (13 Dec)
// colour no longer codes the group: chips are neutral grey, blue is the accent.
const SKILL_STYLE: Record<string, { icon: SketchIconName }> = {
  'Languages & Engineering': {
    icon: 'code',
  },
  'Data Platforms': {
    icon: 'database',
  },
  'Pipelines & Analytics': {
    icon: 'flow',
  },
  'Machine Learning': {
    icon: 'scatter',
  },
  'Production & MLOps': {
    icon: 'rocket',
  },
  'AI, LLMs & Agents': {
    icon: 'nodes',
  },
};

// The career in four stops. Years come from the roles and education in resume.ts.
const CAREER_PATH: {
  year: string;
  hand: string;
  title: string;
  org: string;
  icon: SketchIconName;
}[] = [
  { year: '2017', hand: 'Audit', title: 'Audit Automation', org: 'PwC', icon: 'ledger' },
  {
    year: '2020',
    hand: 'Strategy',
    title: 'AI for Business Clients',
    org: 'FPT',
    icon: 'compass',
  },
  { year: '2021', hand: 'Growth', title: 'ML & Insights Lead', org: 'Shopee', icon: 'growth' },
  { year: '2025', hand: 'AI', title: 'AI Builder', org: 'Sydney', icon: 'spark' },
];

function CareerPath() {
  return (
    <div className="relative">
      <svg
        viewBox="0 0 1000 40"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute left-[12%] top-[16px] hidden h-10 w-[76%] text-slate-300 md:block dark:text-slate-700"
      >
        <path d="M4 20 H 996" fill="none" stroke="currentColor" strokeWidth={1.5} />
      </svg>
      <ol className="relative grid gap-6 md:grid-cols-4 md:gap-4">
        {CAREER_PATH.map((stop, i) => (
          <motion.li
            key={stop.year}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
            className="flex items-center gap-4 md:flex-col md:text-center"
          >
            <span className="relative flex-shrink-0 rounded-[22px] bg-white p-1 dark:bg-[#0b0f19]">
              <SketchIcon name={stop.icon} size={64} variant="tile" />
            </span>
            <span className="space-y-1">
              <span className="block text-sm font-semibold text-brand dark:text-[#8aa8ff]">
                {stop.year} · {stop.hand}
              </span>
              <span className="block text-lg font-semibold tracking-[-0.01em]">{stop.title}</span>
              <span className="block text-sm text-slate-500 dark:text-slate-400">{stop.org}</span>
            </span>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

/** Highlights [[key terms]] and measured results (percentages, counts like 40+). */
function Highlighted({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[\[.*?\]\]|\d+(?:\.\d+)?%|\d+\+)/).map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold text-[#1f1f1f] dark:text-white">
            {part.replace(/^\[\[|\]\]$/g, '')}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

function splitRole(role: string) {
  const [title, team] = role.split(' · ');
  return { title, team };
}

export default function Experience() {
  return (
    <div className="max-w-5xl mx-auto space-y-28">
      {/* Page Header */}
      <div className="pt-16 md:pt-20">
        <div className="space-y-6">
          <h1 className="page-title">
            Where I've done <span className="hand-underline">the work.</span>
          </h1>
          <p className="lede max-w-2xl">
            Seven years across audit, AI consulting and ML insights, now building AI systems in
            Sydney.
          </p>
        </div>
      </div>

      {/* Work Experience */}
      <section className="space-y-14">
        <SectionHeading title="From audit to AI" />
        <CareerPath />

        <ol className="space-y-12">
          {resumeData.experience.map((exp, index) => {
            const { title, team } = splitRole(exp.role);
            return (
              <motion.li
                key={exp.company}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="grid gap-4 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-10"
              >
                <div className="flex items-center gap-4 md:flex-col md:items-start md:gap-3 md:pt-7">
                  <OrgLogo id={EMPLOYER_LOGO[exp.company]} size={44} framed={false} />
                  <p className="text-sm font-semibold tabular-nums text-slate-500 dark:text-slate-400">
                    {exp.period}
                  </p>
                </div>
                <div className="space-y-4 border-t border-slate-200 pt-6 dark:border-slate-800">
                  <div className="min-w-0 space-y-1">
                    <h3 className="text-2xl font-semibold leading-snug tracking-[-0.015em]">
                      {title}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {exp.company}
                      </span>
                      {team && <> · {team}</>} · {exp.location}
                    </p>
                  </div>
                  <ul className="grid gap-x-8 gap-y-2.5 md:grid-cols-2">
                    {exp.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-2.5 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1 w-1 flex-shrink-0 rounded-full bg-slate-400"
                        />
                        <span>
                          <Highlighted text={point} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </section>

      {/* Education */}
      <section className="space-y-10">
        <SectionHeading title="Education" />

        <ol className="space-y-12">
          {resumeData.education.map((edu, index) => (
            <motion.li
              key={edu.institution}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="grid gap-4 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-10"
            >
              <div className="flex items-center gap-4 md:flex-col md:items-start md:gap-3 md:pt-7">
                <OrgLogo id={EMPLOYER_LOGO[edu.institution]} size={44} framed={false} />
                <p className="text-sm font-semibold tabular-nums text-slate-500 dark:text-slate-400">
                  {edu.period}
                </p>
              </div>
              <div className="space-y-4 border-t border-slate-200 pt-6 dark:border-slate-800">
                <div className="min-w-0 space-y-1">
                  <h3 className="text-2xl font-semibold leading-snug tracking-[-0.015em]">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {edu.institution}
                    </span>{' '}
                    · {edu.location}
                  </p>
                </div>
                <ul className="grid gap-x-8 gap-y-2.5 md:grid-cols-2">
                  {edu.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-2.5 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1 w-1 flex-shrink-0 rounded-full bg-slate-400"
                      />
                      <span>
                        <Highlighted text={point} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.li>
          ))}
        </ol>
      </section>

      {/* Technical Skill Matrix */}
      <section className="space-y-10 pb-24">
        <SectionHeading title="Skills" />

        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {resumeData.technologyStack.map((stack, index) => {
            const style = SKILL_STYLE[stack.title] ?? SKILL_STYLE['Languages & Engineering'];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex flex-col justify-between border-t border-slate-200 pt-6 dark:border-slate-800"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-4">
                    <SketchIcon name={style.icon} size={48} variant="tile" />
                    <h3 className="text-lg font-semibold leading-tight tracking-[-0.01em]">
                      {stack.title}
                    </h3>
                  </div>
                  <p className="text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed">
                    {stack.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {stack.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
