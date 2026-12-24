import { Fragment } from 'react';
import { s, sty } from '../../../lib/dc.js';
import { IconCaretRight, IconMagnifier, IconPlusCircle, IconRoleFill, IconSquadFillSmall, IconUsers, IconXSquare } from '../../../components/icons';
import { IconButton } from '../../../components/ui';

/** Assignment Popover section of the Queries page. Receives the page view-model (`vm`) from useQueriesPage(). */
export default function AssignmentPopover({ vm }) {
  return (
    <>
      <div className="asgPop va" style={sty(vm.asgSt)} role="dialog" aria-label={vm.asgTitle}>
        {vm.asgHasHead && (<>
          <div className="asgHd">
            {vm.asgHdSquad && (<>
              <span className="asgIc dk">
                <IconSquadFillSmall />
              </span>
            </>)}
            {vm.asgHdRole && (<>
              <span className="asgIc dk">
                <IconRoleFill />
              </span>
            </>)}
            <span className="asgHt">
              {`${s(vm.asgHeadT)}`}
            </span>
            <IconButton className="asgX" data-tip={vm.asgBackTip} aria-label={vm.asgBackTip} onClick={vm.asgBack}>
              <svg width="16" height="16" viewBox="0 0 256 256" aria-hidden="true">
                <path fill="currentColor" d="M205.66 194.34a8 8 0 0 1-11.32 11.32L128 139.31l-66.34 66.35a8 8 0 0 1-11.32-11.32L116.69 128L50.34 61.66a8 8 0 0 1 11.32-11.32L128 116.69l66.34-66.35a8 8 0 0 1 11.32 11.32L139.31 128Z" />
              </svg>
            </IconButton>
          </div>
        </>)}
        <div className="asgS">
          <IconMagnifier />
          <input className="inp" placeholder={vm.asgPh} value={vm.asgQ} onChange={vm.asgQCh} autoFocus="" />
        </div>
        {vm.asgHasNote && (<>
          <div className="asgNote">
            {`${s(vm.asgNote)}`}
          </div>
        </>)}
        <div className="asgL">
          {(vm.asgItems||[]).map((it,i0)=>(<Fragment key={i0}>
            {it?.head && (<>
              <div className="asgH">
                {`${s(it?.t)}`}
              </div>
            </>)}
            {it?.sep && (<>
              <div className="asgSep" />
            </>)}
            {it?.asd && (<>
              <div className="asgI asd">
                {it?.av && (<>
                  <span className="emAv asgAv" style={sty(it?.st)}>
                    {`${s(it?.ini)}`}
                  </span>
                </>)}
                {it?.isRole && (<>
                  <span className="asgIc dk">
                    <IconRoleFill />
                  </span>
                </>)}
                {it?.isSquad && (<>
                  <span className="asgIc dk">
                    <IconSquadFillSmall />
                  </span>
                </>)}
                {it?.isAll && (<>
                  <span className="asgIc lt">
                    <IconUsers />
                  </span>
                </>)}
                {it?.isSelf && (<>
                  <span className="asgIc ol">
                    <IconPlusCircle />
                  </span>
                </>)}
                {it?.isRm && (<>
                  <span className="asgIc ol">
                    <IconXSquare />
                  </span>
                </>)}
                <span className="asgTW">
                  <span className="asgT">
                    {`${s(it?.t)}`}
                  </span>
                  {it?.hasSub && (<>
                    <span className={`asgSub ${s(it?.subCls)}`}>
                      {`${s(it?.sub)}`}
                    </span>
                  </>)}
                </span>
                {it?.hasPct && (<>
                  <span className={`asgP ${s(it?.pc)}`}>
                    {`${s(it?.pct)}`}
                  </span>
                </>)}
                {it?.asd_no && (<>
                  <IconCaretRight />
                </>)}
                <IconButton className="asgRx" data-tip={it?.rmLbl} aria-label={it?.rmLbl} onClick={it?.rm}>
                  <svg width="14" height="14" viewBox="0 0 256 256" aria-hidden="true">
                    <path fill="currentColor" d="M205.66 194.34a8 8 0 0 1-11.32 11.32L128 139.31l-66.34 66.35a8 8 0 0 1-11.32-11.32L116.69 128L50.34 61.66a8 8 0 0 1 11.32-11.32L128 116.69l66.34-66.35a8 8 0 0 1 11.32 11.32L139.31 128Z" />
                  </svg>
                </IconButton>
              </div>
            </>)}
            {it?.row && (<>
              <button className={`asgI ${s(it?.cls)}`} disabled={it?.dis} onClick={it?.pick}>
                {it?.av && (<>
                  <span className="emAv asgAv" style={sty(it?.st)}>
                    {`${s(it?.ini)}`}
                  </span>
                </>)}
                {it?.isRole && (<>
                  <span className="asgIc dk">
                    <IconRoleFill />
                  </span>
                </>)}
                {it?.isSquad && (<>
                  <span className="asgIc dk">
                    <IconSquadFillSmall />
                  </span>
                </>)}
                {it?.isAll && (<>
                  <span className="asgIc lt">
                    <IconUsers />
                  </span>
                </>)}
                {it?.isSelf && (<>
                  <span className="asgIc ol">
                    <IconPlusCircle />
                  </span>
                </>)}
                {it?.isRm && (<>
                  <span className="asgIc ol">
                    <IconXSquare />
                  </span>
                </>)}
                <span className="asgTW">
                  <span className="asgT">
                    {`${s(it?.t)}`}
                  </span>
                  {it?.hasSub && (<>
                    <span className={`asgSub ${s(it?.subCls)}`}>
                      {`${s(it?.sub)}`}
                    </span>
                  </>)}
                </span>
                {it?.hasPct && (<>
                  <span className={`asgP ${s(it?.pc)}`}>
                    {`${s(it?.pct)}`}
                  </span>
                </>)}
                {it?.chev && (<>
                  <IconCaretRight />
                </>)}
              </button>
            </>)}
          </Fragment>))}
          {vm.asgNone && (<>
            <div className="emNone">
              {"No matches"}
            </div>
          </>)}
        </div>
      </div>
    </>
  );
}
