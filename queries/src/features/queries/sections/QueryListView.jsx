import { Fragment } from 'react';
import { s, sty } from '../../../lib/dc.js';
import { IconArrowDown, IconArrowUp, IconDelete, IconDirectLinks, IconEdit, IconFlatList, IconMagnifierSmall, IconNewQuery, IconQueryActions, IconSearchQueries, IconSortUpDown, IconTree } from '../../../components/icons';
import { FavoritesIllustration, QueriesIllustration, SharedIllustration } from '../../../components/illustrations';
import { Button, EmptyState, IconButton } from '../../../components/ui';

/** Query List View section of the Queries page. Receives the page view-model (`vm`) from useQueriesPage(). */
export default function QueryListView({ vm }) {
  return (
    <>
      <div className="topG">
        <div className="crumbG">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 6h10M4 12h7M4 18h6" />
            <circle cx="17" cy="15" r="3.2" />
            <path d="m19.4 17.4 2.3 2.3" />
          </svg>
          <span>
            {"Management"}
          </span>
          <span aria-hidden="true">
            {"/"}
          </span>
          <h1>
            {"Queries"}
          </h1>
        </div>
        <span style={sty("flex:1")} />
        {vm.hasQueries && (<>
          <Button variant="primary" onClick={vm.newQuery}>
            <IconNewQuery />
            {"New query"}
          </Button>
        </>)}
      </div>
      {vm.ev4 && (<>
        <EmptyState illustration={<QueriesIllustration />} title="No queries yet" description="Build a query to find engagements, workstreams, work items and deliverables by any field. Save it to run again anytime."
          actions={<>
            <Button variant="primary" onClick={vm.newQuery}>
              <IconNewQuery />
              {"New query"}
            </Button>
          </>} />
      </>)}
      {vm.hasQueries && (<>
        <div className="tabsQ ltabs" role="tablist" aria-label="Query lists">
          <button role="tab" className={vm.ltAll} aria-selected={vm.ltAllStr} onClick={vm.goAll}>
            {"All"}
            <span className="tc">
              {`${s(vm.nAll)}`}
            </span>
          </button>
          <button role="tab" className={vm.ltFav} aria-selected={vm.ltFavStr} onClick={vm.goFav}>
            {"Favorites"}
            <span className="tc">
              {`${s(vm.nFav)}`}
            </span>
          </button>
          <button role="tab" className={vm.ltSh} aria-selected={vm.ltShStr} onClick={vm.goSh}>
            {"Shared with me"}
            <span className="tc">
              {`${s(vm.nSh)}`}
            </span>
          </button>
        </div>
        <div className="barQ">
          <label className="srch">
            <IconSearchQueries />
            <span className="sr">
              {"Search queries"}
            </span>
            <input type="search" placeholder="Search queries or owners…" value={vm.listQ} onChange={vm.onListQ} />
          </label>
        </div>
        <div className="tbox" role="region" aria-label="Saved queries" tabIndex="0">
          <div role="table" aria-label="Saved queries">
            <div role="row" className="rowP hd" style={sty("grid-template-columns:56px minmax(280px,1fr) 240px 200px 64px")}>
              <div role="columnheader" className="c ctr">
                <span className="sr">
                  {"Favorite"}
                </span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11.52 2.3a.53.53 0 0 1 .95 0l2.32 4.68a2.12 2.12 0 0 0 1.6 1.16l5.16.76a.53.53 0 0 1 .3.9l-3.74 3.64a2.12 2.12 0 0 0-.61 1.88l.88 5.14a.53.53 0 0 1-.77.56l-4.62-2.43a2.12 2.12 0 0 0-1.97 0l-4.62 2.43a.53.53 0 0 1-.77-.56l.88-5.14a2.12 2.12 0 0 0-.61-1.88L2.16 9.8a.53.53 0 0 1 .3-.9l5.16-.76a2.12 2.12 0 0 0 1.6-1.16Z" />
                </svg>
              </div>
              <div role="columnheader" className="c" aria-sort={vm.lhName?.aria}>
                <button className={`sbP ${s(vm.lhName?.sortCls)}`} onClick={vm.lhName?.sort}>
                  {"Query name"}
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
              </div>
              <div role="columnheader" className="c" aria-sort={vm.lhOwner?.aria}>
                <button className={`sbP ${s(vm.lhOwner?.sortCls)}`} onClick={vm.lhOwner?.sort}>
                  {"Owner"}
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
              </div>
              <div role="columnheader" className="c" aria-sort={vm.lhUpd?.aria}>
                <button className={`sbP ${s(vm.lhUpd?.sortCls)}`} onClick={vm.lhUpd?.sort}>
                  {"Last updated"}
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
              </div>
              <div role="columnheader" className="c">
                <span className="sr">
                  {"Actions"}
                </span>
              </div>
            </div>
            {(vm.qrows||[]).map((q,i0)=>(<Fragment key={i0}>
              <div role="row" className="rowP trP" style={sty("grid-template-columns:56px minmax(280px,1fr) 240px 200px 64px")}>
                <div role="cell" className="c ctr">
                  <button className={`pinb ${s(q?.pinCls)}`} aria-pressed={q?.pinStr} aria-label={q?.pinLabel} onClick={q?.pin}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M11.52 2.3a.53.53 0 0 1 .95 0l2.32 4.68a2.12 2.12 0 0 0 1.6 1.16l5.16.76a.53.53 0 0 1 .3.9l-3.74 3.64a2.12 2.12 0 0 0-.61 1.88l.88 5.14a.53.53 0 0 1-.77.56l-4.62-2.43a2.12 2.12 0 0 0-1.97 0l-4.62 2.43a.53.53 0 0 1-.77-.56l.88-5.14a2.12 2.12 0 0 0-.61-1.88L2.16 9.8a.53.53 0 0 1 .3-.9l5.16-.76a2.12 2.12 0 0 0 1.6-1.16Z" />
                    </svg>
                  </button>
                </div>
                <div role="cell" className="c">
                  <span className="qtico" data-tip={q?.qtTitle} role="img" aria-label={q?.qtTitle}>
                    {q?.qIsFlat && (<>
                      <IconFlatList />
                    </>)}
                    {q?.qIsLinks && (<>
                      <IconDirectLinks />
                    </>)}
                    {q?.qIsTree && (<>
                      <IconTree />
                    </>)}
                  </span>
                  <button className="qname" onClick={q?.run}>
                    {`${s(q?.name)}`}
                  </button>
                </div>
                <div role="cell" className="c">
                  <span className="av sm" style={sty(q?.ownerStyle)}>
                    {`${s(q?.ownerIni)}`}
                  </span>
                  <span className="t1">
                    {`${s(q?.owner)}`}
                  </span>
                </div>
                <div role="cell" className="c">
                  <span className="t1" title={q?.updatedFull}>
                    {`${s(q?.updated)}`}
                  </span>
                </div>
                <div role="cell" className="c ctr" style={sty("position:relative")}>
                  <IconButton className="sm" aria-label={`Actions for ${s(q?.name)}`} aria-haspopup="menu" aria-expanded={q?.menuStr} onClick={q?.toggleMenu}>
                    <IconQueryActions />
                  </IconButton>
                  {q?.menuOpen && (<>
                    <div className={`menu kmenu ${s(q?.menuUp)}`} role="menu">
                      <button role="menuitem" className="mi" onClick={q?.run}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M7 5v14l11-7z" />
                        </svg>
                        {"Run"}
                      </button>
                      <button role="menuitem" className="mi" onClick={q?.edit}>
                        <IconEdit />
                        {"Edit"}
                      </button>
                      <button role="menuitem" className="mi" onClick={q?.rename}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <rect x="3" y="3" width="7" height="5" rx="1" />
                          <rect x="14" y="10" width="7" height="5" rx="1" />
                          <rect x="14" y="17" width="7" height="4" rx="1" />
                          <path d="M6.5 8v11H14M6.5 12.5H14" />
                        </svg>
                        {"Rename"}
                      </button>
                      <div className="msep" />
                      <button role="menuitem" className="mi danger" onClick={q?.del}>
                        <IconDelete />
                        {"Delete"}
                      </button>
                    </div>
                  </>)}
                </div>
              </div>
            </Fragment>))}
            {vm.favEmpty && (<>
              <EmptyState className="empty   tabE" illustration={<FavoritesIllustration />} title="No favorite queries yet" description="Star a query to keep it here and reach it from any query."
                actions={<>
                  <Button onClick={vm.goAll}>
                    {"View all queries"}
                  </Button>
                </>} />
            </>)}
            {vm.shEmpty && (<>
              <EmptyState className="empty   tabE" illustration={<SharedIllustration />} title="Nothing shared with you yet" description="When a teammate shares a query with you, it shows up here."
                actions={<>
                  <Button onClick={vm.goAll}>
                    {"View all queries"}
                  </Button>
                  <Button variant="primary" onClick={vm.newQuery}>
                    <IconNewQuery />
                    {"New query"}
                  </Button>
                </>} />
            </>)}
            {vm.listEmpty && (<>
              <div className="empty">
                <span className="eic">
                  <IconMagnifierSmall />
                </span>
                <div className="et">
                  {`No queries match “${s(vm.listQ)}”`}
                </div>
                <Button onClick={vm.clearListQ}>
                  {"Clear search"}
                </Button>
              </div>
            </>)}
          </div>
        </div>
      </>)}
    </>
  );
}
