import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import FindingChart from '../components/artwork/findings';
import { selectedWork } from './selectedWork';

describe('selected work charts', () => {
  it('draws a labelled chart for every selected project', () => {
    for (const { id } of selectedWork) {
      const html = renderToStaticMarkup(createElement(FindingChart, { id }));
      expect(html, id).toMatch(/role="img" aria-label="[^"]{40,}"/);
      expect(html, id).toContain('<figcaption>');
    }
  });
});
