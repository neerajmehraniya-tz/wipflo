import { sty } from '../../lib/dc.js';

export default function TileDeliverable({ width = "16", height = "16", ...rest }) {
  return (
    <svg width={width} height={height} viewBox="0 0 16 16" fill="none" aria-hidden="true" {...rest}>
      <path d="M0 2.28571C0 1.02335 1.02335 0 2.28571 0H13.7143C14.9767 0 16 1.02335 16 2.28571V13.7143C16 14.9767 14.9767 16 13.7143 16H2.28571C1.02335 16 0 14.9767 0 13.7143V2.28571Z" fill="#0B84D9" />
      <path d="M2.4 4.6C2.4 4.27 2.67 4 3 4H9.2C9.53 4 9.8 4.27 9.8 4.6V6H11.7C11.88 6 12.05 6.08 12.17 6.22L13.47 7.8C13.56 7.91 13.6 8.04 13.6 8.18V10.4C13.6 10.73 13.33 11 13 11H12.5A1.55 1.55 0 0 0 9.4 11H6.6A1.55 1.55 0 0 0 3.5 11H3C2.67 11 2.4 10.73 2.4 10.4V4.6ZM9.8 7V8.4H12.4L11.3 7H9.8Z" fill="#F8FAFC" />
      <circle cx="5.05" cy="11.2" r="1.15" fill="#F8FAFC" />
      <circle cx="10.95" cy="11.2" r="1.15" fill="#F8FAFC" />
    </svg>
  );
}
