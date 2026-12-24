import { Fragment } from 'react';
import { s, sty } from '../../../lib/dc.js';
import { IconClose, IconMagnifier, IconOpenCalendar } from '../../../components/icons';
import { Button, IconButton } from '../../../components/ui';

/** Edit Modal section of the Queries page. Receives the page view-model (`vm`) from useQueriesPage(). */
export default function EditModal({ vm }) {
  return (
    <>
      <div className="mback">
        <div className={`modal emod ${s(vm.emCls)}`} role="dialog" aria-modal="true" aria-labelledby="emT">
          <div className="mhd">
            <h2 id="emT" className="emH">
              {`${s(vm.emTitle)}`}
              <span className="mcnt" aria-label={`${s(vm.emCount)} selected`}>
                {`${s(vm.emCount)}`}
              </span>
            </h2>
            <IconButton className="mx" aria-label="Close" onClick={vm.emClose}>
              <IconClose />
            </IconButton>
          </div>
          <div className="mb emB">
            {vm.emDD && (<>
              <button className="mscrim" tabIndex="-1" aria-label="Close menu" onClick={vm.emDDClose} />
            </>)}
            {vm.emIsB && (<>
              <p className="emNote">
                {"Tick a field to change it. Fields you leave unticked keep their current values."}
              </p>
            </>)}
            {(vm.emRows||[]).map((r,i0)=>(<Fragment key={i0}>
              {r?.head && (<>
                <div className="emSec">
                  {`${s(r?.headT)}`}
                </div>
              </>)}
              {r?.field && (<>
                <div className={`emRow ${s(r?.cls)}`}>
                  {r?.chk && (<>
                    <label className="emChk">
                      <input type="checkbox" checked={r?.on} onChange={r?.toggle} aria-label={r?.chkLbl} />
                    </label>
                  </>)}
                  <div className="emCtrls">
                    {(r?.ctrls||[]).map((c,i1)=>(<Fragment key={i1}>
                      <div className={`emC ${s(c?.w)}`}>
                        {c?.lab && (<>
                          <label className="fl">
                            {`${s(c?.label)}`}
                            {c?.req && (<>
                              <span className="req">
                                {"*"}
                              </span>
                            </>)}
                            {c?.hasTag && (<>
                              <span className="emTag">
                                {`${s(c?.tag)}`}
                              </span>
                            </>)}
                          </label>
                        </>)}
                        {c?.isSel && (<>
                          <button className={`inp emSel ${s(c?.selCls)}`} disabled={c?.dis} aria-haspopup="listbox" onClick={c?.toggle}>
                            {c?.hasAv && (<>
                              <span className="emAv" style={sty(c?.avSt)}>
                                {`${s(c?.avIni)}`}
                              </span>
                            </>)}
                            <span className={`emSelT ${s(c?.phCls)}`}>
                              {`${s(c?.disp)}`}
                            </span>
                            <svg className="car" width="16" height="16" viewBox="0 0 256 256" aria-hidden="true">
                              <path fill="currentColor" d="m213.66 101.66l-80 80a8 8 0 0 1-11.32 0l-80-80a8 8 0 0 1 11.32-11.32L128 164.69l74.34-74.35a8 8 0 0 1 11.32 11.32" />
                            </svg>
                          </button>
                          {c?.open && (<>
                            <div className="menu emDDm" role="listbox">
                              {c?.search && (<>
                                <div className="emSrch">
                                  <IconMagnifier />
                                  <input className="inp" placeholder="Search by name" value={c?.q} onChange={c?.onQ} autoFocus="" />
                                </div>
                              </>)}
                              <div className="emOpts">
                                {(c?.opts||[]).map((op,i2)=>(<Fragment key={i2}>
                                  <button className={`mi ${s(op?.cls)}`} role="option" onClick={op?.pick}>
                                    {op?.av && (<>
                                      <span className="emAv" style={sty(op?.st)}>
                                        {`${s(op?.ini)}`}
                                      </span>
                                    </>)}
                                    <span className="emOt">
                                      {`${s(op?.t)}`}
                                    </span>
                                    {op?.hasMeta && (<>
                                      <span className="emMeta">
                                        {`${s(op?.meta)}`}
                                      </span>
                                    </>)}
                                  </button>
                                </Fragment>))}
                                {c?.none && (<>
                                  <div className="emNone">
                                    {"No matches"}
                                  </div>
                                </>)}
                              </div>
                            </div>
                          </>)}
                        </>)}
                        {c?.isCombo && (<>
                          <div className="emCombo">
                            <IconMagnifier />
                            <input className="inp" placeholder={c?.ph} value={c?.v} disabled={c?.dis} onChange={c?.onIn} onFocus={c?.onFocus} onClick={c?.onFocus} />
                            {c?.hasClear && (<>
                              <IconButton className="clr" aria-label="Clear" onClick={c?.clear}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                                  <path d="M6 6l12 12M18 6 6 18" />
                                </svg>
                              </IconButton>
                            </>)}
                          </div>
                          {c?.open && (<>
                            <div className="menu emDDm" role="listbox">
                              <div className="emOpts">
                                {(c?.opts||[]).map((op,i2)=>(<Fragment key={i2}>
                                  <button className={`mi ${s(op?.cls)}`} role="option" onClick={op?.pick}>
                                    <span className="emOt">
                                      {`${s(op?.t)}`}
                                    </span>
                                    {op?.hasMeta && (<>
                                      <span className="emMeta">
                                        {`${s(op?.meta)}`}
                                      </span>
                                    </>)}
                                  </button>
                                </Fragment>))}
                                {c?.none && (<>
                                  <div className="emNone">
                                    {"No matches"}
                                  </div>
                                </>)}
                              </div>
                            </div>
                          </>)}
                        </>)}
                        {c?.isDate && (<>
                          <div className="dpk">
                            <input className="inp dpT" readOnly="" placeholder="MM/DD/YYYY" value={c?.vF} disabled={c?.dis} onClick={c?.dpOpen} />
                            <input type="date" className="dpN" tabIndex="-1" aria-hidden="true" value={c?.v} disabled={c?.dis} onChange={c?.ch} />
                            <button className="dpB" type="button" aria-label="Open calendar" disabled={c?.dis} onClick={c?.dpOpen}>
                              <IconOpenCalendar />
                            </button>
                          </div>
                        </>)}
                        {c?.isText && (<>
                          <input className="inp" value={c?.v} placeholder={c?.ph} disabled={c?.dis} onChange={c?.ch} />
                        </>)}
                        {c?.isMoney && (<>
                          <div className="emMoney">
                            <span aria-hidden="true">
                              {"$"}
                            </span>
                            <input className="inp" inputMode="decimal" value={c?.v} placeholder={c?.ph} disabled={c?.dis} onChange={c?.ch} />
                          </div>
                        </>)}
                        {c?.isTa && (<>
                          <textarea className="inp bmTa" value={c?.v} placeholder={c?.ph} disabled={c?.dis} onChange={c?.ch} />
                          <span className="bmCnt">
                            {`${s(c?.len)}`}
                          </span>
                        </>)}
                        {c?.isYn && (<>
                          <div className="emSeg" role="group">
                            <button className={c?.yCls} disabled={c?.dis} onClick={c?.yes}>
                              {"Yes"}
                            </button>
                            <button className={c?.nCls} disabled={c?.dis} onClick={c?.no}>
                              {"No"}
                            </button>
                          </div>
                        </>)}
                        {c?.isAuto && (<>
                          <div className="emAuto">
                            <button className={`emTog ${s(c?.togCls)}`} role="switch" aria-checked={c?.togStr} aria-label={c?.swLbl} disabled={c?.dis} onClick={c?.tog}>
                              <span />
                            </button>
                            <b>
                              {`${s(c?.swLbl)}`}
                            </b>
                            {c?.hasAutoTag && (<>
                              <span className="emTag">
                                {`${s(c?.autoTag)}`}
                              </span>
                            </>)}
                            <span className="emDot" aria-hidden="true" />
                            <span>
                              {`${s(c?.swTxt)}`}
                            </span>
                          </div>
                        </>)}
                        {c?.isTxt && (<>
                          <span className="emTxt">
                            {`${s(c?.txt)}`}
                          </span>
                        </>)}
                        {c?.hasHint && (<>
                          <span className="emHint">
                            {`${s(c?.hint)}`}
                          </span>
                        </>)}
                      </div>
                    </Fragment>))}
                  </div>
                  {r?.del && (<>
                    <IconButton className="emDel" data-tip="Remove field" aria-label={r?.delLbl} onClick={r?.remove}>
                      <svg width="18" height="18" viewBox="0 0 256 256" aria-hidden="true">
                        <path fill="currentColor" d="M216 48h-40v-8a24 24 0 0 0-24-24h-48a24 24 0 0 0-24 24v8H40a8 8 0 0 0 0 16h8v144a16 16 0 0 0 16 16h128a16 16 0 0 0 16-16V64h8a8 8 0 0 0 0-16M96 40a8 8 0 0 1 8-8h48a8 8 0 0 1 8 8v8H96Zm96 168H64V64h128Zm-80-104v64a8 8 0 0 1-16 0v-64a8 8 0 0 1 16 0m48 0v64a8 8 0 0 1-16 0v-64a8 8 0 0 1 16 0" />
                      </svg>
                    </IconButton>
                  </>)}
                </div>
              </>)}
            </Fragment>))}
            {vm.emA && (<>
              <div className="emAddW">
                <button className={`emAdd ${s(vm.emAddCls)}`} disabled={vm.emAddDis} aria-haspopup="menu" onClick={vm.emAddToggle}>
                  <svg width="16" height="16" viewBox="0 0 256 256" aria-hidden="true">
                    <path fill="currentColor" d="M224 128a8 8 0 0 1-8 8h-80v80a8 8 0 0 1-16 0v-80H40a8 8 0 0 1 0-16h80V40a8 8 0 0 1 16 0v80h80a8 8 0 0 1 8 8" />
                  </svg>
                  {"Add new field"}
                </button>
                {vm.emAddOpen && (<>
                  <div className="menu emMenu" role="menu">
                    <div className="emSrch">
                      <IconMagnifier />
                      <input className="inp" placeholder="Search fields" value={vm.emAddQ} onChange={vm.emAddQCh} autoFocus="" />
                    </div>
                    <div className="emOpts">
                      {(vm.emAddOpts||[]).map((ao,i0)=>(<Fragment key={i0}>
                        <button className={`mi ${s(ao?.offCls)}`} role="menuitem" disabled={ao?.off} onClick={ao?.pick}>
                          <span className="emOt">
                            {`${s(ao?.t)}`}
                          </span>
                          {ao?.hasMeta && (<>
                            <span className="emMeta">
                              {`${s(ao?.meta)}`}
                            </span>
                          </>)}
                        </button>
                      </Fragment>))}
                      {vm.emAddNone && (<>
                        <div className="emNone">
                          {"No fields match"}
                        </div>
                      </>)}
                    </div>
                  </div>
                </>)}
              </div>
            </>)}
          </div>
          <div className="ft">
            {vm.emIsB && (<>
              <span className="emFt">
                {`${s(vm.emFt)}`}
              </span>
            </>)}
            <Button onClick={vm.emClose}>
              {"Hang on a sec.."}
            </Button>
            <Button variant="primary" disabled={vm.emDis} onClick={vm.emGo}>
              {`${s(vm.emPri)}`}
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
