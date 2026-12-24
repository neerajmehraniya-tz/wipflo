import { Fragment } from 'react';
import { s, sty } from '../../../lib/dc.js';
import { IconCheck, IconDelete, IconDirectLinks, IconDirectLinksSmall, IconEdit, IconFlatList, IconFlatListSmall, IconItemType, IconQueryActions, IconTree, IconTreeSmall } from '../../../components/icons';
import { Illustration4 } from '../../../components/illustrations';
import { Button, IconButton } from '../../../components/ui';

/** Query Header section of the Queries page. Receives the page view-model (`vm`) from useQueriesPage(). */
export default function QueryHeader({ vm }) {
  return (
    <>
      <div className="topG">
        <IconButton className="sm" aria-label="Back to queries" data-tip="Back to queries" onClick={vm.leaveQuery}>
          <svg width="17" height="17" viewBox="0 0 256 256" fill="none" aria-hidden="true">
            <path fill="currentColor" d="M224 128a8 8 0 0 1-8 8H59.31l58.35 58.34a8 8 0 0 1-11.32 11.32l-72-72a8 8 0 0 1 0-11.32l72-72a8 8 0 0 1 11.32 11.32L59.31 120H216a8 8 0 0 1 8 8" />
          </svg>
        </IconButton>
        <div className="crumbG">
          <button className="lnk" style={sty("padding:0;color:var(--tx3);font-weight:500;font-size:13px")} onClick={vm.leaveQuery}>
            {"Queries"}
          </button>
          <span aria-hidden="true">
            {"/"}
          </span>
          <div className="dd qsw">
            <h1 className="qh">
              <button className="qswt" aria-haspopup="menu" aria-expanded={vm.qswStr} onClick={vm.qswToggle}>
                <span className="hqico" role="img" data-tip={vm.qtText} aria-label={vm.qtText}>
                  {vm.hqFlat && (<>
                    <IconFlatListSmall />
                  </>)}
                  {vm.hqLinks && (<>
                    <IconDirectLinksSmall />
                  </>)}
                  {vm.hqTree && (<>
                    <IconTreeSmall />
                  </>)}
                </span>
                <span className="qtt" data-tip={vm.title}>
                  {`${s(vm.title)}`}
                </span>
                <IconItemType />
              </button>
            </h1>
            {vm.qswOpen && (<>
              <div className="menu qswm" role="menu">
                <div className="mh">
                  {"Favorite queries"}
                </div>
                {(vm.favQs||[]).map((f,i0)=>(<Fragment key={i0}>
                  <button role="menuitem" className={f?.cls} onClick={f?.open}>
                    <span className="qtico">
                      {f?.qFlat && (<>
                        <IconFlatList />
                      </>)}
                      {f?.qLinks && (<>
                        <IconDirectLinks />
                      </>)}
                      {f?.qTree && (<>
                        <IconTree />
                      </>)}
                    </span>
                    <span className="lb">
                      {`${s(f?.name)}`}
                    </span>
                    <span className="mck">
                      <IconCheck />
                    </span>
                  </button>
                </Fragment>))}
                {vm.noFavs && (<>
                  <div className="qswe hv">
                    <div className="isoW sm">
                      <Illustration4 width={124} height={93} />
                    </div>
                    <b>
                      {"No favorite queries yet"}
                    </b>
                    <span>
                      {"Star a query to switch to it from here."}
                    </span>
                  </div>
                </>)}
                <div className="msep" />
                <button role="menuitem" className="mi" onClick={vm.qswAll}>
                  <span className="lb">
                    {"View all queries"}
                  </span>
                </button>
              </div>
            </>)}
          </div>
          {vm.isSaved && (<>
            <button className={`pinb ${s(vm.pinCls)}`} aria-pressed={vm.pinStr} aria-label={vm.favLabel} title={vm.favLabel} onClick={vm.pinQ}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11.52 2.3a.53.53 0 0 1 .95 0l2.32 4.68a2.12 2.12 0 0 0 1.6 1.16l5.16.76a.53.53 0 0 1 .3.9l-3.74 3.64a2.12 2.12 0 0 0-.61 1.88l.88 5.14a.53.53 0 0 1-.77.56l-4.62-2.43a2.12 2.12 0 0 0-1.97 0l-4.62 2.43a.53.53 0 0 1-.77-.56l.88-5.14a2.12 2.12 0 0 0-.61-1.88L2.16 9.8a.53.53 0 0 1 .3-.9l5.16-.76a2.12 2.12 0 0 0 1.6-1.16Z" />
              </svg>
            </button>
          </>)}
        </div>
        <span style={sty("flex:1")} />
        {vm.isEditor && (<>
          <Button onClick={vm.runQuery} disabled={vm.runDis} title={vm.runHint}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 5v14l11-7z" />
            </svg>
            {"Run query"}
          </Button>
        </>)}
        {vm.isNew && (<>
          <Button variant="primary" disabled={vm.saveDis} onClick={vm.save}>
            {"Save"}
          </Button>
        </>)}
        {vm.isSaved && (<>
          <Button variant="primary" disabled={vm.updDis} onClick={vm.update}>
            {"Update"}
          </Button>
        </>)}
        <Button className="svItems" disabled={vm.svDis} data-tip={vm.svTip} onClick={vm.saveItems}>
          <svg width="16" height="16" viewBox="0 0 256 256" aria-hidden="true">
            <path fill="currentColor" d="m219.31 72l-35.31-35.31A15.86 15.86 0 0 0 172.69 32H48a16 16 0 0 0-16 16v160a16 16 0 0 0 16 16h160a16 16 0 0 0 16-16V83.31A15.86 15.86 0 0 0 219.31 72M168 208H88v-56h80Zm40 0h-24v-56a16 16 0 0 0-16-16H88a16 16 0 0 0-16 16v56H48V48h124.69L208 83.31ZM160 72a8 8 0 0 1-8 8H96a8 8 0 0 1 0-16h56a8 8 0 0 1 8 8" />
          </svg>
          {`${s(vm.svLbl)}`}
        </Button>
        <div style={sty("position:relative")}>
          <IconButton style={sty("border:1px solid var(--bd);border-radius:8px")} aria-label="Query actions" aria-haspopup="menu" aria-expanded={vm.qMenuStr} onClick={vm.toggleQMenu}>
            <IconQueryActions />
          </IconButton>
          {vm.qMenu && (<>
            <div className="menu kmenu" role="menu" style={sty("top:40px;right:0;width:210px")}>
              {vm.isSaved && (<>
                <button role="menuitem" className="mi" onClick={vm.saveAsQ}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 3h11l3 3v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
                    <path d="M7 3v5h8V3M7 21v-7h10v7" />
                  </svg>
                  {"Save as…"}
                </button>
                <button role="menuitem" className="mi" onClick={vm.renameQ}>
                  <IconEdit />
                  {"Rename"}
                </button>
                <div className="msep" />
                <button role="menuitem" className="mi" onClick={vm.copyUrl}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1" />
                    <path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1" />
                  </svg>
                  {"Copy query URL"}
                </button>
                <button role="menuitem" className="mi" onClick={vm.openShare}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="18" cy="5" r="2.5" />
                    <circle cx="6" cy="12" r="2.5" />
                    <circle cx="18" cy="19" r="2.5" />
                    <path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4" />
                  </svg>
                  {"Share query"}
                </button>
                <div className="msep" />
              </>)}
              <button role="menuitem" className="mi" disabled={vm.exportDis} onClick={vm.exportCsv}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14 3H6v18h12V7l-4-4Z" />
                  <path d="M14 3v4h4M9 13h6M9 17h4" />
                </svg>
                {"Export as CSV"}
              </button>
              <button role="menuitem" className="mi" disabled={vm.exportDis} onClick={vm.exportXlsx}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 4v11M7 10l5 5 5-5M4 20h16" />
                </svg>
                {"Export as Excel"}
              </button>
              {vm.isSaved && (<>
                <div className="msep" />
                <button role="menuitem" className="mi danger" onClick={vm.deleteQ}>
                  <IconDelete />
                  {"Delete"}
                </button>
              </>)}
            </div>
          </>)}
        </div>
      </div>
    </>
  );
}
