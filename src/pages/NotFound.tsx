import React from 'react';
import { Link } from 'react-router-dom';

interface NotFoundProps {
  eyebrow?: string;
  message?: string;
  backTo?: string;
  backLabel?: string;
}

export default function NotFound({
  eyebrow = '404',
  message = "That page doesn't exist. It may have moved, or the link may be mistyped.",
  backTo = '/',
  backLabel = 'Back to home',
}: NotFoundProps) {
  return (
    <header className="band band-deep">
      <div>
        <p className="kicker">{eyebrow}</p>
        <h1>Page not found</h1>
        <p className="lead mt-5">{message}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to={backTo} className="btn">
            {backLabel}
          </Link>
          <Link to="/projects" className="btn btn-quiet">
            View projects
          </Link>
        </div>
      </div>
    </header>
  );
}
