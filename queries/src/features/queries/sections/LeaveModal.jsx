import { Fragment } from 'react';
import { s, sty } from '../../../lib/dc.js';
import { Button, Modal } from '../../../components/ui';

/** Leave Modal section of the Queries page. Receives the page view-model (`vm`) from useQueriesPage(). */
export default function LeaveModal({ vm }) {
  return (
    <>
      <Modal
        title="Leave without saving?"
        titleId="mt5"
        onClose={vm.closeModal}
        modalProps={{ "role": "alertdialog", "aria-modal": "true", "aria-labelledby": "mt5" }}
        footer={<>
          <Button onClick={vm.closeModal}>
            {"Keep editing"}
          </Button>
          <Button className="dangerO" onClick={vm.confirmLeave}>
            {"Discard changes"}
          </Button>
          {vm.leaveCanSave && (<>
            <Button variant="primary" onClick={vm.saveAndLeave}>
              {`${s(vm.leaveCta)}`}
            </Button>
          </>)}
        </>}
      >
        <p>
          {`${s(vm.leaveMsg)}`}
        </p>
      </Modal>
    </>
  );
}
