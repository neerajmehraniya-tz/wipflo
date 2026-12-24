import { sty } from '../../lib/dc.js';

export default function QueriesIllustration({ width = 240, height = 180, ...rest }) {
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
      <g transform="scale(1.0)">
        <g className="ghost">
          <g transform="translate(0 -6)">
            <g transform="matrix(.866 .5 -.866 .5 0 0)">
              <rect x="-36" y="-28" width="72" height="56" rx="8" fill="none" stroke="#C3C9D3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" strokeDasharray="3 3" />
            </g>
          </g>
          <g transform="translate(0 -12)">
            <g transform="matrix(.866 .5 -.866 .5 0 0)">
              <rect x="-36" y="-28" width="72" height="56" rx="8" fill="none" stroke="#C3C9D3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" strokeDasharray="3 3" />
            </g>
          </g>
        </g>
        <g className="float">
          <g transform="translate(0 -4)">
            <g transform="matrix(.866 .5 -.866 .5 0 0)">
              <rect x="-36" y="-28" width="72" height="56" rx="8" fill="#F6F7F9" stroke="#C3C9D3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            </g>
          </g>
          <g transform="translate(0 -7)">
            <g transform="matrix(.866 .5 -.866 .5 0 0)">
              <rect x="-36" y="-28" width="72" height="56" rx="8" fill="#FFFFFF" stroke="#C3C9D3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
              <rect x="-30" y="-18" width="20" height="7" rx="3.5" fill="#FFFFFF" stroke="#C3C9D3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
              <rect x="-7" y="-18" width="8" height="7" rx="3.5" fill="#FFFFFF" stroke="#C3C9D3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
              <rect x="4" y="-18" width="24" height="7" rx="3.5" fill="#FFFFFF" stroke="#C3C9D3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
              <g className="hl1">
                <rect x="-30" y="-4" width="20" height="7" rx="3.5" fill="#FFFFFF" stroke="#C3C9D3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                <rect x="-7" y="-4" width="8" height="7" rx="3.5" fill="#FFFFFF" stroke="#C3C9D3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                <rect x="4" y="-4" width="24" height="7" rx="3.5" fill="#EAF0FF" stroke="#0050FF" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
              </g>
              <rect x="-30" y="10" width="20" height="7" rx="3.5" fill="#FFFFFF" stroke="#C3C9D3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
              <rect x="-7" y="10" width="8" height="7" rx="3.5" fill="#FFFFFF" stroke="#C3C9D3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
              <rect x="4" y="10" width="24" height="7" rx="3.5" fill="#FFFFFF" stroke="#C3C9D3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}
