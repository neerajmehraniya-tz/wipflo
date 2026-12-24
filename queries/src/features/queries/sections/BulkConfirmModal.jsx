import { Fragment } from 'react';
import { s, sty } from '../../../lib/dc.js';
import { IconOpenCalendar } from '../../../components/icons';
import { Modal } from '../../../components/ui';

/** Bulk Confirm Modal section of the Queries page. Receives the page view-model (`vm`) from useQueriesPage(). */
export default function BulkConfirmModal({ vm }) {
  return (
    <>
      <Modal
        className="bmod"
        title={<>
          {`${s(vm.bmTitle)}`}
        </>}
        titleId="bmT"
        onClose={vm.bmClose}
        modalProps={{ "role": "dialog", "aria-modal": "true", "aria-labelledby": "bmT" }}
        footer={<>
          <button className={`btn ${s(vm.bmSecCls)}`} onClick={vm.bmClose}>
            {`${s(vm.bmSec)}`}
          </button>
          <button className={`btn ${s(vm.bmPriCls)}`} disabled={vm.bmDis} onClick={vm.bmGo}>
            {`${s(vm.bmPri)}`}
          </button>
        </>}
      >
        <p className="bmP">
          {vm.bmHasPre && (<>
            {`${s(vm.bmPre)}`}
          </>)}
          <b>
            {`${s(vm.bmCnt)}`}
          </b>
          {`${s(vm.bmIntro)}`}
        </p>
        {vm.bmHasBul && (<>
          <div className="bmBul">
            {(vm.bmBul||[]).map((b,i0)=>(<Fragment key={i0}>
              {b?.head && (<>
                <div className="bmH">
                  {`${s(b?.t)}`}
                </div>
              </>)}
              {b?.li && (<>
                <div className="bmLi">
                  {`${s(b?.t)}`}
                </div>
              </>)}
            </Fragment>))}
          </div>
        </>)}
        {vm.bmHasQ && (<>
          <p className="bmP">
            {`${s(vm.bmQ1)}`}
            <b>
              {`${s(vm.bmQb)}`}
            </b>
            {"?"}
          </p>
        </>)}
        {vm.bmReason && (<>
          <div className="bmDiv" />
          <label className="fl">
            {"Reason"}
            <span className="req" aria-hidden="true">
              {" *"}
            </span>
          </label>
          <div className="bmRads">
            {(vm.bmReasons||[]).map((o,i0)=>(<Fragment key={i0}>
              <label className="rad">
                <input type="radio" name="bmr" checked={o?.on} onChange={o?.pick} />
                <span>
                  {`${s(o?.t)}`}
                </span>
              </label>
            </Fragment>))}
          </div>
          <label className="fl" htmlFor="bmEx" style={sty("margin-top:10px")}>
            {"Explanation"}
          </label>
          <input id="bmEx" className="inp" maxLength="50" placeholder="Enter explanation here if any…" value={vm.bfExpl} onChange={vm.bfExplCh} />
          <span className="bmCnt">
            {`${s(vm.bfExplLen)}`}
          </span>
        </>)}
        {vm.bmHold && (<>
          <div className="bmRads">
            <div className="bmRow">
              <label className="rad">
                <input type="radio" name="bmh" checked={vm.bhUntil} onChange={vm.bhPickUntil} />
                <span>
                  {"Hold until"}
                </span>
              </label>
              {vm.bhUntil && (<>
                <div className="dpk">
                  <input className="inp bmDate dpT" readOnly="" placeholder="MM/DD/YYYY" value={vm.bfHoldDateF} onClick={vm.dpOpen} />
                  <input type="date" className="dpN" tabIndex="-1" aria-hidden="true" value={vm.bfHoldDate} onChange={vm.bfHoldDateCh} />
                  <button className="dpB" type="button" aria-label="Open calendar" onClick={vm.dpOpen}>
                    <IconOpenCalendar />
                  </button>
                </div>
              </>)}
            </div>
            <label className="rad">
              <input type="radio" name="bmh" checked={vm.bhAr} onChange={vm.bhPickAr} />
              <span>
                {"Hold - AR"}
              </span>
            </label>
            <label className="rad">
              <input type="radio" name="bmh" checked={vm.bhOther} onChange={vm.bhPickOther} />
              <span>
                {"Other"}
              </span>
            </label>
            {vm.bhOther && (<>
              <div className="bmIndent">
                <textarea className="inp bmTa" maxLength="250" placeholder="Enter Hold Reason here…" value={vm.bfHoldReason} onChange={vm.bfHoldReasonCh} />
                <span className="bmCnt">
                  {`${s(vm.bfHoldReasonLen)}`}
                </span>
              </div>
            </>)}
          </div>
        </>)}
        {vm.bmSnooze && (<>
          <div className="bmDiv" />
          <label className="fl">
            {"Status Note"}
            <span className="req" aria-hidden="true">
              {" *"}
            </span>
          </label>
          <textarea className="inp bmTa" maxLength="250" placeholder="Enter Status Note here…" value={vm.bfNote} onChange={vm.bfNoteCh} />
          <span className="bmCnt">
            {`${s(vm.bfNoteLen)}`}
          </span>
          <label className="fl" style={sty("margin-top:6px")}>
            {"Reminder Date"}
          </label>
          <div className="bmRem">
            <div className="dpk">
              <input className="inp bmDate dpT" readOnly="" placeholder="MM/DD/YYYY" value={vm.bfRemF} onClick={vm.dpOpen} />
              <input type="date" className="dpN" tabIndex="-1" aria-hidden="true" value={vm.bfRem} onChange={vm.bfRemCh} />
              <button className="dpB" type="button" aria-label="Open calendar" onClick={vm.dpOpen}>
                <IconOpenCalendar />
              </button>
            </div>
            <span className="bmOr">
              {"OR"}
            </span>
            {(vm.bmChips||[]).map((c,i0)=>(<Fragment key={i0}>
              <button className={`bmChip ${s(c?.cls)}`} onClick={c?.pick}>
                {`${s(c?.t)}`}
              </button>
            </Fragment>))}
          </div>
          <span className="bmHint">
            {"Reminds on "}
            <b>
              {`${s(vm.bfRemLabel)}`}
            </b>
          </span>
        </>)}
        {vm.bmExtend && (<>
          <div className="bmTbl">
            <div className="bmTr bmTh">
              <span>
                {"Deliverable Name"}
              </span>
              <span>
                {"Due Date"}
              </span>
              <span>
                {"Extended Due Date"}
              </span>
            </div>
            {(vm.bmExtRows||[]).map((r,i0)=>(<Fragment key={i0}>
              <div className="bmTr">
                <span className="t1">
                  {`${s(r?.n)}`}
                </span>
                <span>
                  {`${s(r?.d)}`}
                </span>
                <span className="bmNew">
                  {`${s(r?.e)}`}
                </span>
              </div>
            </Fragment>))}
          </div>
        </>)}
      </Modal>
    </>
  );
}
