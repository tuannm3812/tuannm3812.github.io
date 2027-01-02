import { useEffect, useRef, useState } from 'react';
import type { SelectedWork } from '../data/selectedWork';

/** The full poster over the page. Click the poster to zoom in, then scroll or drag. */
export default function PosterViewer({
  work,
  onClose,
}: {
  work: SelectedWork;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoomed, setZoomed] = useState(false);
  const image = work.poster.replace(/\.pdf$/, '.jpg');

  useEffect(() => {
    dialog.current?.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, []);

  return (
    <dialog ref={dialog} className="viewer" aria-label={`${work.title} poster`} onClose={onClose}>
      <div className="viewer-bar">
        <b>{work.title}</b>
        <button type="button" className="btn btn-quiet" onClick={() => setZoomed(!zoomed)}>
          {zoomed ? 'Fit to screen' : 'Zoom in'}
        </button>
        <button type="button" className="btn" onClick={() => dialog.current?.close()}>
          Close
        </button>
      </div>
      <div className={zoomed ? 'viewer-page is-zoomed' : 'viewer-page'}>
        <img src={image} alt={work.alt} onClick={() => setZoomed(!zoomed)} />
      </div>
    </dialog>
  );
}
