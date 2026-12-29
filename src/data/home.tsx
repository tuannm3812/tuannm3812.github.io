import React from 'react';
import SketchIcon from '../components/artwork/SketchIcon';

export interface WorkingStyle {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

export const workingStyle: WorkingStyle[] = [
  {
    icon: <SketchIcon name="database" size={56} variant="tile" />,
    title: 'Start with the data contract',
    desc: 'I define the source, schema, validation, and review path before chasing model complexity.',
  },
  {
    icon: <SketchIcon name="package" size={56} variant="tile" />,
    title: 'Ship a usable workflow',
    desc: 'The strongest project evidence is runnable: APIs, dashboards, tests, demos, and documented trade-offs.',
  },
  {
    icon: <SketchIcon name="eye" size={56} variant="tile" />,
    title: 'Make decisions explainable',
    desc: 'I keep retrieval, metrics, diagnostics, and business context visible so reviewers can trust the result.',
  },
];
