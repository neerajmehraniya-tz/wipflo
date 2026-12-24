import { sty } from '../../lib/dc.js';

export default function IconHold({ width = "16", height = "16", ...rest }) {
  return (
    <svg width={width} height={height} viewBox="0 0 256 256" fill="none" aria-hidden="true" {...rest}>
      <path fill="currentColor" d="M200 32h-40a16 16 0 0 0-16 16v160a16 16 0 0 0 16 16h40a16 16 0 0 0 16-16V48a16 16 0 0 0-16-16m0 176h-40V48h40ZM96 32H56a16 16 0 0 0-16 16v160a16 16 0 0 0 16 16h40a16 16 0 0 0 16-16V48a16 16 0 0 0-16-16m0 176H56V48h40Z" />
    </svg>
  );
}
