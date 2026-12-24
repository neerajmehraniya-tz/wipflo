import { sty } from '../../lib/dc.js';

export default function IconCheck({ width = "14", height = "14", ...rest }) {
  return (
    <svg width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
      <path d="m5 12 5 5 9-10" />
    </svg>
  );
}
