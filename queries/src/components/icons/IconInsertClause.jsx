import { sty } from '../../lib/dc.js';

export default function IconInsertClause({ width = "16", height = "16", ...rest }) {
  return (
    <svg width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}
