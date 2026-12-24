import { sty } from '../../lib/dc.js';

export default function IconOpenCalendar({ width = "16", height = "16", ...rest }) {
  return (
    <svg width={width} height={height} viewBox="0 0 256 256" aria-hidden="true" {...rest}>
      <path fill="currentColor" d="M208 32h-24v-8a8 8 0 0 0-16 0v8H88v-8a8 8 0 0 0-16 0v8H48a16 16 0 0 0-16 16v160a16 16 0 0 0 16 16h160a16 16 0 0 0 16-16V48a16 16 0 0 0-16-16M72 48v8a8 8 0 0 0 16 0v-8h80v8a8 8 0 0 0 16 0v-8h24v32H48V48Zm136 160H48V96h160z" />
    </svg>
  );
}
