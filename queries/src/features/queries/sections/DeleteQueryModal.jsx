import { Fragment } from 'react';
import { s, sty } from '../../../lib/dc.js';
import { Button, Modal } from '../../../components/ui';

/** Delete Query Modal section of the Queries page. Receives the page view-model (`vm`) from useQueriesPage(). */
export default function DeleteQueryModal({ vm }) {
  return (
    <>
      <Modal
        title="Delete query?"
        titleId="mt3"
        onClose={vm.closeModal}
        modalProps={{ "role": "alertdialog", "aria-modal": "true", "aria-labelledby": "mt3" }}
        footer={<>
          <Button onClick={vm.closeModal}>
            {"Cancel"}
          </Button>
          <Button variant="danger" onClick={vm.confirmDelete}>
            {"Delete query"}
          </Button>
        </>}
      >
        <p>
          {`“${s(vm.delName)}” will be deleted for everyone it’s shared with. This can’t be undone.`}
        </p>
      </Modal>
    </>
  );
}
