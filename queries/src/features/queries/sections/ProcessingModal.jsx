import { Fragment } from 'react';
import { s, sty } from '../../../lib/dc.js';
import { Button } from '../../../components/ui';

/** Processing Modal section of the Queries page. Receives the page view-model (`vm`) from useQueriesPage(). */
export default function ProcessingModal({ vm }) {
  return (
    <>
      <div className="bqBack">
        <div className="modal bqm3" role="alertdialog" aria-modal="true" aria-labelledby="bqT">
          <div className="mhd">
            <h2 id="bqT">
              {`${s(vm.bqTitle)}`}
            </h2>
          </div>
          <div className="mb">
            <div className="bqLine">
              <span style={sty(vm.bqW)} />
            </div>
            <div className="bqRow3" role="status" aria-live="polite">
              {vm.bqRun && (<>
                <span className="bqSpin" aria-hidden="true" />
              </>)}
              {vm.bqDone && (<>
                <span className="bqOk3">
                  <svg width="18" height="18" viewBox="0 0 256 256" aria-hidden="true">
                    <path fill="currentColor" d="M128 24a104 104 0 1 0 104 104A104.11 104.11 0 0 0 128 24m45.66 85.66l-56 56a8 8 0 0 1-11.32 0l-24-24a8 8 0 0 1 11.32-11.32L112 148.69l50.34-50.35a8 8 0 0 1 11.32 11.32" />
                  </svg>
                </span>
              </>)}
              <span className="bqTxt3">
                {`${s(vm.bqTxt)}`}
              </span>
            </div>
          </div>
          <div className="ft">
            <Button variant="primary" disabled={vm.bqRun} onClick={vm.bqOk}>
              {"OK"}
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
