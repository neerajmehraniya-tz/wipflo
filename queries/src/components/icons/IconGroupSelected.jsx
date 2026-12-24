import { sty } from '../../lib/dc.js';

export default function IconGroupSelected({ width = "16", height = "16", ...rest }) {
  return (
    <svg width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
      <path d="M8 4H5v16h3" />
      <path d="M11 8h9M11 12h9M11 16h9" />
    </svg>
  );
}
