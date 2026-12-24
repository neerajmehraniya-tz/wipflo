import { Fragment } from 'react';
import { s, sty } from '../../../lib/dc.js';
import { IconArrowDown, IconArrowUp, IconCloseResults, IconMagnifierSmall, IconSearchQueries, IconSortUpDown, TileDeliverable, TileEngagement, TileWorkItem, TileWorkstream } from '../../../components/icons';
import { Button, IconButton } from '../../../components/ui';
import ColumnsPanel from './ColumnsPanel.jsx';

/** Results Pane section of the Queries page. Receives the page view-model (`vm`) from useQueriesPage(). */
export default function ResultsPane({ vm }) {
  return (
    <>
      <div className={`resPane ${s(vm.resPaneCls)}`}>
        {vm.splitMode && (<>
          <div className={`spl ${s(vm.splCls)}`} role="separator" aria-orientation="horizontal" aria-label="Resize query results" title="Drag to resize · double-click to reset" tabIndex="0" onPointerDown={vm.splDown} onPointerMove={vm.splMove} onPointerUp={vm.splUp} onPointerCancel={vm.splUp} onKeyDown={vm.splKey} onDoubleClick={vm.splReset}>
            <span className="splG" />
          </div>
        </>)}
        {vm.splitMode && (<>
          <div className="rpH" role="status">
            <span className="rpTxt" aria-label={`Query results, ${s(vm.resultLabel)}`}>
              {"Query results"}
              <span className="tc">
                {`${s(vm.resultCount)}`}
              </span>
            </span>
            {vm.edStale && (<>
              <span className="note">
                <span style={sty("width:7px;height:7px;border-radius:50%;background:#DC6803")} />
                {"Clauses changed — run again to refresh"}
              </span>
            </>)}
            <span style={sty("flex:1")} />
            <button className="lnk" onClick={vm.goResults}>
              {"Open in Results tab"}
            </button>
            <IconButton className="sm" aria-label="Close results" title="Close results" onClick={vm.closeRun}>
              <IconCloseResults />
            </IconButton>
          </div>
        </>)}
        {vm.noVt && (<>
          <div className="emptyQ">
            <span className="ico">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 20h4L19 9l-4-4L4 16v4Z" />
                <path d="m14 6 4 4" />
              </svg>
            </span>
            <h2>
              {"Nothing to run yet"}
            </h2>
            <p>
              {"Choose what you’re querying and add at least one clause in the Editor tab."}
            </p>
            <Button variant="primary" onClick={vm.goEditor}>
              {"Open editor"}
            </Button>
          </div>
        </>)}
        {vm.needClause && (<>
          <div className="emptyQ">
            <span className="ico">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 5h18l-7 8v6l-4 2v-8L3 5Z" />
              </svg>
            </span>
            <h2>
              {"Add a clause to see results"}
            </h2>
            <p>
              {"Query type alone doesn’t filter anything. Add at least one clause below Query type, then run the query."}
            </p>
            <Button variant="primary" onClick={vm.goEditor}>
              {"Open editor"}
            </Button>
          </div>
        </>)}
        {vm.resReady && (<>
          <div className="barQ">
            <label className="srch">
              <IconSearchQueries />
              <span className="sr">
                {"Search results"}
              </span>
              <input type="search" placeholder="Search results…" value={vm.rq} onChange={vm.onRq} />
            </label>
            {vm.hasNote && (<>
              <span className="note">
                <span style={sty("width:7px;height:7px;border-radius:50%;background:#DC6803")} />
                {`${s(vm.resultsNote)}`}
              </span>
            </>)}
            <span style={sty("flex:1")} />
            {vm.hasSub && (<>
              <button className="lnk gy" onClick={vm.expandAll}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m7 15 5 5 5-5M7 9l5-5 5 5" />
                </svg>
                {"Expand all"}
              </button>
              <button className="lnk gy" onClick={vm.collapseAll}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m7 20 5-5 5 5M7 4l5 5 5-5" />
                </svg>
                {"Collapse all"}
              </button>
            </>)}
            {vm.resReady && (<>
              <div style={sty("position:relative")}>
                <Button aria-haspopup="true" aria-expanded={vm.colsOpenStr} onClick={vm.toggleCols}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="4" width="18" height="16" rx="2" />
                    <path d="M9 4v16M15 4v16" />
                  </svg>
                  {"Columns"}
                </Button>
                {vm.colsOpen && <ColumnsPanel vm={vm} />}
              </div>
            </>)}
          </div>
          {vm.hasSub && (<>
            <div className="cntRow">
              <span className="cntTxt">
                {`${s(vm.resultSub)}`}
              </span>
            </div>
          </>)}
          {vm.resReady && (<>
            <div className="tbox" onScroll={vm.onScroll} role="region" aria-label="Query results" tabIndex="0">
              <div role="table" aria-label="Query results" style={sty(vm.tableW)}>
                {vm.resizing && (<>
                  <div className="rzguide" style={sty(vm.guide)} aria-hidden="true" />
                </>)}
                <div role="row" className="rowP hd" style={sty(`grid-template-columns:${s(vm.grid)}`)}>
                  <div role="columnheader" className="c qcH" aria-label="Quick info" />
                  {(vm.headers||[]).map((h,i0)=>(<Fragment key={i0}>
                    <div role="columnheader" className={`c ${s(h?.cls)}${s(h?.dropCls)}`} aria-sort={h?.aria} draggable="true" onDragStart={h?.dragStart} onDragOver={h?.dragOver} onDrop={h?.drop} onDragEnd={h?.dragEnd} title="Drag to reorder">
                      <span className="grip" aria-hidden="true">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <circle cx="9" cy="6" r="1" fill="currentColor" />
                          <circle cx="15" cy="6" r="1" fill="currentColor" />
                          <circle cx="9" cy="12" r="1" fill="currentColor" />
                          <circle cx="15" cy="12" r="1" fill="currentColor" />
                          <circle cx="9" cy="18" r="1" fill="currentColor" />
                          <circle cx="15" cy="18" r="1" fill="currentColor" />
                        </svg>
                      </span>
                      <button className={`sbP ${s(h?.sortCls)}`} onClick={h?.sort} title={h?.hint}>
                        {`${s(h?.label)}`}
                        <span className="si">
                          <span className="bo">
                            <IconSortUpDown />
                          </span>
                          <span className="up">
                            <IconArrowUp />
                          </span>
                          <span className="dn">
                            <IconArrowDown />
                          </span>
                        </span>
                      </button>
                      <button className={`rz${s(h?.rzOn)}`} aria-label={h?.rzLabel} onPointerDown={h?.rzDown} onPointerMove={h?.rzMove} onPointerUp={h?.rzUp} onDoubleClick={h?.rzReset} onKeyDown={h?.rzKey} />
                    </div>
                  </Fragment>))}
                  <div role="columnheader" className="c fill" aria-hidden="true" />
                </div>
                {(vm.rows||[]).map((r,i0)=>(<Fragment key={i0}>
                  <div role="row" className={`rowP trP ${s(r?.selCls)}`} aria-selected={r?.selStr} style={sty(`grid-template-columns:${s(vm.grid)}`)} onClick={r?.click}>
                    <div role="cell" className="c qc">
                      {r?.hasQi && (<>
                        <span className={`qi ${s(r?.qiCls)}`} data-tip={r?.qiTip} role="img" aria-label={r?.qiTip}>
                          {r?.qRocket && (<>
                            <button className="qiB" aria-label="Quick Publish" onClick={r?.qiAct}>
                              <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true" className="">
                                <path fill="currentColor" d="M223.85 47.12a16 16 0 0 0-15-15c-12.58-.75-44.73.4-71.41 27.07L132.69 64H74.36A15.9 15.9 0 0 0 63 68.68L28.7 103a16 16 0 0 0 9.07 27.16l38.47 5.37l44.21 44.21l5.37 38.49a15.94 15.94 0 0 0 10.78 12.92a16.1 16.1 0 0 0 5.1.83a15.9 15.9 0 0 0 11.3-4.68l34.32-34.3a15.9 15.9 0 0 0 4.68-11.36v-58.33l4.77-4.77c26.68-26.68 27.83-58.83 27.08-71.42M74.36 80h42.33l-39.53 39.52L40 114.34Zm74.41-9.45a76.65 76.65 0 0 1 59.11-22.47a76.46 76.46 0 0 1-22.42 59.16L128 164.68L91.32 128ZM176 181.64L141.67 216l-5.19-37.17L176 139.31Zm-74.16 9.5C97.34 201 82.29 224 40 224a8 8 0 0 1-8-8c0-42.29 23-57.34 32.86-61.85a8 8 0 0 1 6.64 14.56c-6.43 2.93-20.62 12.36-23.12 38.91c26.55-2.5 36-16.69 38.91-23.12a8 8 0 1 1 14.56 6.64Z" />
                              </svg>
                            </button>
                          </>)}
                          {r?.qHold && (<>
                            <button className="qiB" aria-label={r?.qiTip} onClick={r?.qiAct}>
                              <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true">
                                <path fill="currentColor" d="M200 32h-40a16 16 0 0 0-16 16v160a16 16 0 0 0 16 16h40a16 16 0 0 0 16-16V48a16 16 0 0 0-16-16m0 176h-40V48h40ZM96 32H56a16 16 0 0 0-16 16v160a16 16 0 0 0 16 16h40a16 16 0 0 0 16-16V48a16 16 0 0 0-16-16m0 176H56V48h40Z" />
                              </svg>
                            </button>
                          </>)}
                          {r?.qSnooze && (<>
                            <button className="qiB" aria-label={r?.qiTip} onClick={r?.qiAct}>
                              <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true">
                                <path fill="currentColor" d="M128 40a96 96 0 1 0 96 96a96.11 96.11 0 0 0-96-96m0 176a80 80 0 1 1 80-80a80.09 80.09 0 0 1-80 80M61.66 37.66l-32 32a8 8 0 0 1-11.32-11.32l32-32a8 8 0 0 1 11.32 11.32m176 32a8 8 0 0 1-11.32 0l-32-32a8 8 0 0 1 11.32-11.32l32 32a8 8 0 0 1 0 11.32M184 128a8 8 0 0 1 0 16h-56a8 8 0 0 1-8-8V80a8 8 0 0 1 16 0v48Z" />
                              </svg>
                            </button>
                          </>)}
                          {r?.qErr && (<>
                            <button className="qiB" aria-label={r?.qiTip} onClick={r?.qiAct}>
                              <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true" className="">
                                <path fill="currentColor" d="M120 136V80a8 8 0 0 1 16 0v56a8 8 0 0 1-16 0m112-44.45v72.9a15.86 15.86 0 0 1-4.69 11.31l-51.55 51.55a15.86 15.86 0 0 1-11.31 4.69h-72.9a15.86 15.86 0 0 1-11.31-4.69l-51.55-51.55A15.86 15.86 0 0 1 24 164.45v-72.9a15.86 15.86 0 0 1 4.69-11.31l51.55-51.55A15.86 15.86 0 0 1 91.55 24h72.9a15.86 15.86 0 0 1 11.31 4.69l51.55 51.55A15.86 15.86 0 0 1 232 91.55m-16 0L164.45 40h-72.9L40 91.55v72.9L91.55 216h72.9L216 164.45ZM128 160a12 12 0 1 0 12 12a12 12 0 0 0-12-12" />
                              </svg>
                            </button>
                          </>)}
                          {r?.qWarn && (<>
                            <button className="qiB" aria-label={r?.qiTip} onClick={r?.qiAct}>
                              <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true">
                                <path fill="currentColor" d="M236.8 188.09L149.35 36.22a24.76 24.76 0 0 0-42.7 0L19.2 188.09a23.51 23.51 0 0 0 0 23.72A24.35 24.35 0 0 0 40.55 224h174.9a24.35 24.35 0 0 0 21.33-12.19a23.51 23.51 0 0 0 .02-23.72m-13.87 15.71a8.5 8.5 0 0 1-7.48 4.2H40.55a8.5 8.5 0 0 1-7.48-4.2a7.59 7.59 0 0 1 0-7.72l87.45-151.87a8.75 8.75 0 0 1 15 0l87.45 151.87a7.59 7.59 0 0 1-.04 7.72M120 144v-40a8 8 0 0 1 16 0v40a8 8 0 0 1-16 0m20 36a12 12 0 1 1-12-12a12 12 0 0 1 12 12" />
                              </svg>
                            </button>
                          </>)}
                        </span>
                      </>)}
                    </div>
                    {(r?.cells||[]).map((c,i1)=>(<Fragment key={i1}>
                      <div role="cell" className={`c ${s(c?.cls)}`}>
                        {c?.isTitle && (<>
                          <span className="ttlW" style={sty(c?.indent)}>
                            {c?.hasKids && (<>
                              <button className={`chevB ${s(c?.chevCls)}`} aria-label={c?.togLabel} aria-expanded={c?.openStr} onClick={c?.toggle}>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <path d="m9 6 6 6-6 6" />
                                </svg>
                              </button>
                            </>)}
                            {c?.noKidsTree && (<>
                              <span className="chevSp" />
                            </>)}
                            <span className="tIco" data-tip={c?.tipType} aria-label={c?.tipType} role="img">
                              {c?.tEN && (<>
                                <TileEngagement />
                              </>)}
                              {c?.tWS && (<>
                                <TileWorkstream />
                              </>)}
                              {c?.tWI && (<>
                                <TileWorkItem />
                              </>)}
                              {c?.tDL && (<>
                                <TileDeliverable />
                              </>)}
                            </span>
                            <a href="#" className="nm">
                              {`${s(c?.titleText)}`}
                            </a>
                          </span>
                        </>)}
                        <span className={`t1 ${s(c?.tCls)}`} style={sty(c?.tStyle)}>
                          {`${s(c?.text)}`}
                        </span>
                        <a href="#" className={`lkC ${s(c?.lkCls)}`} onClick={vm.noNav}>
                          {`${s(c?.lk)}`}
                        </a>
                        <span className={`pv ${s(c?.pCls)}`}>
                          <span className="av sm" style={sty(c?.ps)}>
                            {`${s(c?.pi)}`}
                          </span>
                          <span className="t1">
                            {`${s(c?.pn)}`}
                          </span>
                        </span>
                        <span className={`sv ${s(c?.sCls)} ${s(c?.svCls)}`}>
                          <span className="pill" style={sty(c?.pill)}>
                            <span className="dot" style={sty(c?.dot)} />
                            {`${s(c?.st)}`}
                          </span>
                          <span className={`bar ${s(c?.pgCls)}`}>
                            <span className="barf" style={sty(c?.bar)} />
                          </span>
                          <span className={`pct ${s(c?.pgCls)}`}>
                            {`${s(c?.pct)}`}
                          </span>
                        </span>
                        <span className={`chips ${s(c?.chCls)}`}>
                          {(c?.chips||[]).map((x,i2)=>(<Fragment key={i2}>
                            <span className="chip">
                              {`${s(x?.t)}`}
                            </span>
                          </Fragment>))}
                        </span>
                        <span className={`yes ${s(c?.yCls)}`} role="img" aria-label="Yes">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="m5 12 5 5 9-10" />
                          </svg>
                        </span>
                        <span className={`none ${s(c?.nCls)}`}>
                          {"—"}
                        </span>
                        <span className={`tbadge ${s(c?.tyK)} ${s(c?.tyCls)}`}>
                          {`${s(c?.ty)}`}
                        </span>
                        <span className={`prio ${s(c?.prCls)}`} style={sty(c?.prStyle)}>
                          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                            <rect x="1" y="8" width="3" height="5" rx="1" fill="currentColor" />
                            <rect x="5.5" y="5" width="3" height="8" rx="1" fill="currentColor" style={sty(c?.b2)} />
                            <rect x="10" y="2" width="3" height="11" rx="1" fill="currentColor" style={sty(c?.b3)} />
                          </svg>
                          {`${s(c?.pr)}`}
                        </span>
                      </div>
                    </Fragment>))}
                    <div role="cell" className="c fill" aria-hidden="true" />
                  </div>
                </Fragment>))}
                {vm.loadingMore && (<>
                  <div role="status" aria-label="Loading more results">
                    {(vm.shimRows||[]).map((sr,i0)=>(<Fragment key={i0}>
                      <div className="rowP trP shimR" style={sty(`grid-template-columns:${s(vm.grid)}`)} aria-hidden="true">
                        {(sr?.cells||[]).map((sk,i1)=>(<Fragment key={i1}>
                          <div className="c">
                            <span className="sk" style={sty(sk?.w)} />
                          </div>
                        </Fragment>))}
                      </div>
                    </Fragment>))}
                  </div>
                </>)}
                {vm.rEmpty && (<>
                  <div className="empty">
                    <span className="eic">
                      <IconMagnifierSmall />
                    </span>
                    <div className="et">
                      {"No results"}
                    </div>
                    <div className="es">
                      {"Nothing matches this query. Loosen a clause in the Editor, or clear the search."}
                    </div>
                    <Button onClick={vm.goEditor}>
                      {"Edit query"}
                    </Button>
                  </div>
                </>)}
              </div>
            </div>
          </>)}
        </>)}
      </div>
    </>
  );
}
