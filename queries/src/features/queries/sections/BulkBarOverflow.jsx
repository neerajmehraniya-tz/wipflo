import { Fragment } from 'react';
import { s, sty } from '../../../lib/dc.js';
import { IconAssignee, IconComplete, IconEdit2, IconExtend, IconHold, IconLinkWs, IconPublish, IconRenewNow, IconSnooze, IconUnhold } from '../../../components/icons';

/** Bulk Bar Overflow section of the Queries page. Receives the page view-model (`vm`) from useQueriesPage(). */
export default function BulkBarOverflow({ vm }) {
  return (
    <>
      <span className="bbSep" />
      <div className="bbMore">
        <button className="bbBtn ico" aria-label="More actions" aria-haspopup="menu" aria-expanded={vm.bbMenuStr} data-tip="More actions" onClick={vm.bbMenuToggle}>
          <svg width="16" height="16" viewBox="0 0 256 256" fill="none" aria-hidden="true">
            <path fill="currentColor" d="M140 128a12 12 0 1 1-12-12a12 12 0 0 1 12 12m56-12a12 12 0 1 0 12 12a12 12 0 0 0-12-12m-136 0a12 12 0 1 0 12 12a12 12 0 0 0-12-12" />
          </svg>
        </button>
        {vm.bbMenu && (<>
          <div className="bbMenu" role="menu">
            {vm.bm?.Edit && (<>
              <button className="bbMi" style={sty(`order:${s(vm.bo?.Edit)}`)} disabled={vm.bd?.Edit} title="" onClick={vm.bk?.Edit}>
                <IconEdit2 />
                <span>
                  {"Edit"}
                </span>
              </button>
            </>)}
            {vm.bm?.RenewNow && (<>
              <button className="bbMi" style={sty(`order:${s(vm.bo?.RenewNow)}`)} disabled={vm.bd?.RenewNow} title="" onClick={vm.bk?.RenewNow}>
                <IconRenewNow />
                <span>
                  {"Renew Now"}
                </span>
              </button>
            </>)}
            {vm.bm?.Publish && (<>
              <button className="bbMi" style={sty(`order:${s(vm.bo?.Publish)}`)} disabled={vm.bd?.Publish} title="" onClick={vm.bk?.Publish}>
                <IconPublish />
                <span>
                  {"Publish"}
                </span>
              </button>
            </>)}
            {vm.bm?.Complete && (<>
              <button className="bbMi" style={sty(`order:${s(vm.bo?.Complete)}`)} disabled={vm.bd?.Complete} title="" onClick={vm.bk?.Complete}>
                <IconComplete />
                <span>
                  {"Complete"}
                </span>
              </button>
            </>)}
            {vm.bm?.Hold && (<>
              <button className="bbMi" style={sty(`order:${s(vm.bo?.Hold)}`)} disabled={vm.bd?.Hold} title="" onClick={vm.bk?.Hold}>
                <IconHold />
                <span>
                  {"Hold"}
                </span>
              </button>
            </>)}
            {vm.bm?.Unhold && (<>
              <button className="bbMi" style={sty(`order:${s(vm.bo?.Unhold)}`)} disabled={vm.bd?.Unhold} title="" onClick={vm.bk?.Unhold}>
                <IconUnhold />
                <span>
                  {"Unhold"}
                </span>
              </button>
            </>)}
            {vm.bm?.LinkWS && (<>
              <button className="bbMi" style={sty(`order:${s(vm.bo?.LinkWS)}`)} disabled={vm.bd?.LinkWS} title="" onClick={vm.bk?.LinkWS}>
                <IconLinkWs />
                <span>
                  {"Link WS"}
                </span>
              </button>
            </>)}
            {vm.bm?.Assignee && (<>
              <button className={`bbMi ${s(vm.ba?.Assignee)}`} style={sty(`order:${s(vm.bo?.Assignee)}`)} disabled={vm.bd?.Assignee} title="" onClick={vm.bk?.Assignee}>
                <IconAssignee />
                <span>
                  {"Assignee"}
                </span>
              </button>
            </>)}
            {vm.bm?.Reviewer1 && (<>
              <button className={`bbMi ${s(vm.ba?.Reviewer1)}`} style={sty(`order:${s(vm.bo?.Reviewer1)}`)} disabled={vm.bd?.Reviewer1} title="" onClick={vm.bk?.Reviewer1}>
                <IconAssignee />
                <span>
                  {"Reviewer 1"}
                </span>
              </button>
            </>)}
            {vm.bm?.Reviewer2 && (<>
              <button className={`bbMi ${s(vm.ba?.Reviewer2)}`} style={sty(`order:${s(vm.bo?.Reviewer2)}`)} disabled={vm.bd?.Reviewer2} title="" onClick={vm.bk?.Reviewer2}>
                <IconAssignee />
                <span>
                  {"Reviewer 2"}
                </span>
              </button>
            </>)}
            {vm.bm?.Snooze && (<>
              <button className="bbMi" style={sty(`order:${s(vm.bo?.Snooze)}`)} disabled={vm.bd?.Snooze} title="" onClick={vm.bk?.Snooze}>
                <IconSnooze />
                <span>
                  {"Snooze"}
                </span>
              </button>
            </>)}
            {vm.bm?.Unsnooze && (<>
              <button className="bbMi" style={sty(`order:${s(vm.bo?.Unsnooze)}`)} disabled={vm.bd?.Unsnooze} title="" onClick={vm.bk?.Unsnooze}>
                <IconUnhold />
                <span>
                  {"Unsnooze"}
                </span>
              </button>
            </>)}
            {vm.bm?.Extend && (<>
              <button className="bbMi" style={sty(`order:${s(vm.bo?.Extend)}`)} disabled={vm.bd?.Extend} title="" onClick={vm.bk?.Extend}>
                <IconExtend />
                <span>
                  {"Extend"}
                </span>
              </button>
            </>)}
          </div>
        </>)}
      </div>
    </>
  );
}
