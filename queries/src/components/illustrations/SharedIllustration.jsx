import { sty } from '../../lib/dc.js';

export default function SharedIllustration({ width = 240, height = 180, ...rest }) {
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
      <g transform="translate(0 -4)">
        <g transform="matrix(.866 .5 -.866 .5 0 0)">
          <rect x="-44" y="8" width="38" height="32" rx="6" fill="#F6F7F9" stroke="#C3C9D3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          <rect x="-39" y="13.5" width="11" height="5" rx="2.5" fill="#FFFFFF" stroke="#C3C9D3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          <rect x="-25" y="13.5" width="14" height="5" rx="2.5" fill="#FFFFFF" stroke="#C3C9D3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          <rect x="-39" y="21.5" width="11" height="5" rx="2.5" fill="#FFFFFF" stroke="#C3C9D3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          <rect x="-25" y="21.5" width="14" height="5" rx="2.5" fill="#FFFFFF" stroke="#C3C9D3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          <rect x="-39" y="29.5" width="11" height="5" rx="2.5" fill="#FFFFFF" stroke="#C3C9D3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          <rect x="-25" y="29.5" width="14" height="5" rx="2.5" fill="#FFFFFF" stroke="#C3C9D3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </g>
      </g>
      <g className="ghost">
        <g transform="translate(0 -6)">
          <g transform="matrix(.866 .5 -.866 .5 0 0)">
            <rect x="10" y="-30" width="38" height="32" rx="6" fill="none" stroke="#C3C9D3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" strokeDasharray="3 3" />
          </g>
        </g>
      </g>
      <g className="float">
        <g transform="translate(0 -16)">
          <g transform="matrix(.866 .5 -.866 .5 0 0)">
            <rect x="10" y="-30" width="38" height="32" rx="6" fill="#FFFFFF" stroke="#C3C9D3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            <rect x="15" y="-24.5" width="11" height="5" rx="2.5" fill="#FFFFFF" stroke="#C3C9D3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            <rect x="29" y="-24.5" width="14" height="5" rx="2.5" fill="#FFFFFF" stroke="#C3C9D3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            <rect x="15" y="-16.5" width="11" height="5" rx="2.5" fill="#FFFFFF" stroke="#C3C9D3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            <rect x="29" y="-16.5" width="14" height="5" rx="2.5" fill="#EAF0FF" stroke="#0050FF" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            <rect x="15" y="-8.5" width="11" height="5" rx="2.5" fill="#FFFFFF" stroke="#C3C9D3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            <rect x="29" y="-8.5" width="14" height="5" rx="2.5" fill="#FFFFFF" stroke="#C3C9D3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </g>
        </g>
      </g>
      <path d="M-40 -14 Q -6 -58 28 -22" stroke="#0050FF" strokeWidth="1.2" strokeLinecap="round" strokeDasharray="3 3" fill="none" />
      <path d="M21.5 -22.5 L28 -22 L27.6 -28.4" stroke="#0050FF" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}
