import { describe, expect, it } from 'vitest';
import { resumeData } from '../data/resume';
import { careerMonths } from './careerMonths';

describe('careerMonths', () => {
  it('counts each month once, oldest role first', () => {
    const roles = [{ period: 'Mar 2021 – Present' }, { period: 'Nov 2020 – Mar 2021' }];
    expect(careerMonths(roles, new Date(2021, 4, 15)).map((r) => r.months)).toEqual([4, 3]);
  });

  it('adds up to every month from the first role until today', () => {
    const months = careerMonths(resumeData.experience, new Date(2027, 0, 1)).map((r) => r.months);
    expect(months.every((n) => n > 0)).toBe(true);
    // Aug 2017 to Jan 2027, both included.
    expect(months.reduce((a, b) => a + b)).toBe(114);
  });
});
