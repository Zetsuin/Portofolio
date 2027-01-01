export function TriangleIcon({ size = 40, color = 'var(--cyan)', className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="29" fill="#050505" stroke="#FFFFFF" strokeWidth="5" />
      <polygon points="32,14 49,45 15,45" fill="none" stroke={color} strokeWidth="5" strokeLinejoin="miter" />
    </svg>
  );
}

export function SquareIcon({ size = 40, color = 'var(--pink)', className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="29" fill="#050505" stroke="#FFFFFF" strokeWidth="5" />
      <rect x="19" y="19" width="26" height="26" fill="none" stroke={color} strokeWidth="5" />
    </svg>
  );
}

export function CircleIcon({ size = 40, color = 'var(--red)', className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="29" fill="#050505" stroke="#FFFFFF" strokeWidth="5" />
      <circle cx="32" cy="32" r="13" fill="none" stroke={color} strokeWidth="5" />
    </svg>
  );
}

export function CrossIcon({ size = 40, color = 'var(--blue)', className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="29" fill="#050505" stroke="#FFFFFF" strokeWidth="5" />
      <line x1="20" y1="20" x2="44" y2="44" stroke={color} strokeWidth="5" strokeLinecap="square" />
      <line x1="44" y1="20" x2="20" y2="44" stroke={color} strokeWidth="5" strokeLinecap="square" />
    </svg>
  );
}
