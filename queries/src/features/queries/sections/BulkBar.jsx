import { Fragment } from 'react';
import { s, sty } from '../../../lib/dc.js';
import { IconAssignee, IconComplete, IconEdit2, IconExtend, IconHold, IconLinkWs, IconPublish, IconRenewNow, IconSnooze, IconUnhold } from '../../../components/icons';
import { BulkAction } from '../../../components/ui';
import AssignmentPopover from './AssignmentPopover.jsx';
import BulkBarOverflow from './BulkBarOverflow.jsx';

/** Bulk Bar section of the Queries page. Receives the page view-model (`vm`) from useQueriesPage(). */
export default function BulkBar({ vm }) {
  return (
    <>
      <div className="bulkBar" role="toolbar" aria-label="Bulk actions">
        {vm.asgOpen && <AssignmentPopover vm={vm} />}
        <button className="bbSel" aria-label="Deselect all" data-tip="Deselect all" data-kbd="Esc" onClick={vm.rselClear}>
          <span className="bbL">
            {`${s(vm.rselLabel)}`}
          </span>
          <span className="bbX">
            <svg width="14" height="14" viewBox="0 0 256 256" fill="none" aria-hidden="true">
              <path fill="currentColor" d="M205.66 194.34a8 8 0 0 1-11.32 11.32L128 139.31l-66.34 66.35a8 8 0 0 1-11.32-11.32L116.69 128L50.34 61.66a8 8 0 0 1 11.32-11.32L128 116.69l66.34-66.35a8 8 0 0 1 11.32 11.32L139.31 128Z" />
            </svg>
          </span>
        </button>
        <div className="bbActs">
          {vm.bv?.Edit && (<>
            <BulkAction order={vm.bo?.Edit} tip={vm.bt?.Edit} icon={<IconEdit2 />} label="Edit" disabled={vm.bd?.Edit} onClick={vm.bk?.Edit} />
          </>)}
          {vm.bv?.RenewNow && (<>
            <BulkAction order={vm.bo?.RenewNow} tip={vm.bt?.RenewNow} icon={<IconRenewNow />} label="Renew Now" disabled={vm.bd?.RenewNow} onClick={vm.bk?.RenewNow} />
          </>)}
          {vm.bv?.Publish && (<>
            <BulkAction order={vm.bo?.Publish} tip={vm.bt?.Publish} icon={<IconPublish />} label="Publish" disabled={vm.bd?.Publish} onClick={vm.bk?.Publish} />
          </>)}
          {vm.bv?.Complete && (<>
            <BulkAction order={vm.bo?.Complete} tip={vm.bt?.Complete} icon={<IconComplete />} label="Complete" disabled={vm.bd?.Complete} onClick={vm.bk?.Complete} />
          </>)}
          {vm.bv?.Hold && (<>
            <BulkAction order={vm.bo?.Hold} tip={vm.bt?.Hold} icon={<IconHold />} label="Hold" disabled={vm.bd?.Hold} onClick={vm.bk?.Hold} />
          </>)}
          {vm.bv?.Unhold && (<>
            <BulkAction order={vm.bo?.Unhold} tip={vm.bt?.Unhold} icon={<IconUnhold />} label="Unhold" disabled={vm.bd?.Unhold} onClick={vm.bk?.Unhold} />
          </>)}
          {vm.bv?.LinkWS && (<>
            <BulkAction order={vm.bo?.LinkWS} tip={vm.bt?.LinkWS} icon={<IconLinkWs />} label="Link WS" disabled={vm.bd?.LinkWS} onClick={vm.bk?.LinkWS} />
          </>)}
          {vm.bv?.Assignee && (<>
            <span className="bbW" style={sty(`order:${s(vm.bo?.Assignee)}`)} data-tip={vm.bt?.Assignee}>
              <button className={`bbBtn ${s(vm.ba?.Assignee)}`} disabled={vm.bd?.Assignee} onClick={vm.bk?.Assignee}>
                <IconAssignee />
                <span>
                  {"Assignee"}
                </span>
              </button>
            </span>
          </>)}
          {vm.bv?.Reviewer1 && (<>
            <span className="bbW" style={sty(`order:${s(vm.bo?.Reviewer1)}`)} data-tip={vm.bt?.Reviewer1}>
              <button className={`bbBtn ${s(vm.ba?.Reviewer1)}`} disabled={vm.bd?.Reviewer1} onClick={vm.bk?.Reviewer1}>
                <IconAssignee />
                <span>
                  {"Reviewer 1"}
                </span>
              </button>
            </span>
          </>)}
          {vm.bv?.Reviewer2 && (<>
            <span className="bbW" style={sty(`order:${s(vm.bo?.Reviewer2)}`)} data-tip={vm.bt?.Reviewer2}>
              <button className={`bbBtn ${s(vm.ba?.Reviewer2)}`} disabled={vm.bd?.Reviewer2} onClick={vm.bk?.Reviewer2}>
                <IconAssignee />
                <span>
                  {"Reviewer 2"}
                </span>
              </button>
            </span>
          </>)}
          {vm.bv?.Snooze && (<>
            <BulkAction order={vm.bo?.Snooze} tip={vm.bt?.Snooze} icon={<IconSnooze />} label="Snooze" disabled={vm.bd?.Snooze} onClick={vm.bk?.Snooze} />
          </>)}
          {vm.bv?.Unsnooze && (<>
            <BulkAction order={vm.bo?.Unsnooze} tip={vm.bt?.Unsnooze} icon={<IconUnhold />} label="Unsnooze" disabled={vm.bd?.Unsnooze} onClick={vm.bk?.Unsnooze} />
          </>)}
          {vm.bv?.Extend && (<>
            <BulkAction order={vm.bo?.Extend} tip={vm.bt?.Extend} icon={<IconExtend />} label="Extend" disabled={vm.bd?.Extend} onClick={vm.bk?.Extend} />
          </>)}
        </div>
        {vm.bbIcons && (<>
          <span className="bbSep" />
          {vm.bv?.Duplicate && (<>
            <button className="bbBtn ico" aria-label="Duplicate" data-tip={vm.bt?.Duplicate} onClick={vm.bk?.Duplicate}>
              <svg width="16" height="16" viewBox="0 0 256 256" fill="none" aria-hidden="true">
                <path fill="currentColor" d="M216 32H88a8 8 0 0 0-8 8v40H40a8 8 0 0 0-8 8v128a8 8 0 0 0 8 8h128a8 8 0 0 0 8-8v-40h40a8 8 0 0 0 8-8V40a8 8 0 0 0-8-8m-56 176H48V96h112Zm48-48h-32V88a8 8 0 0 0-8-8H96V48h112Z" />
              </svg>
            </button>
          </>)}
          {vm.bv?.Delete && (<>
            <button className="bbBtn ico danger" aria-label="Delete" data-tip={vm.bt?.Delete} onClick={vm.bk?.Delete}>
              <svg width="16" height="16" viewBox="0 0 256 256" fill="none" aria-hidden="true">
                <path fill="currentColor" d="M216 48h-40v-8a24 24 0 0 0-24-24h-48a24 24 0 0 0-24 24v8H40a8 8 0 0 0 0 16h8v144a16 16 0 0 0 16 16h128a16 16 0 0 0 16-16V64h8a8 8 0 0 0 0-16M96 40a8 8 0 0 1 8-8h48a8 8 0 0 1 8 8v8H96Zm96 168H64V64h128Zm-80-104v64a8 8 0 0 1-16 0v-64a8 8 0 0 1 16 0m48 0v64a8 8 0 0 1-16 0v-64a8 8 0 0 1 16 0" />
              </svg>
            </button>
          </>)}
          {vm.bv?.Remove && (<>
            <button className="bbBtn ico danger" aria-label="Remove" data-tip={vm.bt?.Remove} onClick={vm.bk?.Remove}>
              <svg width="16" height="16" viewBox="0 0 256 256" fill="none" aria-hidden="true">
                <path fill="currentColor" d="M165.66 101.66L139.31 128l26.35 26.34a8 8 0 0 1-11.32 11.32L128 139.31l-26.34 26.35a8 8 0 0 1-11.32-11.32L116.69 128l-26.35-26.34a8 8 0 0 1 11.32-11.32L128 116.69l26.34-26.35a8 8 0 0 1 11.32 11.32M232 128A104 104 0 1 1 128 24a104.11 104.11 0 0 1 104 104m-16 0a88 88 0 1 0-88 88a88.1 88.1 0 0 0 88-88" />
              </svg>
            </button>
          </>)}
        </>)}
        {vm.bbHasMore && <BulkBarOverflow vm={vm} />}
      </div>
    </>
  );
}
