import { sty } from '../../lib/dc.js';

export default function IconDirectLinks({ width = "15", height = "15", ...rest }) {
  return (
    <svg width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
      <rect x="3" y="4" width="8" height="6" rx="1.5" />
      <rect x="13" y="14" width="8" height="6" rx="1.5" />
      <path d="M7 10v4a3 3 0 0 0 3 3h3" />
    </svg>
  );
}
