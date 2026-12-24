import { sty } from '../../lib/dc.js';

export default function IconQueryActions({ width = "18", height = "18", ...rest }) {
  return (
    <svg width={width} height={height} viewBox="0 0 256 256" fill="none" aria-hidden="true" {...rest}>
      <path fill="currentColor" d="M140 128a12 12 0 1 1-12-12a12 12 0 0 1 12 12m56-12a12 12 0 1 0 12 12a12 12 0 0 0-12-12m-136 0a12 12 0 1 0 12 12a12 12 0 0 0-12-12" />
    </svg>
  );
}
