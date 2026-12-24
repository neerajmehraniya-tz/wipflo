import { Fragment } from 'react';
import { s, sty } from '../../../lib/dc.js';
import { Button, Modal } from '../../../components/ui';

/** Rename Query Modal section of the Queries page. Receives the page view-model (`vm`) from useQueriesPage(). */
export default function RenameQueryModal({ vm }) {
  return (
    <>
      <Modal
        title="Rename query"
        titleId="mt2"
        onClose={vm.closeModal}
        modalProps={{ "role": "dialog", "aria-modal": "true", "aria-labelledby": "mt2" }}
        footer={<>
          <Button onClick={vm.closeModal}>
            {"Cancel"}
          </Button>
          <Button variant="primary" onClick={vm.confirmSave}>
            {"Rename"}
          </Button>
        </>}
      >
        <label className="fl" htmlFor="qn2">
          {"Query name"}
          <span className="req" aria-hidden="true">
            {" *"}
          </span>
        </label>
        <input id="qn2" className="inp" required="" aria-required="true" maxLength="80" value={vm.mName} onChange={vm.onMName} />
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
