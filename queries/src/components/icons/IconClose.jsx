import { sty } from '../../lib/dc.js';

export default function IconClose({ width = "18", height = "18", ...rest }) {
  return (
    <svg width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}
