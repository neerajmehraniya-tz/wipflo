import { Fragment } from 'react';
import { s, sty } from '../../../lib/dc.js';
import { IconCheck, IconCheckBold, IconClose, IconCopyLink, IconItemType, IconSearchPeople, IconSquadFill } from '../../../components/icons';
import { Button, IconButton } from '../../../components/ui';

/** Share Modal Compact section of the Queries page. Receives the page view-model (`vm`) from useQueriesPage(). */
export default function ShareModalCompact({ vm }) {
  return (
    <>
      <div className="mback">
        <div className="modal shm" role="dialog" aria-modal="true" aria-labelledby="mt7">
          {vm.modalDD && (<>
            <button className="mscrim" tabIndex="-1" aria-label="Close suggestions" onClick={vm.closeDD} />
          </>)}
          <div className="mhd">
            <h2 id="mt7">
              {`Share “${s(vm.shareName)}”`}
            </h2>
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
            <div className="shl">
              {"People with access"}
            </div>
            <div className="shlist">
              <div className="shr">
                {vm.shareOwner?.isP && (<>
                  <span className="av shav" style={sty(vm.shareOwner?.style)}>
                    {`${s(vm.shareOwner?.ini)}`}
                  </span>
                </>)}
                {vm.shareOwner?.isS && (<>
                  <span className="av shav sq">
                    <IconSquadFill />
                  </span>
                </>)}
                <span className="shtx">
                  <b>
                    {`${s(vm.shareOwner?.name)}`}
                  </b>
                  <span>
                    {`${s(vm.shareOwner?.sub)}`}
                  </span>
                </span>
                <span className="ownr">
                  {"Owner"}
                </span>
              </div>
              {(vm.shareRows||[]).map((r,i0)=>(<Fragment key={i0}>
                <div className="shr">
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
                  <div className="dd pdd">
                    <button className="ddb permb" aria-haspopup="listbox" aria-expanded={r?.permStr} onClick={r?.permToggle}>
                      <span className="v">
                        {`${s(r?.permLabel)}`}
                      </span>
                      <IconItemType />
                    </button>
                    {r?.permOpen && (<>
                      <div className="menu ddm pmenu" role="listbox">
                        <div className="mlist">
                          <button role="option" className={r?.viewCls} onClick={r?.setView}>
                            <span className="lb">
                              {"Can view"}
                            </span>
                            <span className="mck">
                              <IconCheck />
                            </span>
                          </button>
                          <button role="option" className={r?.editCls} onClick={r?.setEdit}>
                            <span className="lb">
                              {"Can edit"}
                            </span>
                            <span className="mck">
                              <IconCheck />
                            </span>
                          </button>
                          <div className="msep" />
                          <button role="option" className="mi danger" onClick={r?.remove}>
                            <span className="lb">
                              {"Remove access"}
                            </span>
                          </button>
                        </div>
                      </div>
                    </>)}
                  </div>
                </div>
              </Fragment>))}
            </div>
            <div className="shl">
              {"General access"}
            </div>
            <div className="gacc">
              <span className={`gai ${s(vm.gaCls)}`}>
                {vm.gaOrg && (<>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z" />
                  </svg>
                </>)}
                {vm.gaRestricted && (<>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </>)}
              </span>
              <div className="gatx">
                <div className="dd" style={sty("width:max-content")}>
                  <button className="ddb gab" aria-haspopup="listbox" aria-expanded={vm.gaStr} onClick={vm.gaToggle}>
                    <span className="v">
                      {`${s(vm.gaLabel)}`}
                    </span>
                    <IconItemType />
                  </button>
                  {vm.gaOpen && (<>
                    <div className="menu ddm" role="listbox">
                      <div className="mlist">
                        <button role="option" className={vm.gaRMi} onClick={vm.pickGaR}>
                          <span className="lb">
                            {"Only people added"}
                          </span>
                          <span className="mck">
                            <IconCheck />
                          </span>
                        </button>
                        <button role="option" className={vm.gaOMi} onClick={vm.pickGaO}>
                          <span className="lb">
                            {"Everyone at Wipfli"}
                          </span>
                          <span className="mck">
                            <IconCheck />
                          </span>
                        </button>
                      </div>
                    </div>
                  </>)}
                </div>
                <span className="gasub">
                  {`${s(vm.gaSub)}`}
                </span>
              </div>
            </div>
            <div className="shnote">
              <label className="cbx ltc">
                <input type="checkbox" className="cb cbH" checked={vm.notifyOn} onChange={vm.togNotify} />
                <span className="bx" aria-hidden="true">
                  <IconCheckBold />
                </span>
                <span className="ltx">
                  <b>
                    {"Notify people"}
                  </b>
                </span>
              </label>
              {vm.notifyOn && (<>
                <div className="shvia sub">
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
                <textarea className="inp shmsg" rows="2" placeholder="Add a message (optional)" value={vm.shareMsg} onChange={vm.onShareMsg} />
              </>)}
            </div>
            {vm.hasShareErr && (<>
              <span className="err">
                {`${s(vm.shareErr)}`}
              </span>
            </>)}
          </div>
          <div className="ft">
            <button className="lnk ico" style={sty("margin-right:auto")} onClick={vm.copyUrl}>
              <IconCopyLink />
              {"Copy link"}
            </button>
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
