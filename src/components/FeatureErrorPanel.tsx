import React from 'react';

export interface FeatureErrorPanelProps {
  title: string;
  detail: string;
  cta?: string;
  onRetry?: () => void;
}

export default function FeatureErrorPanel({ title, detail, cta, onRetry }: FeatureErrorPanelProps) {
  return (
    <div role="alert" className="rounded-[20px] border-2 border-red-700 bg-white p-6">
      <h3 className="text-red-700">{title}</h3>
      <p className="mt-1.5">{detail}</p>
      {onRetry && cta ? (
        <button type="button" onClick={onRetry} className="btn mt-4">
          {cta}
        </button>
      ) : null}
    </div>
  );
}
