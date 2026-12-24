import { Fragment } from 'react';
import { s, sty } from '../../../lib/dc.js';
import { IconCheckBold, IconClose, IconCopyLink, IconSearchPeople, IconSquadFill } from '../../../components/icons';
import { Button, IconButton } from '../../../components/ui';

/** Share Modal section of the Queries page. Receives the page view-model (`vm`) from useQueriesPage(). */
export default function ShareModal({ vm }) {
  return (
    <>
      <div className="mback">
        <div className="modal shm" role="dialog" aria-modal="true" aria-labelledby="mt6">
          {vm.modalDD && (<>
            <button className="mscrim" tabIndex="-1" aria-label="Close suggestions" onClick={vm.closeDD} />
          </>)}
          <div className="mhd">
            <h2 id="mt6">
              {"Share query"}
            </h2>
            <button className="lnk ico cpl" onClick={vm.copyUrl}>
              <IconCopyLink />
              {"Copy link"}
            </button>
            <IconButton className="mx" aria-label="Close" onClick={vm.closeModal}>
              <IconClose />
            </IconButton>
          </div>
          <div className="mb">
            <label className="fl" htmlFor="shq">
              {"Share with"}
              <span className="req">
                {" *"}
              </span>
            </label>
            {vm.svA && (<>
              <div className="shs">
                <label className="srch shsrch">
                  <IconSearchPeople />
                  <span className="sr">
                    {"Search people or squads"}
                  </span>
                  <input type="text" id="shq" placeholder="Search and add people or squads to share" value={vm.shareQ} onChange={vm.onShareQ} onFocus={vm.shareFocus} />
                </label>
                {vm.shareOpen && (<>
                  <div className="menu shmenu" role="listbox">
                    {(vm.shareCands||[]).map((o,i0)=>(<Fragment key={i0}>
                      <button role="option" className="mi shc" onClick={o?.add}>
                        {o?.isP && (<>
                          <span className="av shav" style={sty(o?.style)}>
                            {`${s(o?.ini)}`}
                          </span>
                        </>)}
                        {o?.isS && (<>
                          <span className="av shav sq">
                            <IconSquadFill />
                          </span>
                        </>)}
                        <span className="shtx">
                          <b>
                            {`${s(o?.name)}`}
                          </b>
                          <span>
                            {`${s(o?.sub)}`}
                          </span>
                        </span>
                      </button>
                    </Fragment>))}
                    {vm.shareNoCands && (<>
                      <div className="mempty">
                        {`No people or squads match “${s(vm.shareQ)}”`}
                      </div>
                    </>)}
                  </div>
                </>)}
              </div>
            </>)}
            {vm.sv1 && (<>
              <label className="srch shsrch">
                <IconSearchPeople />
                <span className="sr">
                  {"Search people or squads"}
                </span>
                <input type="text" id="shq" placeholder="Search and add people or squads to share" value={vm.shareQ} onChange={vm.onShareQ} />
              </label>
              {vm.inlineOpen && (<>
                <div className="shhint">
                  {"Click to add — results replace the list while you search"}
                </div>
                <div className="shinline" role="listbox">
                  {(vm.shareCands||[]).map((o,i0)=>(<Fragment key={i0}>
                    <button role="option" className={o?.cls} onMouseDown={vm.preventBlur} onClick={o?.add}>
                      {o?.isP && (<>
                        <span className="av shav" style={sty(o?.style)}>
                          {`${s(o?.ini)}`}
                        </span>
                      </>)}
                      {o?.isS && (<>
                        <span className="av shav sq">
                          <IconSquadFill />
                        </span>
                      </>)}
                      <span className="shtx">
                        <b>
                          {`${s(o?.name)}`}
                        </b>
                        <span>
                          {`${s(o?.sub)}`}
                        </span>
                      </span>
                    </button>
                  </Fragment>))}
                  {vm.shareNoCands && (<>
                    <div className="mempty">
                      {`No people or squads match “${s(vm.shareQ)}”`}
                    </div>
                  </>)}
                </div>
              </>)}
            </>)}
            {vm.sv2 && (<>
              <div className="shs">
                <div className={`tokf ${s(vm.tokErrCls)}`}>
                  {(vm.shareRows||[]).map((r,i0)=>(<Fragment key={i0}>
                    <span className={r?.tokCls}>
                      {r?.isP && (<>
                        <span className="av" style={sty(r?.style)}>
                          {`${s(r?.ini)}`}
                        </span>
                      </>)}
                      {r?.isS && (<>
                        <span className="av sq">
                          <IconSquadFill />
                        </span>
                      </>)}
                      {`${s(r?.name)}`}
                      <button aria-label={`Remove ${s(r?.name)}`} onClick={r?.remove}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M6 6l12 12M18 6 6 18" />
                        </svg>
                      </button>
                    </span>
                  </Fragment>))}
                  <input type="text" id="shq" ref={vm.shqRef} placeholder="Search name, email or squad" value={vm.shareQ} onChange={vm.onShareQ} onFocus={vm.shareFocus} onKeyDown={vm.onTokKey} />
                </div>
                {vm.shareOpen && (<>
                  <div className="menu shmenu" role="listbox" style={sty("top:auto;margin-top:4px;position:absolute")}>
                    {(vm.shareCands||[]).map((o,i0)=>(<Fragment key={i0}>
                      <button role="option" className={o?.cls} onMouseDown={vm.preventBlur} onClick={o?.add}>
                        {o?.isP && (<>
                          <span className="av shav" style={sty(o?.style)}>
                            {`${s(o?.ini)}`}
                          </span>
                        </>)}
                        {o?.isS && (<>
                          <span className="av shav sq">
                            <IconSquadFill />
                          </span>
                        </>)}
                        <span className="shtx">
                          <b>
                            {`${s(o?.name)}`}
                          </b>
                          <span>
                            {`${s(o?.sub)}`}
                          </span>
                        </span>
                      </button>
                    </Fragment>))}
                    {vm.shareNoCands && (<>
                      <div className="mempty">
                        {"No people or squads match"}
                      </div>
                    </>)}
                  </div>
                </>)}
              </div>
              <div className="shhint">
                {`${s(vm.shareSelLabel)} · Backspace removes the last one`}
              </div>
            </>)}
            {vm.sv3 && (<>
              <div className="shs">
                <label className="srch shsrch">
                  <IconSearchPeople />
                  <span className="sr">
                    {"Search people or squads"}
                  </span>
                  <input type="text" id="shq" placeholder="Search and add people or squads to share" value={vm.shareQ} onChange={vm.onShareQ} onFocus={vm.shareFocus} />
                </label>
                {vm.shareOpen && (<>
                  <div className="menu shmenu" role="listbox" aria-multiselectable="true">
                    <div className="shmh">
                      <span>
                        {"People and squads"}
                      </span>
                      <span>
                        {`${s(vm.shareSelN)}`}
                      </span>
                    </div>
                    {(vm.shareCands||[]).map((o,i0)=>(<Fragment key={i0}>
                      <button role="option" aria-selected={o?.on} className={o?.cls} onClick={o?.add}>
                        {o?.isP && (<>
                          <span className="av shav" style={sty(o?.style)}>
                            {`${s(o?.ini)}`}
                          </span>
                        </>)}
                        {o?.isS && (<>
                          <span className="av shav sq">
                            <IconSquadFill />
                          </span>
                        </>)}
                        <span className="shtx">
                          <b>
                            {`${s(o?.name)}`}
                          </b>
                          <span>
                            {`${s(o?.sub)}`}
                          </span>
                        </span>
                        <span className="ckx">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="m5 12 5 5 9-10" />
                          </svg>
                        </span>
                      </button>
                    </Fragment>))}
                    {vm.shareNoCands && (<>
                      <div className="mempty">
                        {"No people or squads match"}
                      </div>
                    </>)}
                    <div className="shmf">
                      <span>
                        {"Tick to add or remove — the list below updates when you close"}
                      </span>
                      <Button variant="primary" size="sm" onClick={vm.shareDone}>
                        {"Done"}
                      </Button>
                    </div>
                  </div>
                </>)}
              </div>
            </>)}
            {vm.notSv2 && (<>
              {vm.notInline && (<>
                {vm.hasShareSel && (<>
                  <div className="shl">
                    {`${s(vm.shareSelLabel)}`}
                  </div>
                  <div className="shlist">
                    {(vm.shareRows||[]).map((r,i0)=>(<Fragment key={i0}>
                      <div className={r?.rowCls}>
                        {r?.isP && (<>
                          <span className="av shav" style={sty(r?.style)}>
                            {`${s(r?.ini)}`}
                          </span>
                        </>)}
                        {r?.isS && (<>
                          <span className="av shav sq">
                            <IconSquadFill />
                          </span>
                        </>)}
                        <span className="shtx">
                          <b>
                            {`${s(r?.name)}`}
                          </b>
                          <span>
                            {`${s(r?.sub)}`}
                          </span>
                        </span>
                        <Button className="rmv" onClick={r?.remove}>
                          {"Remove"}
                        </Button>
                      </div>
                    </Fragment>))}
                  </div>
                </>)}
                {vm.noShareSel && (<>
                  <div className="shempty">
                    {"No one added yet — search above to add people or squads."}
                  </div>
                </>)}
              </>)}
            </>)}
            {vm.hasWhoErr && (<>
              <span className="err">
                {`${s(vm.shareErr)}`}
              </span>
            </>)}
            <span className="fl shvl">
              {"Share via"}
              <span className="req">
                {" *"}
              </span>
            </span>
            <div className="shvia">
              <label className="cbx ltc">
                <input type="checkbox" className="cb cbH" checked={vm.viaApp} onChange={vm.togApp} />
                <span className="bx" aria-hidden="true">
                  <IconCheckBold />
                </span>
                <span className="ltx">
                  <b>
                    {"In app"}
                  </b>
                </span>
              </label>
              <label className="cbx ltc">
                <input type="checkbox" className="cb cbH" checked={vm.viaMail} onChange={vm.togMail} />
                <span className="bx" aria-hidden="true">
                  <IconCheckBold />
                </span>
                <span className="ltx">
                  <b>
                    {"Email"}
                  </b>
                </span>
              </label>
            </div>
            {vm.hasShareErr && (<>
              <span className="err">
                {`${s(vm.shareErr)}`}
              </span>
            </>)}
          </div>
          <div className="ft">
            <Button onClick={vm.closeModal}>
              {"Cancel"}
            </Button>
            <Button variant="primary" onClick={vm.confirmShare}>
              {"Share"}
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
