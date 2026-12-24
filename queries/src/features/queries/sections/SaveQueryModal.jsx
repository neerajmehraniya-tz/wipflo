import { Fragment } from 'react';
import { s, sty } from '../../../lib/dc.js';
import { Button, Modal } from '../../../components/ui';

/** Save Query Modal section of the Queries page. Receives the page view-model (`vm`) from useQueriesPage(). */
export default function SaveQueryModal({ vm }) {
  return (
    <>
      <Modal
        title={<>
          {`${s(vm.saveTitle)}`}
        </>}
        titleId="mt1"
        onClose={vm.closeModal}
        modalProps={{ "role": "dialog", "aria-modal": "true", "aria-labelledby": "mt1" }}
        footer={<>
          <Button onClick={vm.closeModal}>
            {"Cancel"}
          </Button>
          <Button variant="primary" onClick={vm.confirmSave}>
            {"Save query"}
          </Button>
        </>}
      >
        <label className="fl" htmlFor="qn1">
          {"Query name"}
          <span className="req" aria-hidden="true">
            {" *"}
          </span>
        </label>
        <input id="qn1" className="inp" required="" aria-required="true" maxLength="80" placeholder="e.g. My reviews due this week" value={vm.mName} onChange={vm.onMName} />
        <div style={sty("display:flex;justify-content:space-between")}>
          <span className="err">
            {`${s(vm.mErr)}`}
          </span>
          <span className="cntQ">
            {`${s(vm.mNameLen)}`}
          </span>
        </div>
      </Modal>
    </>
  );
}
