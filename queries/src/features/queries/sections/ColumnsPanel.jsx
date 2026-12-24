import { Fragment } from 'react';
import { s, sty } from '../../../lib/dc.js';
import { IconSearch } from '../../../components/icons';
import { Button, IconButton } from '../../../components/ui';

/** Columns Panel section of the Queries page. Receives the page view-model (`vm`) from useQueriesPage(). */
export default function ColumnsPanel({ vm }) {
  return (
    <>
      <div className="menu pop" style={sty("top:40px;right:0;width:330px")}>
        <div className="mh" style={sty("display:flex;justify-content:space-between;text-transform:none;letter-spacing:0;font-size:13px;color:var(--tx)")}>
          <span style={sty("font-weight:700")}>
            {"Columns"}
          </span>
          <span style={sty("font-weight:500;color:var(--tx3)")}>
            {`${s(vm.colsLabel)}`}
          </span>
        </div>
        <label className="msearch">
          <IconSearch />
          <span className="sr">
            {"Find a column"}
          </span>
          <input type="text" placeholder="Find a column…" value={vm.colsQ} onChange={vm.onColsQ} />
        </label>
        <div className="mrow">
          <Button size="sm" onClick={vm.showAllCols}>
            {"Show all"}
          </Button>
          <Button size="sm" onClick={vm.hideAllCols}>
            {"Hide all"}
          </Button>
          <Button size="sm" onClick={vm.resetCols}>
            {"Reset order"}
          </Button>
          {vm.widthsChanged && (<>
            <Button size="sm" onClick={vm.resetWidths}>
              {"Reset widths"}
            </Button>
          </>)}
        </div>
        <div className="mlist" style={sty("max-height:330px")}>
          {vm.hasVis && (<>
            <div className="mh">
              {`${s(vm.visLabel)}`}
            </div>
          </>)}
          {(vm.visOpts||[]).map((o,i0)=>(<Fragment key={i0}>
            <div className="ci">
              <span className="lb">
                {`${s(o?.label)}`}
              </span>
              <IconButton aria-label={`Move ${s(o?.label)} left`} disabled={o?.upDis} onClick={o?.up}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 19V5M6 11l6-6 6 6" />
                </svg>
              </IconButton>
              <IconButton aria-label={`Move ${s(o?.label)} right`} disabled={o?.downDis} onClick={o?.down}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 5v14M6 13l6 6 6-6" />
                </svg>
              </IconButton>
              {o?.canHide && (<>
                <IconButton aria-label={`Hide ${s(o?.label)}`} onClick={o?.hide}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 12s4-6 9-6 9 6 9 6-4 6-9 6-9-6-9-6Z" />
                    <circle cx="12" cy="12" r="2.5" />
                  </svg>
                </IconButton>
              </>)}
              {o?.noHide && (<>
                <span className="alw" title="Always visible">
                  {"Always visible"}
                </span>
              </>)}
            </div>
          </Fragment>))}
          {vm.hasHid && (<>
            <div className="mh" style={sty("margin-top:6px")}>
              {`${s(vm.hidLabel)}`}
            </div>
          </>)}
          {(vm.hidOpts||[]).map((o,i0)=>(<Fragment key={i0}>
            <div className="ci off">
              <span className="lb">
                {`${s(o?.label)}`}
              </span>
              <IconButton aria-label={`Show ${s(o?.label)}`} onClick={o?.show}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 3l18 18M10.6 6.1A9.8 9.8 0 0 1 12 6c5 0 9 6 9 6a16 16 0 0 1-2.6 3.2M6.6 6.6C4.3 8.1 3 12 3 12s4 6 9 6c1.4 0 2.7-.4 3.9-1" />
                </svg>
              </IconButton>
            </div>
          </Fragment>))}
          {vm.colsEmpty && (<>
            <div className="mempty">
              {`No columns match “${s(vm.colsQ)}”`}
            </div>
          </>)}
        </div>
        <div className="mf">
          <span style={sty("font-size:12px;color:var(--tx3);padding:6px 8px")}>
            {"Tip: drag headers to reorder"}
          </span>
          <button className="lnk" onClick={vm.toggleCols}>
            {"Done"}
          </button>
        </div>
      </div>
    </>
  );
}
