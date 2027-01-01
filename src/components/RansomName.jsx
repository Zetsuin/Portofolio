import { useEffect, useRef } from 'react';
import { drawRansom } from '../lib/ransom';

export default function RansomName({ text, size = 120, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    let alive = true;
    const render = () => {
      if (alive && ref.current) {
        drawRansom(ref.current, text, { size, font: 'Anton' });
      }
    };
    if (document.fonts?.load) {
      document.fonts.load(`${size}px Anton`).then(render);
    } else {
      render();
    }
    return () => {
      alive = false;
    };
  }, [text, size]);

  const o = '#fff';
  return (
    <canvas
      ref={ref}
      role="img"
      aria-label={text}
      className={className}
      style={{
        maxWidth: '100%',
        height: 'auto',
        display: 'block',
        filter: `drop-shadow(4px 0 ${o}) drop-shadow(-4px 0 ${o}) drop-shadow(0 4px ${o}) drop-shadow(0 -4px ${o})`,
      }}
    />
  );
}
