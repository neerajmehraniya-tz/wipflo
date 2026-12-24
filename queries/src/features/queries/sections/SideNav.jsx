import { Fragment } from 'react';
import { s, sty } from '../../../lib/dc.js';
import { IconBackTo, IconClients, IconDashboard, IconDeliverableReport, IconLightbulb, IconMySquads, IconPersonalInfo, IconRoleManagement, IconShareIdea } from '../../../components/icons';
import { IconButton } from '../../../components/ui';

/** Side Nav section of the Queries page. Receives the page view-model (`vm`) from useQueriesPage(). */
export default function SideNav({ vm }) {
  return (
    <>
      <nav aria-label="Primary" className={`sideG navR ${s(vm.navCls)}`}>
        <div className="ws">
          {vm.admExp && (<>
            <a href="#" className="ni admBack hdr" onClick={vm.exitAdmin}>
              <IconBackTo />
              <span className="lbl">
                {"Back to Wipflo"}
              </span>
            </a>
          </>)}
          {vm.showLogo && (<>
            <button className="wsb" aria-label="Wipflo home">
              <img className="lgC" src="assets/wipflo-logo.svg" alt="Wipflo" style={sty("height:28px;width:auto;display:block")} />
              <img className="lgW" src="assets/wipflo-logo-white.svg" alt="Wipflo" style={sty("height:28px;width:auto;display:block")} />
            </button>
          </>)}
          <IconButton className="sm navTog" aria-label={vm.navTogTip} data-tip={vm.navTogTip} onClick={vm.navToggle}>
            {vm.navExp && (<>
              <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true" className="ico">
                <path fill="currentColor" d="M216 40H40a16 16 0 0 0-16 16v144a16 16 0 0 0 16 16h176a16 16 0 0 0 16-16V56a16 16 0 0 0-16-16M40 56h40v144H40Zm176 144H96V56h120z" />
              </svg>
            </>)}
            {vm.navCol && (<>
              <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true" className="ico" style={sty("transform:scaleX(-1)")}>
                <path fill="currentColor" d="M216 40H40a16 16 0 0 0-16 16v144a16 16 0 0 0 16 16h176a16 16 0 0 0 16-16V56a16 16 0 0 0-16-16M40 56h40v144H40Zm176 144H96V56h120z" />
              </svg>
            </>)}
          </IconButton>
        </div>
        <div className="navScroll">
          {vm.navApp && (<>
            {vm.navExp && (<>
              <div className="ngR first">
                {"My work"}
              </div>
            </>)}
            {vm.navCol && (<>
              <div className="nsep first" role="separator" />
            </>)}
            <a href="#" className="ni" data-tip={vm.nt?.Focus}>
              <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true" className="ico">
                <path fill="currentColor" d="M208 48H48a24 24 0 0 0-24 24v112a24 24 0 0 0 24 24h160a24 24 0 0 0 24-24V72a24 24 0 0 0-24-24M40 96h176v16h-56a8 8 0 0 0-8 8a24 24 0 0 1-48 0a8 8 0 0 0-8-8H40Zm8-32h160a8 8 0 0 1 8 8v8H40v-8a8 8 0 0 1 8-8m160 128H48a8 8 0 0 1-8-8v-56h48.8a40 40 0 0 0 78.4 0H216v56a8 8 0 0 1-8 8" />
              </svg>
              <span className="lbl">
                {"Focus"}
              </span>
              <span className="cnt">
                {"10"}
              </span>
            </a>
            <a href="#" className="ni" data-tip={vm.nt?.Activity}>
              <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true" className="ico">
                <path fill="currentColor" d="M221.8 175.94c-5.55-9.56-13.8-36.61-13.8-71.94a80 80 0 1 0-160 0c0 35.34-8.26 62.38-13.81 71.94A16 16 0 0 0 48 200h40.81a40 40 0 0 0 78.38 0H208a16 16 0 0 0 13.8-24.06M128 216a24 24 0 0 1-22.62-16h45.24A24 24 0 0 1 128 216m-80-32c7.7-13.24 16-43.92 16-80a64 64 0 1 1 128 0c0 36.05 8.28 66.73 16 80Z" />
              </svg>
              <span className="lbl">
                {"Activity"}
              </span>
            </a>
            <a href="#" className="ni" data-tip={vm.nt?.MySquads}>
              <IconMySquads />
              <span className="lbl">
                {"My Squads"}
              </span>
              <span className="cnt">
                {"4"}
              </span>
            </a>
            <a href="#" className="ni" data-tip={vm.nt?.Tasks}>
              <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true" className="ico">
                <path fill="currentColor" d="M200 32h-36.26a47.92 47.92 0 0 0-71.48 0H56a16 16 0 0 0-16 16v168a16 16 0 0 0 16 16h144a16 16 0 0 0 16-16V48a16 16 0 0 0-16-16m-72 0a32 32 0 0 1 32 32H96a32 32 0 0 1 32-32m72 184H56V48h26.75A47.9 47.9 0 0 0 80 64v8a8 8 0 0 0 8 8h80a8 8 0 0 0 8-8v-8a47.9 47.9 0 0 0-2.75-16H200Z" />
              </svg>
              <span className="lbl">
                {"Tasks"}
              </span>
            </a>
            {vm.navExp && (<>
              <div className="ngR">
                {"Management"}
              </div>
            </>)}
            {vm.navCol && (<>
              <div className="nsep" role="separator" />
            </>)}
            <a href="#" className="ni" data-tip={vm.nt?.Marketplace}>
              <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true" className="ico">
                <path fill="currentColor" d="M128 24a104 104 0 1 0 104 104A104.12 104.12 0 0 0 128 24m88 104a87.6 87.6 0 0 1-3.33 24h-38.51a157.4 157.4 0 0 0 0-48h38.51a87.6 87.6 0 0 1 3.33 24m-114 40h52a115.1 115.1 0 0 1-26 45a115.3 115.3 0 0 1-26-45m-3.9-16a140.8 140.8 0 0 1 0-48h59.88a140.8 140.8 0 0 1 0 48ZM40 128a87.6 87.6 0 0 1 3.33-24h38.51a157.4 157.4 0 0 0 0 48H43.33A87.6 87.6 0 0 1 40 128m114-40h-52a115.1 115.1 0 0 1 26-45a115.3 115.3 0 0 1 26 45m52.33 0h-35.62a135.3 135.3 0 0 0-22.3-45.6A88.29 88.29 0 0 1 206.37 88Zm-98.74-45.6A135.3 135.3 0 0 0 85.29 88H49.63a88.29 88.29 0 0 1 57.96-45.6M49.63 168h35.66a135.3 135.3 0 0 0 22.3 45.6A88.29 88.29 0 0 1 49.63 168m98.78 45.6a135.3 135.3 0 0 0 22.3-45.6h35.66a88.29 88.29 0 0 1-57.96 45.6" />
              </svg>
              <span className="lbl">
                {"Marketplace"}
              </span>
            </a>
            <a href="#" className="ni" data-tip={vm.nt?.Overpass}>
              <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true" className="ico">
                <path fill="currentColor" d="M136 80v43.47l36.12 21.67a8 8 0 0 1-8.24 13.72l-40-24A8 8 0 0 1 120 128V80a8 8 0 0 1 16 0m-8-48a95.44 95.44 0 0 0-67.92 28.15C52.81 67.51 46.35 74.59 40 82V64a8 8 0 0 0-16 0v40a8 8 0 0 0 8 8h40a8 8 0 0 0 0-16H49c7.15-8.42 14.27-16.35 22.39-24.57a80 80 0 1 1 1.66 114.75a8 8 0 1 0-11 11.64A96 96 0 1 0 128 32" />
              </svg>
              <span className="lbl">
                {"Overpass"}
              </span>
            </a>
            <a href="#" className="ni" data-tip={vm.nt?.Clients}>
              <IconClients />
              <span className="lbl">
                {"Clients"}
              </span>
            </a>
            <a href="#" className="ni" data-tip={vm.nt?.Engagements}>
              <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true" className="ico">
                <path fill="currentColor" d="M245 110.64a16 16 0 0 0-13-6.64h-16V88a16 16 0 0 0-16-16h-69.33l-27.73-20.8a16.14 16.14 0 0 0-9.6-3.2H40a16 16 0 0 0-16 16v144a8 8 0 0 0 8 8h179.1a8 8 0 0 0 7.59-5.47l28.49-85.47a16.05 16.05 0 0 0-2.18-14.42M93.34 64l29.86 22.4A8 8 0 0 0 128 88h72v16H69.77a16 16 0 0 0-15.18 10.94L40 158.7V64Zm112 136H43.1l26.67-80H232Z" />
              </svg>
              <span className="lbl">
                {"Engagements"}
              </span>
            </a>
            <a href="#" className="ni on" aria-current="page" data-tip={vm.nt?.Queries} onClick={vm.navQ}>
              <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true" className="ico">
                <path fill="currentColor" d="M32 64a8 8 0 0 1 8-8h176a8 8 0 0 1 0 16H40a8 8 0 0 1-8-8m8 72h72a8 8 0 0 0 0-16H40a8 8 0 0 0 0 16m88 48H40a8 8 0 0 0 0 16h88a8 8 0 0 0 0-16m109.66 13.66a8 8 0 0 1-11.32 0L206 177.36A40 40 0 1 1 217.36 166l20.3 20.3a8 8 0 0 1 0 11.36M184 168a24 24 0 1 0-24-24a24 24 0 0 0 24 24" />
              </svg>
              <span className="lbl">
                {"Queries"}
              </span>
            </a>
            {vm.navExp && (<>
              <div className="ngR">
                {"Insights"}
              </div>
            </>)}
            {vm.navCol && (<>
              <div className="nsep" role="separator" />
            </>)}
            <a href="#" className="ni" data-tip={vm.nt?.Dashboard}>
              <IconDashboard />
              <span className="lbl">
                {"Dashboard"}
              </span>
            </a>
            <a href="#" className="ni" data-tip={vm.nt?.TeamWorkload}>
              <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true" className="ico">
                <path fill="currentColor" d="M224 200h-8V40a8 8 0 0 0-8-8h-56a8 8 0 0 0-8 8v40H96a8 8 0 0 0-8 8v40H48a8 8 0 0 0-8 8v64h-8a8 8 0 0 0 0 16h192a8 8 0 0 0 0-16M160 48h40v152h-40Zm-56 48h40v104h-40Zm-48 48h32v56H56Z" />
              </svg>
              <span className="lbl">
                {"Team Workload"}
              </span>
            </a>
            <a href="#" className="ni" data-tip={vm.nt?.DeliverableReport}>
              <IconDeliverableReport />
              <span className="lbl">
                {"Deliverable Report"}
              </span>
            </a>
          </>)}
          {vm.navAdm && (<>
            {vm.navCol && (<>
              <a href="#" className="ni admBack" onClick={vm.exitAdmin} data-tip={vm.nt?.Back}>
                <IconBackTo />
                <span className="lbl">
                  {"Back to Wipflo"}
                </span>
              </a>
            </>)}
            {vm.navExp && (<>
              <div className="ngR first admT">
                {"Administration"}
              </div>
            </>)}
            {vm.navCol && (<>
              <div className="nsep first" role="separator" />
            </>)}
            <a href="#" className="ni" data-tip={vm.nt?.AAnnouncement}>
              <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true" className="ico">
                <path fill="currentColor" d="M248 120a48.05 48.05 0 0 0-48-48h-39.8c-2.91-.17-53.62-3.74-101.91-44.24A16 16 0 0 0 32 40v160a16 16 0 0 0 26.29 12.25c37.77-31.68 77-40.76 93.71-43.3v31.72a16 16 0 0 0 7.12 13.33l11 7.33A16 16 0 0 0 194.5 212l11.77-44.36A48.07 48.07 0 0 0 248 120M48 199.93V40c42.81 35.91 86.63 45 104 47.24v65.48c-17.35 2.28-61.16 11.35-104 47.21m131 8v.11l-11-7.33V168h21.6ZM200 152h-32V88h32a32 32 0 1 1 0 64" />
              </svg>
              <span className="lbl">
                {"Announcement"}
              </span>
            </a>
            <a href="#" className="ni" data-tip={vm.nt?.ABulkImport}>
              <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true" className="ico">
                <path fill="currentColor" d="m213.66 82.34l-56-56A8 8 0 0 0 152 24H56a16 16 0 0 0-16 16v176a16 16 0 0 0 16 16h144a16 16 0 0 0 16-16V88a8 8 0 0 0-2.34-5.66M160 51.31L188.69 80H160ZM200 216H56V40h88v48a8 8 0 0 0 8 8h48zm-42.34-77.66a8 8 0 0 1-11.32 11.32L136 139.31V184a8 8 0 0 1-16 0v-44.69l-10.34 10.35a8 8 0 0 1-11.32-11.32l24-24a8 8 0 0 1 11.32 0Z" />
              </svg>
              <span className="lbl">
                {"Bulk Import"}
              </span>
            </a>
            <a href="#" className="ni" data-tip={vm.nt?.AClients}>
              <IconClients />
              <span className="lbl">
                {"Clients"}
              </span>
            </a>
            <a href="#" className="ni" data-tip={vm.nt?.ADeliverables}>
              <IconDeliverableReport />
              <span className="lbl">
                {"Deliverables"}
              </span>
            </a>
            <a href="#" className="ni" data-tip={vm.nt?.ADepartments}>
              <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true" className="ico">
                <path fill="currentColor" d="M240 208h-16V96a16 16 0 0 0-16-16h-64V32a16 16 0 0 0-24.88-13.32L39.12 72A16 16 0 0 0 32 85.34V208H16a8 8 0 0 0 0 16h224a8 8 0 0 0 0-16M208 96v112h-64V96ZM48 85.34L128 32v176H48ZM112 112v16a8 8 0 0 1-16 0v-16a8 8 0 1 1 16 0m-32 0v16a8 8 0 0 1-16 0v-16a8 8 0 1 1 16 0m0 56v16a8 8 0 0 1-16 0v-16a8 8 0 0 1 16 0m32 0v16a8 8 0 0 1-16 0v-16a8 8 0 0 1 16 0" />
              </svg>
              <span className="lbl">
                {"Departments"}
              </span>
            </a>
            <a href="#" className="ni" data-tip={vm.nt?.AMakeovers}>
              <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true" className="ico">
                <path fill="currentColor" d="M232 32a8 8 0 0 0-8-8c-44.08 0-89.31 49.71-114.43 82.63A60 60 0 0 0 32 164c0 30.88-19.54 44.73-20.47 45.37A8 8 0 0 0 16 224h76a60 60 0 0 0 57.37-77.57C182.3 121.31 232 76.08 232 32M92 208H34.63C41.38 198.41 48 183.92 48 164a44 44 0 1 1 44 44m32.42-94.45q5.14-6.66 10.09-12.55A76.2 76.2 0 0 1 155 121.49q-5.9 4.94-12.55 10.09a60.5 60.5 0 0 0-18.03-18.03m42.7-2.68a92.6 92.6 0 0 0-22-22c31.78-34.53 55.75-45 69.9-47.91c-2.85 14.16-13.37 38.13-47.9 69.91" />
              </svg>
              <span className="lbl">
                {"Makeovers"}
              </span>
            </a>
            <a href="#" className="ni" data-tip={vm.nt?.ARoleManagement}>
              <IconRoleManagement />
              <span className="lbl">
                {"Role Management"}
              </span>
            </a>
            <a href="#" className="ni" data-tip={vm.nt?.ASkills}>
              <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true" className="ico">
                <path fill="currentColor" d="M176 232a8 8 0 0 1-8 8H88a8 8 0 0 1 0-16h80a8 8 0 0 1 8 8m40-128a87.55 87.55 0 0 1-33.64 69.21A16.24 16.24 0 0 0 176 186v6a16 16 0 0 1-16 16H96a16 16 0 0 1-16-16v-6a16 16 0 0 0-6.23-12.66A87.59 87.59 0 0 1 40 104.5c-.26-47.67 38.26-87.35 85.88-88.5A88 88 0 0 1 216 104m-16 0a72 72 0 0 0-73.74-72c-39 .92-70.47 33.39-70.26 72.39a71.64 71.64 0 0 0 27.64 56.3A32 32 0 0 1 96 186v6h24v-44.69l-29.66-29.65a8 8 0 0 1 11.32-11.32L128 132.69l26.34-26.35a8 8 0 0 1 11.32 11.32L136 147.31V192h24v-6a32.12 32.12 0 0 1 12.47-25.35A71.65 71.65 0 0 0 200 104" />
              </svg>
              <span className="lbl">
                {"Skills"}
              </span>
            </a>
            <a href="#" className="ni" data-tip={vm.nt?.ASquads}>
              <IconMySquads />
              <span className="lbl">
                {"Squads"}
              </span>
            </a>
            <a href="#" className="ni" data-tip={vm.nt?.ATags}>
              <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true" className="ico">
                <path fill="currentColor" d="M243.31 136L144 36.69A15.86 15.86 0 0 0 132.69 32H40a8 8 0 0 0-8 8v92.69A15.86 15.86 0 0 0 36.69 144L136 243.31a16 16 0 0 0 22.63 0l84.68-84.68a16 16 0 0 0 0-22.63m-96 96L48 132.69V48h84.69L232 147.31ZM96 84a12 12 0 1 1-12-12a12 12 0 0 1 12 12" />
              </svg>
              <span className="lbl">
                {"Tags"}
              </span>
            </a>
            <a href="#" className="ni" data-tip={vm.nt?.ATemplates}>
              <IconDashboard />
              <span className="lbl">
                {"Templates"}
              </span>
            </a>
            <a href="#" className="ni on" aria-current="page" data-tip={vm.nt?.AUserManagement}>
              <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true" className="ico">
                <path fill="currentColor" d="M244.8 150.4a8 8 0 0 1-11.2-1.6A51.6 51.6 0 0 0 192 128a8 8 0 0 1-7.37-4.89a8 8 0 0 1 0-6.22A8 8 0 0 1 192 112a24 24 0 1 0-23.24-30a8 8 0 1 1-15.5-4A40 40 0 1 1 219 117.51a67.94 67.94 0 0 1 27.43 21.68a8 8 0 0 1-1.63 11.21M190.92 212a8 8 0 1 1-13.84 8a57 57 0 0 0-98.16 0a8 8 0 1 1-13.84-8a72.06 72.06 0 0 1 33.74-29.92a48 48 0 1 1 58.36 0A72.06 72.06 0 0 1 190.92 212M128 176a32 32 0 1 0-32-32a32 32 0 0 0 32 32m-56-56a8 8 0 0 0-8-8a24 24 0 1 1 23.24-30a8 8 0 1 0 15.5-4A40 40 0 1 0 37 117.51a67.94 67.94 0 0 0-27.4 21.68a8 8 0 1 0 12.8 9.61A51.6 51.6 0 0 1 64 128a8 8 0 0 0 8-8" />
              </svg>
              <span className="lbl">
                {"User Management"}
              </span>
            </a>
            <a href="#" className="ni" data-tip={vm.nt?.AWorkspaces}>
              <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true" className="ico">
                <path fill="currentColor" d="M216 56h-40v-8a24 24 0 0 0-24-24h-48a24 24 0 0 0-24 24v8H40a16 16 0 0 0-16 16v128a16 16 0 0 0 16 16h176a16 16 0 0 0 16-16V72a16 16 0 0 0-16-16M96 48a8 8 0 0 1 8-8h48a8 8 0 0 1 8 8v8H96Zm120 24v41.61A184 184 0 0 1 128 136a184.1 184.1 0 0 1-88-22.38V72Zm0 128H40v-68.36A200.2 200.2 0 0 0 128 152a200.25 200.25 0 0 0 88-20.37zm-112-88a8 8 0 0 1 8-8h32a8 8 0 0 1 0 16h-32a8 8 0 0 1-8-8" />
              </svg>
              <span className="lbl">
                {"Workspaces"}
              </span>
            </a>
          </>)}
          {vm.navMe && (<>
            {vm.navCol && (<>
              <a href="#" className="ni admBack" onClick={vm.exitAdmin} data-tip={vm.nt?.Back}>
                <IconBackTo />
                <span className="lbl">
                  {"Back to Wipflo"}
                </span>
              </a>
            </>)}
            {vm.navExp && (<>
              <div className="ngR first admT">
                {"My Account"}
              </div>
            </>)}
            {vm.navCol && (<>
              <div className="nsep first" role="separator" />
            </>)}
            <a href="#" className={`ni ${s(vm.mePrefCls)}`} aria-current={vm.mePrefCur} data-tip={vm.nt?.MPref} onClick={vm.enterPref}>
              <IconRoleManagement />
              <span className="lbl">
                {"My Preferences"}
              </span>
            </a>
            <a href="#" className={`ni ${s(vm.meInfoCls)}`} aria-current={vm.meInfoCur} data-tip={vm.nt?.MInfo} onClick={vm.enterInfo}>
              <IconPersonalInfo />
              <span className="lbl">
                {"Personal Info"}
              </span>
            </a>
          </>)}
        </div>
        <div className="navBot">
          {vm.shCard && (<>
            <div className="shD">
              <button className="shDb" aria-label="Share Idea" data-tip="Share Idea">
                <IconShareIdea />
              </button>
              <a href="#" className="shDc" aria-label="Share Idea — have improvement feedback?">
                <IconShareIdea />
                <p>
                  {"Have improvement feedback?"}
                </p>
                <span className="shDl">
                  {"Share Idea"}
                  <svg width="13" height="13" viewBox="0 0 256 256" fill="none" aria-hidden="true" className="ar">
                    <path fill="currentColor" d="m221.66 133.66l-72 72a8 8 0 0 1-11.32-11.32L196.69 136H40a8 8 0 0 1 0-16h156.69l-58.35-58.34a8 8 0 0 1 11.32-11.32l72 72a8 8 0 0 1 0 11.32" />
                  </svg>
                </span>
              </a>
            </div>
          </>)}
          {vm.shBtn && (<>
            <a href="#" className="shBtn" data-tip={vm.nt?.Share}>
              <span className="shI">
                <IconLightbulb />
              </span>
              <span className="lbl">
                {"Share an idea"}
              </span>
            </a>
          </>)}
          {vm.shChip && (<>
            <a href="#" className="ni shChip" data-tip={vm.nt?.Share}>
              <span className="shI">
                <IconLightbulb />
              </span>
              <span className="lbl">
                {"Share an idea"}
              </span>
              <span className="shNew">
                {"New"}
              </span>
            </a>
          </>)}
          <a href="#" className="ni" data-tip={vm.nt?.Starttour}>
            <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true" className="ico">
              <path fill="currentColor" d="M183.59 213.47a8 8 0 0 1-15.18 5.06l-8-24a8 8 0 0 1 15.18-5.06ZM128 184a8 8 0 0 0-8 8v32a8 8 0 0 0 16 0v-32a8 8 0 0 0-8-8m-37.47.41a8 8 0 0 0-10.12 5.06l-8 24a8 8 0 0 0 15.18 5.06l8-24a8 8 0 0 0-5.06-10.12M248 112c0 16.22-13.37 30.89-37.65 41.29C188.22 162.78 159 168 128 168s-60.22-5.22-82.35-14.71C21.37 142.89 8 128.22 8 112c0-8.37 3.67-20.79 21.17-32.5c11.37-7.61 26.94-13.76 45.18-17.85A63.64 63.64 0 0 1 173 50.45a64.8 64.8 0 0 1 9.11 11.3C223.43 71.09 248 89.74 248 112M80 96.83v3a7.92 7.92 0 0 0 6.13 7.76A188.2 188.2 0 0 0 128 112a188 188 0 0 0 41.85-4.37a7.93 7.93 0 0 0 6.15-7.76V96a48 48 0 0 0-48.64-48C101.25 48.34 80 70.25 80 96.83M232 112c0-11.7-16.63-23.89-41.9-31.59A64.7 64.7 0 0 1 192 96v3.92a23.86 23.86 0 0 1-18.56 23.3A204 204 0 0 1 128 128a204 204 0 0 1-45.44-4.78A23.86 23.86 0 0 1 64 99.92v-3.06a65.3 65.3 0 0 1 2.13-16.52C40.72 88 24 100.25 24 112c0 18.92 42.71 40 104 40s104-21.08 104-40" />
            </svg>
            <span className="lbl">
              {"Start tour"}
            </span>
          </a>
          <div className="nsep bot" role="separator" />
          {vm.acGear && (<>
            <div className="uRow">
              <button className="avBtn" aria-label="Account menu" data-tip={vm.nt?.Me} onClick={vm.toggleAcct}>
                <span className="av navAv" style={sty("background:#0036B3;color:#fff")}>
                  {"MN"}
                </span>
              </button>
              <span className="uId">
                <span className="uN">
                  {"Mehraniya, Neeraj"}
                </span>
              </span>
              <button className={`ib sm uGear${s(vm.acctOnCls)}`} aria-label="Account settings" aria-haspopup="menu" aria-expanded={vm.acctStr} data-tip="Settings" onClick={vm.toggleAcct}>
                <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true" className="ico">
                  <path fill="currentColor" d="M128 80a48 48 0 1 0 48 48a48.05 48.05 0 0 0-48-48m0 80a32 32 0 1 1 32-32a32 32 0 0 1-32 32m109.94-52.79a8 8 0 0 0-3.89-5.4l-29.83-17l-.12-33.62a8 8 0 0 0-2.83-6.08a111.9 111.9 0 0 0-36.72-20.67a8 8 0 0 0-6.46.59L128 41.85L97.88 25a8 8 0 0 0-6.47-.6a112.1 112.1 0 0 0-36.68 20.75a8 8 0 0 0-2.83 6.07l-.15 33.65l-29.83 17a8 8 0 0 0-3.89 5.4a106.5 106.5 0 0 0 0 41.56a8 8 0 0 0 3.89 5.4l29.83 17l.12 33.62a8 8 0 0 0 2.83 6.08a111.9 111.9 0 0 0 36.72 20.67a8 8 0 0 0 6.46-.59L128 214.15L158.12 231a7.9 7.9 0 0 0 3.9 1a8.1 8.1 0 0 0 2.57-.42a112.1 112.1 0 0 0 36.68-20.73a8 8 0 0 0 2.83-6.07l.15-33.65l29.83-17a8 8 0 0 0 3.89-5.4a106.5 106.5 0 0 0-.03-41.52m-15 34.91l-28.57 16.25a8 8 0 0 0-3 3c-.58 1-1.19 2.06-1.81 3.06a7.94 7.94 0 0 0-1.22 4.21l-.15 32.25a95.9 95.9 0 0 1-25.37 14.3L134 199.13a8 8 0 0 0-3.91-1h-3.83a8.1 8.1 0 0 0-4.1 1l-28.84 16.1A96 96 0 0 1 67.88 201l-.11-32.2a8 8 0 0 0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.1 8.1 0 0 0-3-3.06l-28.6-16.29a90.5 90.5 0 0 1 0-28.26l28.52-16.28a8 8 0 0 0 3-3c.58-1 1.19-2.06 1.81-3.06a7.94 7.94 0 0 0 1.22-4.21l.15-32.25a95.9 95.9 0 0 1 25.37-14.3L122 56.87a8 8 0 0 0 4.1 1h3.64a8.1 8.1 0 0 0 4.1-1l28.84-16.1A96 96 0 0 1 188.12 55l.11 32.2a8 8 0 0 0 1.22 4.22c.62 1 1.23 2 1.8 3.06a8.1 8.1 0 0 0 3 3.06l28.6 16.29a90.5 90.5 0 0 1 .05 28.29Z" />
                </svg>
              </button>
              {vm.acctOpen && (<>
                <div className="menu acctM" role="menu">
                  <button role="menuitem" className="mi am" onClick={vm.enterAdmin}>
                    <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true" className="ico">
                      <path fill="currentColor" d="M208 40H48a16 16 0 0 0-16 16v56c0 52.72 25.52 84.67 46.93 102.19c23.06 18.86 46 25.26 47 25.53a8 8 0 0 0 4.2 0c1-.27 23.91-6.67 47-25.53C198.48 196.67 224 164.72 224 112V56a16 16 0 0 0-16-16m0 72c0 37.07-13.66 67.16-40.6 89.42a129.3 129.3 0 0 1-39.4 22.2a128.3 128.3 0 0 1-38.92-21.81C61.82 179.51 48 149.3 48 112V56h160ZM82.34 141.66a8 8 0 0 1 11.32-11.32L112 148.69l50.34-50.35a8 8 0 0 1 11.32 11.32l-56 56a8 8 0 0 1-11.32 0Z" />
                    </svg>
                    <span className="amL">
                      <span>
                        {"Administration"}
                      </span>
                    </span>
                  </button>
                  <button role="menuitem" className="mi am" onClick={vm.enterPref}>
                    <IconRoleManagement />
                    <span className="amL">
                      <span>
                        {"My Preferences"}
                      </span>
                    </span>
                  </button>
                  <button role="menuitem" className="mi am" onClick={vm.enterInfo}>
                    <IconPersonalInfo />
                    <span className="amL">
                      <span>
                        {"Personal Info"}
                      </span>
                    </span>
                  </button>
                  <div className="msep" />
                  <button role="menuitem" className="mi am danger" onClick={vm.closeAcct}>
                    <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true" className="ico">
                      <path fill="currentColor" d="M120 216a8 8 0 0 1-8 8H48a8 8 0 0 1-8-8V40a8 8 0 0 1 8-8h64a8 8 0 0 1 0 16H56v160h56a8 8 0 0 1 8 8m109.66-93.66l-40-40a8 8 0 0 0-11.32 11.32L204.69 120H112a8 8 0 0 0 0 16h92.69l-26.35 26.34a8 8 0 0 0 11.32 11.32l40-40a8 8 0 0 0 0-11.32" />
                    </svg>
                    <span className="amL">
                      <span>
                        {"Logout"}
                      </span>
                    </span>
                  </button>
                </div>
              </>)}
            </div>
          </>)}
          {vm.acRow && (<>
            <div className="uRow">
              <button className={`uBtn${s(vm.acctOnCls)}`} aria-haspopup="menu" aria-expanded={vm.acctStr} data-tip={vm.nt?.Me} onClick={vm.toggleAcct}>
                <span className="av navAv" style={sty("background:#0036B3;color:#fff")}>
                  {"MN"}
                </span>
                <span className="uId">
                  <span className="uN">
                    {"Mehraniya, Neeraj"}
                  </span>
                </span>
                <span className="uChev">
                  <svg width="17" height="17" viewBox="0 0 256 256" fill="none" aria-hidden="true" className="ico">
                    <path fill="currentColor" d="M128 80a48 48 0 1 0 48 48a48.05 48.05 0 0 0-48-48m0 80a32 32 0 1 1 32-32a32 32 0 0 1-32 32m109.94-52.79a8 8 0 0 0-3.89-5.4l-29.83-17l-.12-33.62a8 8 0 0 0-2.83-6.08a111.9 111.9 0 0 0-36.72-20.67a8 8 0 0 0-6.46.59L128 41.85L97.88 25a8 8 0 0 0-6.47-.6a112.1 112.1 0 0 0-36.68 20.75a8 8 0 0 0-2.83 6.07l-.15 33.65l-29.83 17a8 8 0 0 0-3.89 5.4a106.5 106.5 0 0 0 0 41.56a8 8 0 0 0 3.89 5.4l29.83 17l.12 33.62a8 8 0 0 0 2.83 6.08a111.9 111.9 0 0 0 36.72 20.67a8 8 0 0 0 6.46-.59L128 214.15L158.12 231a7.9 7.9 0 0 0 3.9 1a8.1 8.1 0 0 0 2.57-.42a112.1 112.1 0 0 0 36.68-20.73a8 8 0 0 0 2.83-6.07l.15-33.65l29.83-17a8 8 0 0 0 3.89-5.4a106.5 106.5 0 0 0-.03-41.52m-15 34.91l-28.57 16.25a8 8 0 0 0-3 3c-.58 1-1.19 2.06-1.81 3.06a7.94 7.94 0 0 0-1.22 4.21l-.15 32.25a95.9 95.9 0 0 1-25.37 14.3L134 199.13a8 8 0 0 0-3.91-1h-3.83a8.1 8.1 0 0 0-4.1 1l-28.84 16.1A96 96 0 0 1 67.88 201l-.11-32.2a8 8 0 0 0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.1 8.1 0 0 0-3-3.06l-28.6-16.29a90.5 90.5 0 0 1 0-28.26l28.52-16.28a8 8 0 0 0 3-3c.58-1 1.19-2.06 1.81-3.06a7.94 7.94 0 0 0 1.22-4.21l.15-32.25a95.9 95.9 0 0 1 25.37-14.3L122 56.87a8 8 0 0 0 4.1 1h3.64a8.1 8.1 0 0 0 4.1-1l28.84-16.1A96 96 0 0 1 188.12 55l.11 32.2a8 8 0 0 0 1.22 4.22c.62 1 1.23 2 1.8 3.06a8.1 8.1 0 0 0 3 3.06l28.6 16.29a90.5 90.5 0 0 1 .05 28.29Z" />
                  </svg>
                </span>
              </button>
              {vm.acctOpen && (<>
                <div className="menu acctM rich" role="menu">
                  <div className="amH">
                    <span className="av navAv lg" style={sty("background:#0036B3;color:#fff")}>
                      {"MN"}
                    </span>
                    <span className="uId">
                      <span className="uN">
                        {"Mehraniya, Neeraj"}
                      </span>
                      <span className="uR">
                        {"neeraj.m@wipflo.com"}
                      </span>
                    </span>
                  </div>
                  <div className="msep" />
                  <button role="menuitem" className="mi am" onClick={vm.closeAcct}>
                    <svg width="17" height="17" viewBox="0 0 256 256" fill="none" aria-hidden="true" className="ico">
                      <path fill="currentColor" d="M128 24a104 104 0 1 0 104 104A104.11 104.11 0 0 0 128 24M74.08 197.5a64 64 0 0 1 107.84 0a87.83 87.83 0 0 1-107.84 0M96 120a32 32 0 1 1 32 32a32 32 0 0 1-32-32m97.76 66.41a79.66 79.66 0 0 0-36.06-28.75a48 48 0 1 0-59.4 0a79.66 79.66 0 0 0-36.06 28.75a88 88 0 1 1 131.52 0" />
                    </svg>
                    <span className="amL">
                      <span>
                        {"Profile & preferences"}
                      </span>
                    </span>
                  </button>
                  <button role="menuitem" className="mi am" onClick={vm.closeAcct}>
                    <svg width="17" height="17" viewBox="0 0 256 256" fill="none" aria-hidden="true" className="ico">
                      <path fill="currentColor" d="M208 40H48a16 16 0 0 0-16 16v56c0 52.72 25.52 84.67 46.93 102.19c23.06 18.86 46 25.26 47 25.53a8 8 0 0 0 4.2 0c1-.27 23.91-6.67 47-25.53C198.48 196.67 224 164.72 224 112V56a16 16 0 0 0-16-16m0 72c0 37.07-13.66 67.16-40.6 89.42a129.3 129.3 0 0 1-39.4 22.2a128.3 128.3 0 0 1-38.92-21.81C61.82 179.51 48 149.3 48 112V56h160ZM82.34 141.66a8 8 0 0 1 11.32-11.32L112 148.69l50.34-50.35a8 8 0 0 1 11.32 11.32l-56 56a8 8 0 0 1-11.32 0Z" />
                    </svg>
                    <span className="amL">
                      <span>
                        {"Administration"}
                      </span>
                    </span>
                  </button>
                  <button role="menuitem" className="mi am" onClick={vm.closeAcct}>
                    <svg width="17" height="17" viewBox="0 0 256 256" fill="none" aria-hidden="true" className="ico">
                      <path fill="currentColor" d="M183.59 213.47a8 8 0 0 1-15.18 5.06l-8-24a8 8 0 0 1 15.18-5.06ZM128 184a8 8 0 0 0-8 8v32a8 8 0 0 0 16 0v-32a8 8 0 0 0-8-8m-37.47.41a8 8 0 0 0-10.12 5.06l-8 24a8 8 0 0 0 15.18 5.06l8-24a8 8 0 0 0-5.06-10.12M248 112c0 16.22-13.37 30.89-37.65 41.29C188.22 162.78 159 168 128 168s-60.22-5.22-82.35-14.71C21.37 142.89 8 128.22 8 112c0-8.37 3.67-20.79 21.17-32.5c11.37-7.61 26.94-13.76 45.18-17.85A63.64 63.64 0 0 1 173 50.45a64.8 64.8 0 0 1 9.11 11.3C223.43 71.09 248 89.74 248 112M80 96.83v3a7.92 7.92 0 0 0 6.13 7.76A188.2 188.2 0 0 0 128 112a188 188 0 0 0 41.85-4.37a7.93 7.93 0 0 0 6.15-7.76V96a48 48 0 0 0-48.64-48C101.25 48.34 80 70.25 80 96.83M232 112c0-11.7-16.63-23.89-41.9-31.59A64.7 64.7 0 0 1 192 96v3.92a23.86 23.86 0 0 1-18.56 23.3A204 204 0 0 1 128 128a204 204 0 0 1-45.44-4.78A23.86 23.86 0 0 1 64 99.92v-3.06a65.3 65.3 0 0 1 2.13-16.52C40.72 88 24 100.25 24 112c0 18.92 42.71 40 104 40s104-21.08 104-40" />
                    </svg>
                    <span className="amL">
                      <span>
                        {"Start tour"}
                      </span>
                    </span>
                  </button>
                  <div className="msep" />
                  <button role="menuitem" className="mi am danger" onClick={vm.closeAcct}>
                    <svg width="17" height="17" viewBox="0 0 256 256" fill="none" aria-hidden="true" className="ico">
                      <path fill="currentColor" d="M120 216a8 8 0 0 1-8 8H48a8 8 0 0 1-8-8V40a8 8 0 0 1 8-8h64a8 8 0 0 1 0 16H56v160h56a8 8 0 0 1 8 8m109.66-93.66l-40-40a8 8 0 0 0-11.32 11.32L204.69 120H112a8 8 0 0 0 0 16h92.69l-26.35 26.34a8 8 0 0 0 11.32 11.32l40-40a8 8 0 0 0 0-11.32" />
                    </svg>
                    <span className="amL">
                      <span>
                        {"Log out"}
                      </span>
                    </span>
                  </button>
                </div>
              </>)}
            </div>
          </>)}
        </div>
        {vm.acctOpen && (<>
          <button className="navScrim" aria-label="Close account menu" onClick={vm.closeAcct} />
        </>)}
      </nav>
    </>
  );
}
