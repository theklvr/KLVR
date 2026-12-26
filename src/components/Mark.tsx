/* KLVR's own K, taken from public/logo.svg. */
export const Mark = ({ className = "" }: { className?: string }) => (
  <svg className={`mark ${className}`} viewBox="145 140 225 232" aria-hidden="true">
    <path d="M145 140H185V250L145 285ZM145 295L185 260V372H145ZM185 240L310 140H365L225 252ZM225 260L370 372H315L185 272Z" />
  </svg>
);
