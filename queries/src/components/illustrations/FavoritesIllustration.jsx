import { sty } from '../../lib/dc.js';

export default function FavoritesIllustration({ width = 240, height = 180, ...rest }) {
  return (
    <svg className="isoS" width={width} height={height} viewBox="-100 -88 200 150" fill="none" aria-hidden="true" {...rest}>
      <g transform="translate(0 6)">
        <g transform="matrix(.866 .5 -.866 .5 0 0)">
          <rect x="-58" y="-58" width="116" height="116" rx="14" fill="#FFFFFF" stroke="#C3C9D3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </g>
      </g>
      <g transform="matrix(.866 .5 -.866 .5 0 0)">
        <rect x="-58" y="-58" width="116" height="116" rx="14" fill="#FFFFFF" stroke="#C3C9D3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </g>
      <g transform="scale(1.75) translate(0 4)">
        <path d="M-16 0v-6a16 9 0 0 0 32 0v6a16 9 0 0 1 -32 0z" fill="#FFFFFF" stroke="#C3C9D3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        <ellipse cx="0" cy="-6" rx="16" ry="9" fill="#FFFFFF" stroke="#C3C9D3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        <g className="float">
          <g transform="translate(1.73 -15.00) matrix(.866 .5 0 1 0 0)">
            <path d="M0 -30L5.3 -19.3L17.1 -17.6L8.6 -9.3L10.6 2.4L0 -3.2L-10.6 2.4L-8.6 -9.3L-17.1 -17.6L-5.3 -19.3Z" fill="#EEF0F3" stroke="#C3C9D3" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </g>
          <g transform="translate(-1.73 -13.00) matrix(.866 .5 0 1 0 0)">
            <path d="M0 -30L5.3 -19.3L17.1 -17.6L8.6 -9.3L10.6 2.4L0 -3.2L-10.6 2.4L-8.6 -9.3L-17.1 -17.6L-5.3 -19.3Z" fill="#EAF0FF" stroke="#0050FF" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </g>
        </g>
        <g className="spark">
          <g transform="translate(0.00 -14.00) matrix(.866 .5 0 1 0 0)">
            <circle cx="-22" cy="-30" r="1.6" fill="#0050FF" stroke="#0050FF" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            <circle cx="20" cy="-34" r="1.2" fill="#0050FF" stroke="#0050FF" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            <circle cx="22" cy="-14" r="1.4" fill="#0050FF" stroke="#0050FF" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </g>
        </g>
      </g>
    </svg>
  );
}
