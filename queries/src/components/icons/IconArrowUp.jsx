import { sty } from '../../lib/dc.js';

export default function IconArrowUp({ width = "13", height = "13", ...rest }) {
  return (
    <svg width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
      <path d="M12 19V5M6 11l6-6 6 6" />
    </svg>
  );
}
