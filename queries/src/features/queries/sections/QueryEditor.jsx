import { Fragment } from 'react';
import { s, sty } from '../../../lib/dc.js';
import { IconCheck, IconCheckBold, IconCheckSmall, IconCloseResults, IconDirectLinks, IconDirectLinksSmall, IconFlatList, IconFlatListSmall, IconGroupSelected, IconInsertClause, IconItemType, IconSearch, IconTree, IconTreeSmall, TileDeliverable, TileEngagement, TileWorkItem, TileWorkstream } from '../../../components/icons';
import { IconButton } from '../../../components/ui';

/** Query Editor section of the Queries page. Receives the page view-model (`vm`) from useQueriesPage(). */
export default function QueryEditor({ vm }) {
  return (
    <>
      <div className={`edwrap ${s(vm.edCls)}`} ref={vm.edRef} style={sty(vm.edStyle)}>
        <div className="qtRow">
          <span className="qtL" id="qtl">
            {"Type of query"}
          </span>
          <div className="dd" style={sty("width:300px")}>
            <button className="ddb" aria-haspopup="listbox" aria-labelledby="qtl" aria-expanded={vm.qtStr} onClick={vm.qtToggle}>
              <span className="qti">
                {vm.qtFlat && (<>
                  <IconFlatList />
                </>)}
                {vm.qtLinks && (<>
                  <IconDirectLinks />
                </>)}
                {vm.qtTree && (<>
                  <IconTree />
                </>)}
              </span>
              <span className="v">
                {`${s(vm.qtText)}`}
              </span>
              <IconItemType />
            </button>
            {vm.qtOpen && (<>
              <div className="menu ddm qtm" role="listbox">
                <div className="mlist">
                  <button role="option" className={vm.qtFlatMi} onClick={vm.pickFlat}>
                    <IconFlatListSmall />
                    <span className="qtx">
                      <b>
                        {"Flat list"}
                      </b>
                      <span>
                        {"Workstreams or work items in a single list"}
                      </span>
                    </span>
                    <span className="mck">
                      <IconCheck />
                    </span>
                  </button>
                  <button role="option" className={vm.qtLinksMi} onClick={vm.pickLinks}>
                    <IconDirectLinksSmall />
                    <span className="qtx">
                      <b>
                        {"Items and direct links"}
                      </b>
                      <span>
                        {"Top-level items plus the items they link to, one level deep"}
                      </span>
                    </span>
                    <span className="mck">
                      <IconCheck />
                    </span>
                  </button>
                  <button role="option" className={vm.qtTreeMi} onClick={vm.pickTree}>
                    <IconTreeSmall />
                    <span className="qtx">
                      <b>
                        {"Tree of items"}
                      </b>
                      <span>
                        {"Engagements → workstreams → work items and deliverables"}
                      </span>
                    </span>
                    <span className="mck">
                      <IconCheck />
                    </span>
                  </button>
                </div>
              </div>
            </>)}
          </div>
        </div>
        {(vm.grids||[]).map((g,i0)=>(<Fragment key={i0}>
          <div className={`gsec ${s(g?.secCls)}`}>
            <div className="cltool">
              <span className="gridT">
                {`${s(g?.title)}`}
              </span>
              <span style={sty("flex:1")} />
              {g?.hasVt && (<>
                <span className="cntQ">
                  {`${s(g?.validLabel)}`}
                </span>
              </>)}
            </div>
            <div className="clbox" role="table" aria-label="Query clauses">
              <div className="clh" role="row" style={sty(g?.gridEd)}>
                <span />
                <span />
                <span className="grpW" data-tip={g?.groupHint}>
                  <IconButton className="grpB" disabled={g?.grpDis} onClick={g?.groupSel} aria-label="Group selected clauses">
                    <IconGroupSelected />
                  </IconButton>
                </span>
                <span />
                <span>
                  {"And/Or"}
                </span>
                <span>
                  {"Field"}
                  <span className="req">
                    {"*"}
                  </span>
                </span>
                <span>
                  {"Operator"}
                </span>
                <span>
                  {"Value"}
                </span>
              </div>
              {g?.typeShown && (<>
                <div className="cl fixedR" role="row" style={sty(g?.gridEd)}>
                  <IconButton className="sm add" aria-label="Insert clause after Item type" title="Insert clause below" disabled={g?.noVt} onClick={g?.addFirst}>
                    <IconInsertClause />
                  </IconButton>
                  <IconButton className="sm rm" aria-label="Remove Item type clause" title="Remove clause" onClick={g?.removeType}>
                    <IconCloseResults />
                  </IconButton>
                  <span />
                  <span />
                  <span />
                  <div className="ddb lockd" aria-disabled="true">
                    <span className="v">
                      {"Item type"}
                    </span>
                  </div>
                  <div className="dd">
                    <button className="ddb" aria-haspopup="listbox" aria-label="Item type operator" aria-expanded={g?.vtOpStr} onClick={g?.vtOpToggle}>
                      <span className="v">
                        {`${s(g?.opLabel)}`}
                      </span>
                      <IconItemType />
                    </button>
                    {g?.vtOpOpen && (<>
                      <div className="menu ddm" role="listbox">
                        <div className="mlist">
                          <button role="option" aria-selected="true" className="mi on" onClick={vm.closeAll}>
                            <span className="lb">
                              {`${s(g?.opLabel)}`}
                            </span>
                            <span className="mck">
                              <IconCheck />
                            </span>
                          </button>
                        </div>
                      </div>
                    </>)}
                  </div>
                  <span style={sty("min-width:0")}>
                    {g?.typeEdit && (<>
                      <div className="dd">
                        <button className="ddb vbox" aria-haspopup="listbox" aria-label="Item type value" aria-expanded={g?.vtStr} onClick={g?.vtToggle}>
                          <span className={`v vch ${s(g?.vtCls)}`}>
                            {g?.hasTypes && (<>
                              {(g?.typeChips||[]).map((x,i1)=>(<Fragment key={i1}>
                                <span className="chip">
                                  {`${s(x?.t)}`}
                                </span>
                              </Fragment>))}
                            </>)}
                            {g?.noTypes && (<>
                              {"Select item types"}
                            </>)}
                          </span>
                          <IconItemType />
                        </button>
                        {g?.vtOpen && (<>
                          <div className="menu ddm" role="listbox" aria-multiselectable="true">
                            <div className="mlist">
                              {(g?.typeOpts||[]).map((o,i1)=>(<Fragment key={i1}>
                                <button role="option" aria-selected={o?.on} className={o?.cls} onClick={o?.pick}>
                                  <span className="bx">
                                    <IconCheckSmall />
                                  </span>
                                  <span className="tIco">
                                    {o?.tEN && (<>
                                      <TileEngagement />
                                    </>)}
                                    {o?.tWS && (<>
                                      <TileWorkstream />
                                    </>)}
                                    {o?.tWI && (<>
                                      <TileWorkItem />
                                    </>)}
                                    {o?.tDL && (<>
                                      <TileDeliverable />
                                    </>)}
                                  </span>
                                  <span className="lb">
                                    {`${s(o?.label)}`}
                                  </span>
                                </button>
                              </Fragment>))}
                            </div>
                          </div>
                        </>)}
                      </div>
                    </>)}
                    {g?.typeLocked && (<>
                      <div className="ddb lockd" title="Fixed by the tree type">
                        <span className="v">
                          {`${s(g?.vtText)}`}
                        </span>
                      </div>
                    </>)}
                  </span>
                </div>
              </>)}
              {(g?.clauses||[]).map((c,i1)=>(<Fragment key={i1}>
                <div className={`cl ${s(c?.rowCls)}`} role="row" style={sty(c?.gs)}>
                  <IconButton className="sm add" aria-label={c?.addLabel} title="Insert clause below" onClick={c?.add}>
                    <IconInsertClause />
                  </IconButton>
                  <IconButton className="sm rm" aria-label={c?.removeLabel} title="Remove clause" onClick={c?.remove}>
                    <IconCloseResults />
                  </IconButton>
                  <label className="cbx">
                    <span className="sr">
                      {"Select clause"}
                    </span>
                    <input type="checkbox" className="cb cbH" checked={c?.checked} onChange={c?.toggleSel} />
                    <span className="bx" aria-hidden="true">
                      <IconCheckBold />
                      <svg className="dash" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round">
                        <path d="M6 12h12" />
                      </svg>
                    </span>
                  </label>
                  <span className="gut">
                    {(c?.markers||[]).map((m,i2)=>(<Fragment key={i2}>
                      <span className={m?.cls}>
                        {m?.show && (<>
                          <button className="ugb" aria-label="Ungroup clauses" data-tip="Ungroup clauses" onClick={m?.ungroup}>
                            <IconGroupSelected />
                          </button>
                        </>)}
                      </span>
                    </Fragment>))}
                  </span>
                  <span>
                    {c?.first && (<>
                      <span className="aoFix">
                        {"And"}
                      </span>
                    </>)}
                    {c?.notFirst && (<>
                      <div className="dd">
                        <button className="ddb " aria-haspopup="listbox" aria-expanded={c?.aoStr} onClick={c?.aoToggle}>
                          <span className="v">
                            {`${s(c?.andOr)}`}
                          </span>
                          <IconItemType />
                        </button>
                        {c?.aoOpen && (<>
                          <div className="menu ddm" role="listbox">
                            <div className="mlist">
                              {(c?.aoOpts||[]).map((o,i2)=>(<Fragment key={i2}>
                                <button role="option" className={o?.cls} onClick={o?.pick}>
                                  <span className="lb">
                                    {`${s(o?.label)}`}
                                  </span>
                                  <span className="mck">
                                    <IconCheck />
                                  </span>
                                </button>
                              </Fragment>))}
                            </div>
                          </div>
                        </>)}
                      </div>
                    </>)}
                  </span>
                  <div className="dd">
                    <button className="ddb " aria-haspopup="listbox" aria-expanded={c?.fStr} onClick={c?.fToggle}>
                      <span className={`v ${s(c?.fieldCls)}`}>
                        {`${s(c?.fieldLabel)}${s(c?.fieldPh)}`}
                      </span>
                      <IconItemType />
                    </button>
                    {c?.fOpen && (<>
                      <div className="menu ddm" role="listbox">
                        <label className="msearch">
                          <IconSearch />
                          <span className="sr">
                            {"Search"}
                          </span>
                          <input type="text" placeholder="Search…" value={vm.ddQ} onChange={vm.onDdQ} />
                        </label>
                        <div className="mlist">
                          {(c?.fOpts||[]).map((o,i2)=>(<Fragment key={i2}>
                            <button role="option" className={o?.cls} onClick={o?.pick}>
                              <span className="lb">
                                {`${s(o?.label)}`}
                              </span>
                              <span className="ty">
                                {`${s(o?.type)}`}
                              </span>
                            </button>
                          </Fragment>))}
                          {c?.fEmpty && (<>
                            <div className="mempty">
                              {"No fields match"}
                            </div>
                          </>)}
                        </div>
                      </div>
                    </>)}
                  </div>
                  <div className="dd">
                    <button className="ddb " aria-haspopup="listbox" aria-expanded={c?.oStr} onClick={c?.oToggle} disabled={c?.oDis}>
                      <span className="v">
                        {`${s(c?.opLabel)}`}
                      </span>
                      <IconItemType />
                    </button>
                    {c?.oOpen && (<>
                      <div className="menu ddm" role="listbox">
                        <div className="mlist">
                          {(c?.oOpts||[]).map((o,i2)=>(<Fragment key={i2}>
                            <button role="option" className={o?.cls} onClick={o?.pick}>
                              <span className="lb">
                                {`${s(o?.label)}`}
                              </span>
                              <span className="mck">
                                <IconCheck />
                              </span>
                            </button>
                          </Fragment>))}
                        </div>
                      </div>
                    </>)}
                  </div>
                  <span style={sty("min-width:0")}>
                    {c?.noField && (<>
                      <input className="inp" disabled="" aria-label="Value" style={sty("background:var(--el)")} />
                    </>)}
                    {c?.hasField && (<>
                      {c?.noV && (<>
                        <input className="inp" disabled="" aria-label="Value" placeholder="No value needed" style={sty("background:var(--el)")} />
                      </>)}
                      {c?.vEnum && (<>
                        <div className="dd">
                          <button className="ddb vbox" aria-haspopup="listbox" aria-expanded={c?.vStr} onClick={c?.vToggle}>
                            <span className={`v vch ${s(c?.valCls)}`} title={c?.valueLabel}>
                              {c?.multi && (<>
                                {(c?.vChips||[]).map((x,i2)=>(<Fragment key={i2}>
                                  <span className="chip">
                                    {`${s(x?.t)}`}
                                  </span>
                                </Fragment>))}
                                {c?.hasVMore && (<>
                                  <span className="chip">
                                    {`${s(c?.vMore)}`}
                                  </span>
                                </>)}
                              </>)}
                              {`${s(c?.vSingle)}${s(c?.valuePh)}`}
                            </span>
                            <IconItemType />
                          </button>
                          {c?.vOpen && (<>
                            <div className="menu ddm" role="listbox">
                              {c?.vSearch && (<>
                                <label className="msearch">
                                  <IconSearch />
                                  <span className="sr">
                                    {"Search"}
                                  </span>
                                  <input type="text" placeholder="Search values…" value={vm.ddQ} onChange={vm.onDdQ} />
                                </label>
                              </>)}
                              <div className="mlist">
                                {(c?.vOpts||[]).map((o,i2)=>(<Fragment key={i2}>
                                  <button role="option" aria-selected={o?.on} className={o?.cls} onClick={o?.pick}>
                                    {c?.multi && (<>
                                      <span className="bx">
                                        <IconCheckSmall />
                                      </span>
                                    </>)}
                                    <span className="lb">
                                      {`${s(o?.label)}`}
                                    </span>
                                    {c?.single && (<>
                                      <span className="mck">
                                        <IconCheck />
                                      </span>
                                    </>)}
                                  </button>
                                </Fragment>))}
                              </div>
                            </div>
                          </>)}
                        </div>
                      </>)}
                      {c?.vText && (<>
                        <input className="inp vbox" aria-label="Value" placeholder="Type a value" value={c?.inputVal} onChange={c?.onInput} />
                      </>)}
                      {c?.vNum && (<>
                        <input className="inp vbox" type="number" aria-label="Value" placeholder="0" value={c?.inputVal} onChange={c?.onInput} />
                      </>)}
                      {c?.vDate && (<>
                        <input className="inp vbox" aria-label="Value" placeholder={c?.datePh} value={c?.inputVal} onChange={c?.onInput} />
                      </>)}
                    </>)}
                  </span>
                </div>
              </Fragment>))}
              {g?.noVt && (<>
                <div className="mempty" style={sty("padding:20px 24px")}>
                  {"Choose an item type to start adding clauses."}
                </div>
              </>)}
              {g?.noClauses && (<>
                <div className="mempty clEmpty">
                  {"No clauses yet — add one to start filtering."}
                </div>
              </>)}
            </div>
            {g?.hasVt && (<>
              <button className="addc" onClick={g?.addClause}>
                <IconInsertClause />
                {"Add new clause"}
              </button>
            </>)}
            {g?.showOpts && (<>
              <div className="lopts below">
                {vm.qtLinks && (<>
                  <div className="lgrp">
                    <span className="lgl">
                      {"Return"}
                    </span>
                    {(vm.linkModes||[]).map((o,i1)=>(<Fragment key={i1}>
                      <label className="rad">
                        <input type="radio" name="lmode" checked={o?.on} onChange={o?.pick} />
                        <span>
                          {`${s(o?.label)}`}
                        </span>
                      </label>
                    </Fragment>))}
                  </div>
                  <div className="lgrp">
                    <span className="lgl">
                      {"Types of links"}
                    </span>
                    <label className="rad">
                      <input type="radio" name="ltype" checked={vm.linkAnyOn} onChange={vm.pickLinkAny} />
                      <span>
                        {"Return links of any type"}
                      </span>
                    </label>
                    <label className="rad">
                      <input type="radio" name="ltype" checked={vm.linkSelOn} onChange={vm.pickLinkSel} />
                      <span>
                        {"Return selected link types"}
                      </span>
                    </label>
                    {vm.linkSelMode && (<>
                      <div className="ltypes">
                        {(vm.linkTypeOpts||[]).map((o,i1)=>(<Fragment key={i1}>
                          <label className="cbx ltc">
                            <input type="checkbox" className="cb cbH" checked={o?.on} onChange={o?.toggle} />
                            <span className="bx" aria-hidden="true">
                              <IconCheckBold />
                            </span>
                            <span className="ltx">
                              <b>
                                {`${s(o?.label)}`}
                              </b>
                            </span>
                          </label>
                        </Fragment>))}
                        {vm.noLinkTypes && (<>
                          <span className="lnote">
                            {`${s(vm.linkTypesNote)}`}
                          </span>
                        </>)}
                      </div>
                    </>)}
                  </div>
                </>)}
                {vm.qtTree && (<>
                  <div className="lgrp">
                    <span className="lgl">
                      {"Type of tree"}
                    </span>
                    <div className="ddb treeT" style={sty("max-width:460px")}>
                      <span className="v">
                        {"Parent / Child — Engagement → Workstream → Work item, Deliverable"}
                      </span>
                    </div>
                  </div>
                  <div className="lgrp">
                    <span className="lgl">
                      {"Filter options"}
                    </span>
                    <label className="rad">
                      <input type="radio" name="tmatch" checked={vm.treeTop} onChange={vm.pickTreeTop} />
                      <span>
                        {"Match top-level items first"}
                      </span>
                    </label>
                    <label className="rad">
                      <input type="radio" name="tmatch" checked={vm.treeLinked} onChange={vm.pickTreeLinked} />
                      <span>
                        {"Match linked items first"}
                      </span>
                    </label>
                  </div>
                </>)}
              </div>
            </>)}
          </div>
        </Fragment>))}
      </div>
    </>
  );
}
