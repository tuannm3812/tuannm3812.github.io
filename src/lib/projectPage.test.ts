import { describe, expect, it } from 'vitest';
import { selectedWork } from '../data/selectedWork';
import { getProjectCard } from './projectCards';
import { getProjectPageGroups } from './projectPage';

describe('getProjectPageGroups', () => {
  const { all, building, hackathons, list } = getProjectPageGroups();

  it('gives every project exactly one place on the page', () => {
    const shown = [
      ...selectedWork.map((work) => work.title),
      ...(building ? [getProjectCard(building).title] : []),
      ...hackathons.map((project) => getProjectCard(project).title),
      ...list.map(({ project }) => getProjectCard(project).title),
    ];
    expect(new Set(shown).size).toBe(shown.length);
    expect([...shown].sort()).toEqual(all.map((project) => getProjectCard(project).title).sort());
  });

  it('keeps Dinksight in its own band and off the list', () => {
    expect(building?.title).toBe('Dinksight');
    expect(list.some(({ project }) => project.title === 'Dinksight')).toBe(false);
  });
});
