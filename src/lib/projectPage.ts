import { selectedWork } from '../data/selectedWork';
import type { Project } from '../data/resume';
import { getProjectCard } from './projectCards';
import { getPortfolioProjects, groupProjectsByOrigin } from './projects';

export type ListOrigin = 'kaggle' | 'other' | 'coursework';

/** Groups in the filterable list, in the order they appear. */
export const LIST_ORIGINS: { id: ListOrigin; label: string }[] = [
  { id: 'kaggle', label: 'Kaggle' },
  { id: 'other', label: 'Other projects' },
  { id: 'coursework', label: 'Coursework' },
];

/** The flagship project that has its own "Building now" band. */
const BUILDING = 'Dinksight';

/**
 * Sorts every project into one place on the Projects page: Selected work, the
 * "Building now" band, the hackathon cards or the filterable list. Self-initiated
 * work without a place above joins "Other projects", so nothing is dropped.
 */
export function getProjectPageGroups() {
  const all = getPortfolioProjects();
  const selected = new Set(selectedWork.map((work) => work.title));
  const building = all.find((project) => project.title === BUILDING);
  const rest = all.filter(
    (project) => project !== building && !selected.has(getProjectCard(project).title),
  );
  const { groups, playground } = groupProjectsByOrigin(rest);
  const byOrigin: Record<ListOrigin, Project[]> = {
    kaggle: [...groups.get('kaggle')!, ...playground],
    other: [...groups.get('personal')!, ...groups.get('other')!],
    coursework: groups.get('coursework')!,
  };
  return {
    all,
    building,
    hackathons: groups.get('hackathon')!,
    list: LIST_ORIGINS.flatMap(({ id }) =>
      byOrigin[id].map((project) => ({ origin: id, project })),
    ),
  };
}
