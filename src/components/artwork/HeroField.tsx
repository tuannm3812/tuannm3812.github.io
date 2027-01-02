import { useEffect, useRef, useState } from 'react';
import { startHeroAnimation, type HeroAnimation } from './heroScenes';

/** The wide opening drawing on Home. It loops; a click or Enter pauses it. */
export default function HeroField() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const animation = useRef<HeroAnimation | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!canvas.current) return;
    animation.current = startHeroAnimation(canvas.current);
    return () => animation.current?.destroy();
  }, []);

  useEffect(() => animation.current?.setPaused(paused), [paused]);

  return (
    <button
      type="button"
      className="hero-field"
      aria-label={paused ? 'Play the animation' : 'Pause the animation'}
      onClick={() => setPaused(!paused)}
    >
      <canvas
        ref={canvas}
        role="img"
        aria-label="Scattered squares become a table, a bar chart, a network of agents, and then one line that ends in an amber dot"
      />
    </button>
  );
}
