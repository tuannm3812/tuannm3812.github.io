const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** 'Aug 2017 – Dec 2020' -> the months since year 0 of its first month. */
function startMonth(period: string): number {
  const [month, year] = period.split(' ');
  return Number(year) * 12 + MONTHS.indexOf(month);
}

/**
 * Months spent in each role, oldest first. A month shared by two roles counts
 * for the newer one, so the squares add up to the real length of the career.
 * The current role counts up to and including this month.
 */
export function careerMonths<T extends { period: string }>(newestFirst: T[], today = new Date()) {
  const roles = [...newestFirst].reverse();
  const thisMonth = today.getFullYear() * 12 + today.getMonth();
  return roles.map((role, i) => {
    const end = i + 1 < roles.length ? startMonth(roles[i + 1].period) : thisMonth + 1;
    return { role, months: end - startMonth(role.period) };
  });
}
