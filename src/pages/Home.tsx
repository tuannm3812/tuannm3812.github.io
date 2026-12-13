import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { resumeData } from '../data/resume';
import { workingStyle } from '../data/home';
import { selectedWork } from '../data/selectedWork';

// Home (clean redesign, 13 Dec 2026): a full-width hero, one wide photo, three
// poster cards, three habits and a plain closing line. Large medium-weight type
// and white space do the work; colour comes from the posters. The interactive
// poster gallery moved to the Projects page. Only the hero fades in, once, on
// load: nothing waits for a scroll to appear (docs/12, Motion).

const HOME_WORK = selectedWork.slice(0, 3);

export default function Home() {
  return (
    <div className="space-y-28 md:space-y-36">
      <section className="pt-16 md:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="space-y-8"
        >
          <p className="text-[15px] text-slate-500 dark:text-slate-400">
            AI Builder · ML Engineer · AI Consultant
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            {resumeData.location}
          </p>
          <h1 className="display-title max-w-5xl">
            Reliable AI systems from <span className="hand-underline">messy data.</span>
          </h1>
          <p className="lede max-w-2xl">
            I'm Mike. I help teams turn scattered data into AI products, models and dashboards that
            people can inspect, trust and act on, from first prototype to handover.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link to="/projects" className="btn-primary group">
              View projects
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link to="/contact" className="btn-secondary">
              Get in touch
            </Link>
          </div>
        </motion.div>

        <motion.figure
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.6 }}
          className="m-0 mt-16 md:mt-20"
        >
          <picture>
            <source srcSet="/assets/tuan-profile-warm.webp" type="image/webp" />
            <img
              src="/assets/tuan-profile-warm.jpg"
              alt="Tuan Nguyen looking across the water toward the Sydney skyline"
              width={1200}
              height={1600}
              fetchPriority="high"
              className="aspect-[4/3] w-full rounded-[28px] object-cover object-[45%_72%] brightness-[1.04] sm:aspect-[2/1]"
            />
          </picture>
          <figcaption className="mt-4 text-sm text-slate-500 dark:text-slate-400">
            Sydney, NSW
          </figcaption>
        </motion.figure>
      </section>

      <section className="space-y-12" aria-labelledby="selected-work-heading">
        <SectionHeading
          id="selected-work-heading"
          title="Selected work"
          aside={
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 font-semibold text-brand hover:underline dark:text-[#8aa8ff]"
            >
              All projects
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          }
        />
        <ul className="grid gap-x-8 gap-y-14 md:grid-cols-3">
          {HOME_WORK.map((work) => (
            <li key={work.id} className="group">
              <a
                href={work.poster}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open the full poster for ${work.title}`}
                className="media-mat block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50"
              >
                <img
                  src={work.thumb}
                  alt={work.alt}
                  width={1200}
                  height={848}
                  loading="lazy"
                  className="aspect-[16/10] w-full rounded-md object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </a>
              <p className="mt-5 text-sm text-slate-500 dark:text-slate-400">{work.label}</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-[-0.015em]">{work.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                {work.subtitle}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-12" aria-labelledby="how-i-work-heading">
        <SectionHeading title="How I work" id="how-i-work-heading" />
        <ol className="grid gap-10 border-t border-slate-200 md:grid-cols-3 md:gap-8 dark:border-slate-800">
          {workingStyle.map((item, i) => (
            <li key={item.title} className="pt-8">
              <div className="flex items-center justify-between">
                {item.icon}
                <span className="text-sm font-semibold tabular-nums text-brand dark:text-[#8aa8ff]">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="mt-6 text-2xl font-semibold tracking-[-0.015em]">{item.title}</h3>
              <p className="mt-3 max-w-sm text-base leading-relaxed text-slate-600 dark:text-slate-400">
                {item.desc}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="closing-heading" className="space-y-8 pb-8">
        <h2 id="closing-heading" className="section-title max-w-4xl md:text-7xl">
          Have a messy data question? Let's talk.
        </h2>
        <p className="lede">Open to applied AI and ML engineering roles in Sydney.</p>
        <div className="flex flex-wrap gap-3">
          <Link to="/contact" className="btn-primary group">
            Get in touch
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link to="/experience" className="btn-secondary">
            See experience
          </Link>
        </div>
      </section>
    </div>
  );
}
