import { Fragment } from 'react';
import { s, sty } from '../../lib/dc.js';
import { Button, IconButton, Modal, PageFooter } from '../../components/ui';
import SideNav from './sections/SideNav.jsx';
import QueryListView from './sections/QueryListView.jsx';
import QueryHeader from './sections/QueryHeader.jsx';
import ResultsPane from './sections/ResultsPane.jsx';
import QueryEditor from './sections/QueryEditor.jsx';
import SaveQueryModal from './sections/SaveQueryModal.jsx';
import RenameQueryModal from './sections/RenameQueryModal.jsx';
import DeleteQueryModal from './sections/DeleteQueryModal.jsx';
import LeaveModal from './sections/LeaveModal.jsx';
import ShareModal from './sections/ShareModal.jsx';
import ShareModalCompact from './sections/ShareModalCompact.jsx';
import BulkBar from './sections/BulkBar.jsx';
import BulkConfirmModal from './sections/BulkConfirmModal.jsx';
import ProcessingModal from './sections/ProcessingModal.jsx';
import EditModal from './sections/EditModal.jsx';

/** Queries page shell: side nav, content frame, footer and all overlays. Receives the page view-model (`vm`) from useQueriesPage(). */
export default function QueriesPage({ vm }) {
  return (
    <>
      <div className={`${s(vm.themeCls)} ${s(vm.density)} gG ${s(vm.resizingCls)}`} style={sty("display:flex;align-items:stretch")} onMouseOver={vm.onTipOver} onMouseOut={vm.onTipOut} onScroll={vm.hideTip}>
        <SideNav vm={vm} />
        <div className="fCol">
          <main className="frame">
            {vm.anyDD && (<>
              <button className="scrim" aria-label="Close menu" onClick={vm.closeAll} />
            </>)}
            {vm.isList && <QueryListView vm={vm} />}
            {vm.isQuery && (<>
              <QueryHeader vm={vm} />
              <div className="tabsQ" role="tablist" aria-label="Query views">
                <button role="tab" aria-selected={vm.tabResStr} className={vm.tabRes} onClick={vm.goResults}>
                  {"Results"}
                  {vm.hasVt && (<>
                    {vm.showTabCount && (<>
                      <span className="tc" aria-label={vm.resultLabel}>
                        {`${s(vm.resultCount)}`}
                      </span>
                    </>)}
                  </>)}
                </button>
                <button role="tab" aria-selected={vm.tabEdStr} className={vm.tabEd} onClick={vm.goEditor}>
                  {"Editor"}
                </button>
                <span style={sty("flex:1")} />
                <span style={sty("font-size:12px;font-weight:500;color:var(--tx3)")}>
                  {`${s(vm.ownerLine)}`}
                </span>
              </div>
              {vm.showRes && <ResultsPane vm={vm} />}
              {vm.isEditor && <QueryEditor vm={vm} />}
            </>)}
            {vm.mSave && <SaveQueryModal vm={vm} />}
            {vm.mRename && <RenameQueryModal vm={vm} />}
            {vm.mDelete && <DeleteQueryModal vm={vm} />}
            {vm.mSwitch && (<>
              <Modal
                title={<>
                  {`Switch to ${s(vm.switchLabel)}?`}
                </>}
                titleId="mt4"
                onClose={vm.closeModal}
                modalProps={{ "role": "alertdialog", "aria-modal": "true", "aria-labelledby": "mt4" }}
                footer={<>
                  <Button onClick={vm.closeModal}>
                    {"Keep current type"}
                  </Button>
                  <Button variant="primary" onClick={vm.confirmSwitch}>
                    {"Switch and clear"}
                  </Button>
                </>}
              >
                <p>
                  {"Fields differ between workstreams and work items, so your current clauses will be cleared."}
                </p>
              </Modal>
            </>)}
            {vm.mLeave && <LeaveModal vm={vm} />}
            {vm.mShare && <ShareModal vm={vm} />}
            {vm.mShare2 && <ShareModalCompact vm={vm} />}
            {vm.hasTip && (<>
              <div className={`ttip ${s(vm.tipPlace)}`} role="tooltip" style={sty(vm.tipStyle)}>
                {`${s(vm.tipText)}`}
                {vm.hasTipKbd && (<>
                  <span className="tkbd">
                    {`${s(vm.tipKbd)}`}
                  </span>
                </>)}
              </div>
            </>)}
            <div className="scrW" style={sty("display:contents")}>
              {vm.bbMenu && (<>
                <button className="bbScrim" aria-label="Close menu" onClick={vm.bbMenuClose} />
              </>)}
            </div>
            <div className="scrW" style={sty("display:contents")}>
              {vm.asgAny && (<>
                <button className="bbScrim" aria-label="Close assignment" onClick={vm.asgClose} />
              </>)}
            </div>
            {vm.hasRsel && <BulkBar vm={vm} />}
            <div className="stW" style={sty("display:contents")}>
              {vm.bmOpen && <BulkConfirmModal vm={vm} />}
            </div>
            <div className="stW" style={sty("display:contents")}>
              {vm.bpOpen && (<>
                <div className={`bProg ${s(vm.bpPosCls)}`} role="status" aria-live="polite">
                  <div className="bpH">
                    {vm.bpRunning && (<>
                      <svg width="16" height="16" viewBox="0 0 256 256" fill="none" aria-hidden="true" className="bpSpin">
                        <path fill="currentColor" d="M232 128a104 104 0 0 1-208 0c0-41 23.81-78.36 60.66-95.27a8 8 0 0 1 6.68 14.54C60.15 61.59 40 93.27 40 128a88 88 0 0 0 176 0c0-34.73-20.15-66.41-51.34-80.73a8 8 0 0 1 6.68-14.54C208.19 49.64 232 87 232 128" />
                      </svg>
                    </>)}
                    {vm.bpDone && (<>
                      <span className={vm.bpIcoCls}>
                        <svg width="16" height="16" viewBox="0 0 256 256" fill="none" aria-hidden="true" className="">
                          <path fill="currentColor" d="M173.66 98.34a8 8 0 0 1 0 11.32l-56 56a8 8 0 0 1-11.32 0l-24-24a8 8 0 0 1 11.32-11.32L112 148.69l50.34-50.35a8 8 0 0 1 11.32 0M232 128A104 104 0 1 1 128 24a104.11 104.11 0 0 1 104 104m-16 0a88 88 0 1 0-88 88a88.1 88.1 0 0 0 88-88" />
                        </svg>
                      </span>
                    </>)}
                    <b>
                      {`${s(vm.bpTitle)}`}
                    </b>
                    <IconButton className="sm bpX" aria-label="Close" onClick={vm.bpClose}>
                      <svg width="14" height="14" viewBox="0 0 256 256" fill="none" aria-hidden="true" className="">
                        <path fill="currentColor" d="M205.66 194.34a8 8 0 0 1-11.32 11.32L128 139.31l-66.34 66.35a8 8 0 0 1-11.32-11.32L116.69 128L50.34 61.66a8 8 0 0 1 11.32-11.32L128 116.69l66.34-66.35a8 8 0 0 1 11.32 11.32L139.31 128Z" />
                      </svg>
                    </IconButton>
                  </div>
                  <div className="bpBar">
                    <span style={sty(vm.bpBarStyle)} />
                  </div>
                  <div className="bpMeta">
                    <span>
                      {`${s(vm.bpMeta)}`}
                    </span>
                    {vm.bpHasFail && (<>
                      <span className="bpFail">
                        {`${s(vm.bpFailLbl)}`}
                      </span>
                    </>)}
                  </div>
                </div>
              </>)}
            </div>
            <div className="stW" style={sty("display:contents")}>
              {vm.bqOpen && <ProcessingModal vm={vm} />}
            </div>
            <div className="stW" style={sty("display:contents")}>
              {vm.emOpen && <EditModal vm={vm} />}
            </div>
            <div className="stW" style={sty("display:contents")}>
              {vm.hasToast && (<>
                <div className={`toastQ ${s(vm.toastUp)}`} role="status">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m5 12 5 5 9-10" />
                  </svg>
                  {`${s(vm.toast)}`}
                </div>
              </>)}
            </div>
          </main>
          <PageFooter className="pgFt" logoSrc="assets/wipfli-logo.svg" />
        </div>
      </div>
    </>
  );
}
