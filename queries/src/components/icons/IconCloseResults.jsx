import { sty } from '../../lib/dc.js';

export default function IconCloseResults({ width = "15", height = "15", ...rest }) {
  return (
    <svg width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}
