/* eslint-disable */
// Prototype behaviour and sample data for the Queries page.
// createQueriesLogic(Base, CFG) returns a class whose renderVals() produces the view-model
// consumed by the components in this folder. CFG presets the starting state (see src/routes.js).
export function createQueriesLogic(DCLogic, CFG) {

const ME='NM';
const PID={NM:'104823',AR:'102217',ML:'103561',AK:'105902',DO:'101448',HB:'106315',RM:'102986',SR:'104157',TB:'100732',JW:'105240',PN:'103019',KS:'106784',LG:'101905',OB:'104466'};
const PEOPLE={NM:['Neeraj Mehraniya','#DCE6FF','#0036B3'],AR:['Ananya Rao','#FDE7D9','#8A3A0E'],ML:['Marcus Lee','#DDF3E8','#0A5A36'],AK:['Aisha Khan','#EFE5FF','#4B1FB8'],DO:['Daniel Ortiz','#FFF1C7','#7A4A00'],HB:['Hannah Brooks','#FCE4EF','#9C1F57'],RM:['Rohan Mehta','#DFF2F7','#0B5566'],SR:['Sofia Rossi','#F2E9DE','#6B4A1F'],TB:['Tom Becker','#E8EAF0','#323A4D'],JW:['Julia Weiss','#E3F0D7','#3B5E12'],PN:['Priya Nair','#FFE4E0','#8F1D12'],KS:['Kenji Sato','#E0F2FE','#075985'],LG:['Laura Gomez','#F3E8FF','#6B21A8'],OB:['Omar Bashir','#ECFCCB','#3F6212']};
Object.keys(PEOPLE).forEach(k=>{const p=PEOPLE[k][0].split(' ');const f=p.shift();PEOPLE[k][0]=p.join(' ')+', '+f+' ['+PID[k]+']';});
const SC={notstarted:['#F6F7F8','#68727E','#68727E'],waiting:['#FFF8E6','#966B00','#966B00'],setup:['#FFF8E6','#966B00','#966B00'],ready:['#E8E8E8','#181919','#181919'],working:['#E6F8FF','#0079A3','#0079A3'],inprogress:['#E6F8FF','#0079A3','#0079A3'],active:['#E6F8FF','#0079A3','#0079A3'],toreview:['#F7E6FF','#A400F2','#A400F2'],review:['#F7E6FF','#A400F2','#A400F2'],rework:['#F6ECE6','#A33C00','#A33C00'],snooze:['#FFEEE8','#CE3300','#CE3300'],hold:['#FFEEE8','#CE3300','#CE3300'],done:['#E6F5F0','#007D54','#007D54'],complete:['#E6F5F0','#007D54','#007D54'],external:['#FFF8E6','#966B00','#966B00'],all:['#EEF1F6','#101828','#344054']};
const SCD={notstarted:'#A9B0B8',waiting:'#FFB703',setup:'#FFB703',ready:'#E4E7EC',working:'#00BDFF',inprogress:'#00BDFF',active:'#00BDFF',toreview:'#C866FF',review:'#C866FF',rework:'#E0743A',snooze:'#FF5017',hold:'#FF5017',done:'#00C483',complete:'#00C483',external:'#FFB703',all:'#E8ECF3'};
const LBL={waiting:'Waiting',toreview:'To Review',rework:'Rework',snooze:'Snooze',external:'Waiting on External',done:'Done/Accepted',hold:'Hold',notstarted:'Not Started',all:'All',setup:'Setup',ready:'Ready',working:'Working',inprogress:'In progress',review:'In review',complete:'Complete',active:'Active'};
const ST_WS=['setup','notstarted','working','hold','complete'];
const ST_WI=['waiting','ready','notstarted','working','toreview','rework','snooze','external','done'];
const PCT={active:50,waiting:0,toreview:90,rework:60,snooze:30,external:40,done:100,setup:10,ready:0,notstarted:0,working:55,inprogress:50,review:90,hold:35,complete:100};
let DK=false;
function hexA(h,a){const n=parseInt(h.slice(1),16);return 'rgba('+(n>>16)+','+((n>>8)&255)+','+(n&255)+','+a+')';}
function sc(k){const c=SC[k];return DK?[hexA(SCD[k],.14),SCD[k],SCD[k]]:c;}
function pp(k){if(!k)return null;const p=PEOPLE[k];return {ini:k,name:p[0],style:DK?'background:'+p[2]+';color:#fff':'background:'+p[1]+';color:'+p[2]};}
function money(n){return '$'+Math.round(n).toLocaleString('en-US');}
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const T0=Date.UTC(2026,11,11);
function iso(d){return new Date(T0+d*864e5).toISOString().slice(0,10);}
function fdate(s){if(!s)return '';const p=s.split('-').map(Number);return String(p[1]).padStart(2,'0')+'/'+String(p[2]).padStart(2,'0')+'/'+p[0];}
function fmonth(s){if(!s)return '';const p=s.split('-').map(Number);return MON[p[1]-1]+' '+p[0];}
function diffOf(s){const p=s.split('-').map(Number);return Math.round((Date.UTC(p[0],p[1]-1,p[2])-T0)/864e5);}
// ---------- deterministic sample data ----------
let seed=7;function rnd(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646;}
function pick(a){return a[Math.floor(rnd()*a.length)];}
const CLIENTS=[['Meridian Foods Inc.','Food & Beverage'],['Kestrel Capital Partners LP','Private Equity'],['Halvorsen Logistics LLC','Transportation'],['Brightwater Dental Group','Healthcare'],['Orchard Family Trust','Trusts & Estates'],['Sable & Finch Architects','Professional Services'],['Northgate Realty Holdings','Real Estate'],['Tidewater Marine Co.','Manufacturing'],['Ironleaf Software Inc.','Technology'],['Bluefield Energy Corp.','Energy'],['Cobalt Ridge Mining','Mining'],['Larkspur Hospitality Group','Hospitality'],['Pinecrest Medical Partners','Healthcare'],['Summit Ag Cooperative','Agriculture'],['Harborview Retail Inc.','Retail'],['Quill & Ledger Publishing','Media'],['Westbrook Family Office','Trusts & Estates'],['Aurora Biotech Ltd.','Life Sciences']];
const PARENTS={'Kestrel Capital Partners LP':['Kestrel Holdings','C-1001'],'Pinecrest Medical Partners':['Pinecrest Health System','C-1002'],'Westbrook Family Office':['Westbrook Holdings','C-1003'],'Larkspur Hospitality Group':['Larkspur Ventures','C-1004']};
const DEPTS=['Federal Tax','State & Local Tax','International Tax','Private Client','Partnership Tax','Credits & Incentives'];
const TPL=[['1120 Corporate Return','Federal Tax'],['1065 Partnership Return','Partnership Tax'],['1041 Trust Return','Private Client'],['Income Tax Provision','Federal Tax'],['State Apportionment','State & Local Tax'],['R&D Credit Study','Credits & Incentives'],['Transfer Pricing Review','International Tax'],['Extension Package','Federal Tax'],['Sales & Use Tax Filing','State & Local Tax'],['K-1 Package','Partnership Tax']];
const WI_TASKS={'1120 Corporate Return':['Trial balance mapping','Book-to-tax reconciliation','Fixed asset rollforward'],'1065 Partnership Return':['Partner capital accounts','K-1 preparation','Section 754 adjustments'],'1041 Trust Return':['Distribution schedule','Beneficiary letters'],'Income Tax Provision':['Deferred tax rollforward','Rate reconciliation','Uncertain tax positions memo'],'State Apportionment':['Sales factor sourcing','Payroll factor by state','Nexus review'],'R&D Credit Study':['Qualified expense workpaper','Contemporaneous documentation'],'Transfer Pricing Review':['Benchmarking study','Intercompany agreements'],'Extension Package':['Form 7004 preparation','Payment calculation'],'Sales & Use Tax Filing':['Monthly return prep','Exemption certificates'],'K-1 Package':['K-1 review','State composite schedule']};
const PPL=Object.keys(PEOPLE).filter(k=>k!==ME);
const TAGS=['Key account','Multi-state','Calendar YE','Fiscal YE','New client','Audit support','Busy season'];
const SQUADS={'Federal Tax':'Federal Core','State & Local Tax':'SALT Pod','International Tax':'International Desk','Private Client':'Private Client Pod','Partnership Tax':'Partnership Pod','Credits & Incentives':'Credits Lab'};
const WS=[];const WIS=[];
for(let n=0;n<96;n++){const c=CLIENTS[n%CLIENTS.length];const t=TPL[(n*3+Math.floor(n/CLIENTS.length))%TPL.length];const yr=n%5===0?2025:2026;
  const st=pick(['setup','notstarted','working','working','working','hold','complete']);
  const due=Math.round(rnd()*130)-15;const tgt=Math.round(8+rnd()*60);const act=st==='complete'?Math.round(tgt*(.8+rnd()*.5)):Math.round(tgt*PCT[st]/100*(.7+rnd()*.7));
  const bmax=Math.round((6+rnd()*60))*1000;const bmin=Math.round(bmax*(.65+rnd()*.2)/100)*100;const cost=Math.round(bmax*(act/Math.max(1,tgt))*(.8+rnd()*.4));
  const par=PARENTS[c[0]];const tags=TAGS.filter(()=>rnd()<.25).slice(0,3);
  const em=n%4===0?'AR':pick(PPL),pm=n%3===0?ME:pick(PPL);
  const w={id:'WS-'+(3100+n),name:c[0].split(/[ ,]/)[0]+' — '+t[0]+' '+yr,client:c[0],clientId:'C-'+(2000+(n%CLIENTS.length)*7),status:st,pct:st==='complete'?100:(st==='working'?Math.round(20+rnd()*60):PCT[st]),squad:SQUADS[t[1]],
    dueDate:iso(due),beginMonth:iso(-60-Math.round(rnd()*60)).slice(0,7)+'-01',bmax:bmax,bmin:bmin,bta:Math.round(cost/bmax*100),cye:(n%3?'2026-12-31':'2026-06-30'),complexity:pick(['Low','Medium','High']),
    cta:Math.round(cost/Math.max(1,bmin)*100),created:iso(-90-Math.round(rnd()*200)),cyInv:Math.round(bmax*(.9+rnd()*.3)),cyTA:Math.round(bmax*(.25+rnd()*.2)),dept:t[1],wsDue:iso(due+Math.round(rnd()*20)),autoRoll:rnd()<.6,
    endMonth:iso(due+30).slice(0,7)+'-01',engLetter:pick(['Signed','Signed','Sent','Not sent']),em:em,industry:c[1],ipm:pick(PPL),chargeable:rnd()<.85,okContact:rnd()<.8,offshore:rnd()<.3,
    options:pick(['Standard','Expedited','Review only','Prepare & review']),period:pick(['Annual','Q4','Q3','Monthly']),priority:pick(['High','Medium','Medium','Low']),published:iso(-30-Math.round(rnd()*120)),
    pyInv:Math.round(bmax*(.8+rnd()*.3)),pyTA:Math.round(bmax*(.2+rnd()*.2)),re:pick(PPL),pre:pick(PPL),template:t[0],actualDays:act,targetDays:tgt,lastEdited:iso(-Math.round(rnd()*20)),
    oppId:'OPP-'+(48000+n*13),pm:pm,year:String(yr),tags:tags,projectId:'PRJ-'+(7700+n),autoPublish:iso(due-10),renewable:pick(['Renewable','Renewed','Not renewable','Under review']),
    parentId:par?par[1]:'',wsYearEnd:yr+'-12-31',parentName:par?par[0]:'',partner:pick(['JW','ML','KS'])};
  WS.push(w);
  const tasks=WI_TASKS[t[0]];tasks.forEach((tn,j)=>{const ws2=w.status;const wst=ws2==='complete'?'done':(ws2==='hold'&&j===0?'snooze':pick(['waiting','ready','notstarted','working','working','toreview','rework','external','done']));
    const a=(n%3===0&&j===0)?ME:pick(PPL),r1=(j===1&&n%4===0)?ME:pick(PPL),r2=rnd()<.7?pick(PPL):'';
    WIS.push(Object.assign({},w,{wid:'WI-'+(50000+n*10+j),wi:tn,assignee:a,r1:r1,r2:r2,wsStatus:ws2,status:wst,pct:wst==='working'?Math.round(20+rnd()*70):PCT[wst],dueDate:iso(due-6+j*3),parent:w}));});
  w.items=WIS.filter(x=>x.parent===w);}
WS.forEach(w=>{w.t='ws';w.title=w.name;w.rid=w.id;w.related=WS.filter(o=>o!==w&&o.client===w.client).slice(0,3);});
WIS.forEach(x=>{x.t='wi';x.title=x.wi;x.rid=x.wid;});
const ENS=[];const ENMAP={};
WS.forEach(w=>{const k=w.client+'|'+w.year;let e=ENMAP[k];if(!e){const n=ENS.length;e={t:'en',id:'EN-'+(810+n),rid:'EN-'+(810+n),client:w.client,clientId:w.clientId,year:w.year,title:w.client.split(/[ ,]/)[0]+' — '+w.year+' Tax Engagement',oppId:w.oppId,engMgr:w.em,renewal:n%2===0?iso(200+n*3):'',ws:[]};ENMAP[k]=e;ENS.push(e);}e.ws.push(w);w.eng=e;w.engName=e.title;});
ENS.forEach(e=>{const st=e.ws.map(w=>w.status);e.status=st.every(x=>x==='complete')?'complete':(st.every(x=>x==='setup'||x==='notstarted')?'notstarted':'working');e.dueDate=e.ws.map(w=>w.dueDate).sort().slice(-1)[0];e.sellPrice=Math.round(e.ws.reduce((a,w)=>a+w.bmax,0)*1.18/100)*100;});
const DL_NAMES=['Return filed','Client copy delivered','Extension filed','Signed 8879 received','Workpapers archived'];
const DLS=[];WS.forEach((w,n)=>{const cnt=1+(n%2);for(let j=0;j<cnt;j++){const ext=(n+j)%3===0;const od=w.dueDate;DLS.push({t:'dl',rid:'DL-'+(7200+n*2+j),id:'DL-'+(7200+n*2+j),title:DL_NAMES[(n+j*2)%DL_NAMES.length],client:w.client,clientId:w.clientId,dept:w.dept,squad:w.squad,name:w.name,engName:w.engName,origDue:od,curDue:ext?iso(diffOf(od)+30):'',note:(n+j)%4===0?'Client requested a paper copy':'',efile:(n+j)%5!==0,status:(w.status==='complete'||(n+j)%6===0)?'complete':'active',parent:w});}});
WS.forEach(w=>{w.dls=DLS.filter(x=>x.parent===w);w.kids=w.items.concat(w.dls);});
WIS.forEach(x=>{x.engName=x.parent.engName;x.owner=x.assignee;});WS.forEach(w=>{w.owner=w.em;});ENS.forEach(e=>{e.owner=e.engMgr;});
const ALL={en:ENS,ws:WS,wi:WIS,dl:DLS};
const TORD=['en','ws','wi','dl'];const TN={en:'Engagement',ws:'Workstream',wi:'Work item',dl:'Deliverable'};const TNP={en:'Engagements',ws:'Workstreams',wi:'Work items',dl:'Deliverables'};
const kidsOf=r=>r.t==='en'?r.ws:(r.t==='ws'?r.kids:[]);
const parentOf=r=>r.t==='ws'?r.eng:((r.t==='wi'||r.t==='dl')?r.parent:null);
const LINKS=[{k:'child',label:'Child',hint:'Engagement → workstreams; workstream → work items and deliverables',get:r=>kidsOf(r)},{k:'parent',label:'Parent',hint:'Item → the item it sits under',get:r=>{const p=parentOf(r);return p?[p]:[];}},{k:'related',label:'Related',hint:'Workstream ↔ workstreams linked as related',get:r=>r.t==='ws'?r.related:[]}];
const QT={flat:['Flat list','Workstreams or work items in a single list'],links:['Items and direct links','Top-level items plus the items they link to, one level deep'],tree:['Tree of items','Engagements → workstreams → work items and deliverables']};
const DX={qt:'flat',lvt:[],lclauses:[],lgroups:[],linkMode:'with',linkAny:true,linkSel:[],treeMatch:'top'};
const XKEYS=Object.keys(DX);
// ---------- columns (from the list provided) ----------
const COLS=[['name','Workstream Name','text',260],['squad','Squad','enum',150],['client','Client Name','text',200],['clientId','Client ID','mono',96],['status','Status','status',190],['dueDate','Deliverable Due Date','date',150],['beginMonth','Beginning Month','month',130],['bmax','Budgeted Max cost','amount',140],['bmin','Budgeted Min cost','amount',140],['bta','Budget to Actual','percent',130],['cye','Client Year End','date',128],['complexity','Complexity','level',112],['cta','Cost to Actual','percent',122],['created','Created On','date',124],['cyInv','CY Anticipated Invoice','amount',170],['cyTA','CY Anticipated T&A Fee','amount',170],['dept','Department Name','text',170],['wsDue','WS Due Date','date',124],['autoRoll','Auto Roll','bool',92],['endMonth','Ending Month','month',122],['engLetter','Engagement Letter','letter',150],['em','EM','person',170],['industry','Industry Name','text',160],['ipm','IPM','person',170],['chargeable','Chargeable','bool',104],['okContact','Okay To Contact','bool',132],['offshore','Offshore Security','bool',138],['options','Options','text',140],['period','Period','text',100],['priority','Priority','priority',112],['published','Published on','date',124],['pyInv','PY Invoice','amount',120],['pyTA','PY T&A Fee','amount',120],['re','RE','person',170],['pre','PRE','person',170],['template','Template Name','text',190],['actualDays','Total Actual days','days',132],['targetDays','Total Target days','days',132],['lastEdited','Last Edited On','date',128],['oppId','Opportunity ID','mono',124],['pm','PM','person',170],['year','Year','mono',72],['tags','Client Tags','tags',210],['projectId','Project ID','mono',104],['autoPublish','Auto Publish Date','date',140],['renewable','Renewable Status','text',150],['parentId','Parent Client ID','mono',128],['wsYearEnd','WS Year End','date',120],['parentName','Parent Client Name','text',180],['partner','Signing Partner','person',170]];
const WI_EXTRA=[['wi','Work item','text',250],['assignee','Assignee','person',170],['r1','Reviewer 1','person',170],['r2','Reviewer 2','person',170],['wsStatus','Workstream Status','status',170]];
const DEF_WS=['name','client','status','dept','em','priority','actualDays','targetDays','pm'];
const DEF_WI=['wi','name','client','assignee','r1','r2','status','priority','dueDate'];
const FT4=['en','ws','wi','dl'];const LINKK=['name','wi','client'];
const XF=[['title','Title','text',300,FT4],['rid','ID','mono',110,FT4],['itype','Item type','itype',130,FT4],['engName','Engagement','text',240,['ws','wi','dl']],
 ['sellPrice','Engagement Sell Price','amount',170,['en']],['renewal','Renewal Date','date',140,['en']],['engMgr','Engagement Manager','person',200,['en']],
 ['origDue','Original Due Date','date',150,['dl']],['curDue','Current Due Date','date',150,['dl']],['note','Note','text',220,['dl']],['efile','eFile','bool',90,['dl']]];
const COLMAP={};COLS.concat(WI_EXTRA).forEach(c=>COLMAP[c[0]]=c);XF.forEach(c=>COLMAP[c[0]]=[c[0],c[1],c[2],c[3]]);COLMAP._none=['_none','','text',0];
const ORDER_WS=COLS.map(c=>c[0]);const ORDER_WI=['wi'].concat(['assignee','r1','r2']).concat(COLS.map(c=>c[0]));
// ---------- query model ----------
const ENUMS={priority:['High','Medium','Low'],complexity:['Low','Medium','High'],dept:DEPTS,engLetter:['Signed','Sent','Not sent'],renewable:['Renewable','Renewed','Not renewable','Under review'],
  period:['Annual','Q4','Q3','Monthly'],options:['Standard','Expedited','Review only','Prepare & review'],industry:CLIENTS.map(c=>c[1]).filter((v,i,a)=>a.indexOf(v)===i).sort(),
  template:TPL.map(t=>t[0]),squad:Object.keys(SQUADS).map(k=>SQUADS[k]),year:['2025','2026'],tags:TAGS,client:CLIENTS.map(c=>c[0])};
const FTYPE={text:'text',mono:'text',status:'enum',level:'enum',letter:'enum',priority:'enum',enum:'enum',person:'person',date:'date',month:'date',amount:'num',percent:'num',days:'num',bool:'bool',tags:'tags'};
const OPS={text:['=','<>','Contains','Does not contain','Is empty','Is not empty'],enum:['=','<>','In','Not in','Is empty','Is not empty'],person:['=','<>','In','Not in','Is empty','Is not empty'],
  date:['=','<>','>','<','>=','<=','Is empty','Is not empty'],num:['=','<>','>','<','>=','<='],bool:['='],tags:['Contains','Does not contain','Is empty','Is not empty']};
const NOVAL=['Is empty','Is not empty'];const MULTI=['In','Not in'];
const FTYPES={};COLS.forEach(c=>FTYPES[c[0]]=['ws','wi']);WI_EXTRA.forEach(c=>FTYPES[c[0]]=['wi']);XF.forEach(c=>FTYPES[c[0]]=c[4]);
['client','clientId','status'].forEach(k=>FTYPES[k]=FT4);FTYPES.dueDate=['en','ws','wi'];FTYPES.oppId=['en','ws'];FTYPES.squad=['ws','wi','dl'];FTYPES.dept=['ws','wi','dl'];FTYPES.name=['ws','wi','dl'];
const FMAP=COLMAP;FTYPE.itype='text';
const FORDER=['title','rid','status','client','clientId','engName','name','wi','assignee','r1','r2','wsStatus','squad','dept','dueDate','oppId','sellPrice','renewal','engMgr','origDue','curDue','note','efile'].concat(COLS.map(c=>c[0])).filter((k,i,a)=>a.indexOf(k)===i);
const fieldsFor=ts=>FORDER.filter(k=>FTYPES[k]&&FTYPES[k].some(t=>ts.indexOf(t)>-1));
const STATUS_OF={en:['notstarted','working','complete'],ws:ST_WS,wi:ST_WI,dl:['active','complete']};
const flabel=(ts,k)=>{ts=tarr(ts);if(k==='status')return ts.length===1?TN[ts[0]]+' Status':'Status';return FMAP[k][1];};
function ftype(k){return FTYPE[FMAP[k][2]];}
function enumVals(vt,k){vt=tarr(vt);if(k==='status'){const o=[];vt.forEach(t=>STATUS_OF[t].forEach(x=>{if(o.indexOf(x)<0)o.push(x);}));return o.map(x=>[x,LBL[x]]);}if(k==='wsStatus')return ST_WS.map(x=>[x,LBL[x]]);
  if(FMAP[k][2]==='person')return [['@Me','@Me (current user)']].concat(Object.keys(PEOPLE).map(p=>[p,PEOPLE[p][0]]));if(FMAP[k][2]==='bool')return [['yes','Yes'],['no','No']];return (ENUMS[k]||[]).map(x=>[x,x]);}
const DEFC={en:['title','oppId','client','status','dueDate','sellPrice','renewal','engMgr'],ws:['title','client','status','dept','em','priority','actualDays','targetDays','pm'],wi:['title','name','client','assignee','r1','r2','status','squad','dueDate'],dl:['title','name','client','status','origDue','curDue','efile','note']};
const sigOf=ts=>TORD.filter(t=>ts.indexOf(t)>-1).join('+');
const defCols=ts=>ts.length===1?DEFC[ts[0]].slice():['title','itype','status','client','engName','dueDate'].concat(ts.indexOf('dl')>-1?['curDue']:[]);
const DEF_COLS={ws:['name','client','status','dept','em','priority','actualDays','targetDays','pm'],wi:['wi','name','client','assignee','r1','r2','status','squad','dueDate']};
let CID=100;const C=(andOr,field,op,value)=>({id:'c'+(CID++),andOr:andOr,field:field,op:op,value:value});
const SAMPLE=[
 {id:'Q1',name:'My open work items',owner:'NM',updated:-1,pinned:true,vt:'wi',clauses:[C('And','assignee','=','@Me'),C('And','status','Not in',['done','snooze'])],groups:[]},
 {id:'Q2',name:'Workstreams on hold',owner:'NM',updated:-3,pinned:false,vt:'ws',clauses:[C('And','status','=','hold')],groups:[]},
 {id:'Q3',name:'High burn — Federal or SALT',owner:'AR',updated:-5,pinned:true,vt:'ws',clauses:[C('And','bta','>=','40'),C('And','dept','=','Federal Tax'),C('Or','dept','=','State & Local Tax'),C('And','status','<>','complete')],groups:[{s:1,e:2}]},
 {id:'Q4',name:'To review this week',owner:'NM',updated:-8,pinned:false,vt:'wi',clauses:[C('And','status','=','toreview'),C('And','dueDate','<=','@Today + 7')],groups:[]},
 {id:'Q5',name:'Waiting on external — SALT Pod',owner:'ML',updated:-12,pinned:false,vt:'wi',clauses:[C('And','status','=','external'),C('And','squad','=','SALT Pod')],groups:[]},
 {id:'Q6',name:'Busy season — due before Mar 15 across all departments and parent clients',owner:'AR',updated:-21,pinned:false,vt:'ws',clauses:[C('And','dueDate','<','2027-03-15'),C('And','status','Not in',['complete'])],groups:[]},
 {id:'Q7',name:'Rework items by squad',owner:'KS',updated:-34,pinned:false,vt:'wi',clauses:[C('And','status','=','rework')],groups:[]},
 {id:'Q8',name:'Federal workstreams with work items in review or rework',owner:'NM',updated:-2,pinned:false,vt:['ws'],clauses:[C('And','dept','=','Federal Tax')],groups:[],x:{qt:'links',lvt:['wi'],lclauses:[C('And','status','In',['toreview','rework'])],lgroups:[],linkMode:'with',linkAny:false,linkSel:['child'],treeMatch:'top'}},
 {id:'Q9',name:'2026 engagements — full hierarchy',owner:'ML',updated:-4,pinned:true,vt:['en'],clauses:[C('And','status','=','working'),C('And','client','=',['Westbrook Family Office','Larkspur Hospitality Group','Summit Ag Cooperative','Brightwater Dental Group'])],groups:[],x:{qt:'tree',lvt:['ws','wi','dl'],lclauses:[C('And','status','Not in',['done','complete'])],lgroups:[],linkMode:'with',linkAny:true,linkSel:[],treeMatch:'top'}},
 {id:'Q10',name:'Workstreams on hold and their related workstreams',owner:'KS',updated:-6,pinned:false,vt:['ws'],clauses:[C('And','status','In',['hold','notstarted'])],groups:[],x:{qt:'links',lvt:['ws'],lclauses:[C('And','','=','')],lgroups:[],linkMode:'with',linkAny:false,linkSel:['related'],treeMatch:'top'}},
 {id:'Q11',name:'Open engagements and deliverables due',owner:'NM',updated:-7,pinned:false,vt:['en','dl'],clauses:[C('And','status','In',['working','active'])],groups:[],x:{qt:'flat'}}];
const clone=o=>JSON.parse(JSON.stringify(o));
const normD=d=>{const o=Object.assign({},JSON.parse(JSON.stringify(DX)),d||{});XKEYS.forEach(k=>{if(o[k]===undefined)o[k]=JSON.parse(JSON.stringify(DX[k]));});o.vt=tarr(o.vt);o.lvt=tarr(o.lvt);return o;};
function tarr(v){return Array.isArray(v)?v:(v?[v]:[]);}
const pickX=d=>{const o={};XKEYS.forEach(k=>o[k]=d[k]===undefined?null:JSON.parse(JSON.stringify(d[k])));return o;};
function macroDate(v){const m=String(v).trim().match(/^@today\s*([+-])?\s*(\d+)?$/i);if(!m)return v;const d=(m[1]==='-'?-1:1)*(m[2]?Number(m[2]):0);return iso(d);}
function textVals(vt,k){const src=[].concat(...tarr(vt).map(t=>ALL[t]));const seen={};const out=[];src.forEach(r=>{const v=r[k];if(v===''||v==null||typeof v==='object')return;const t=String(v);if(!seen[t]){seen[t]=1;out.push([t,t]);}});return out.sort((a,b)=>a[1].localeCompare(b[1]));}
function clauseOk(c){if(!c.field)return false;if(NOVAL.indexOf(c.op)>-1)return true;return Array.isArray(c.value)?c.value.length>0:String(c.value==null?'':c.value).trim()!=='';}
function matchClause(r,c){const t=ftype(c.field);let v=r[c.field];let cv=c.value;
  if(c.op==='Is empty')return v===''||v==null||(Array.isArray(v)&&!v.length);if(c.op==='Is not empty')return !(v===''||v==null||(Array.isArray(v)&&!v.length));
  const norm=x=>x==='@Me'?ME:x;
  if(t==='person'){const vals=(Array.isArray(cv)?cv:[cv]).map(norm);if(c.op==='='||c.op==='In')return vals.indexOf(v)>-1;return vals.indexOf(v)<0;}
  if(t==='enum'){const vals=Array.isArray(cv)?cv:[cv];if(c.op==='='||c.op==='In')return vals.indexOf(v)>-1;return vals.indexOf(v)<0;}
  if(t==='bool'){return (cv==='yes')===!!v;}
  if(t==='tags'){const has=(Array.isArray(cv)?cv:[cv]).some(x=>(v||[]).indexOf(x)>-1);return c.op==='Contains'?has:!has;}
  if(t==='num'){const a=Number(v),b=Number(cv);return ({'=':a===b,'<>':a!==b,'>':a>b,'<':a<b,'>=':a>=b,'<=':a<=b})[c.op];}
  if(t==='date'){const a=String(v),b=macroDate(cv);return ({'=':a===b,'<>':a!==b,'>':a>b,'<':a<b,'>=':a>=b,'<=':a<=b})[c.op];}
  if(Array.isArray(cv)){const vs=cv.map(x=>String(x).toLowerCase());const hit=vs.indexOf(String(v==null?'':v).toLowerCase())>-1;return c.op==='<>'?!hit:hit;}
  const a=String(v||'').toLowerCase(),b=String(cv).toLowerCase();return ({'=':a===b,'<>':a!==b,'Contains':a.indexOf(b)>-1,'Does not contain':a.indexOf(b)<0})[c.op];}
function evalRange(r,cl,groups,s,e){const terms=[];let i=s;
  while(i<=e){const g=groups.filter(x=>x.s===i&&x.e<=e&&!(x.s===s&&x.e===e)).sort((a,b)=>(b.e-b.s)-(a.e-a.s))[0];
    let val,end;if(g){val=evalRange(r,cl,groups,g.s,g.e);end=g.e;}else{val=clauseOk(cl[i])?matchClause(r,cl[i]):null;end=i;}
    terms.push({op:i===s?'And':cl[i].andOr,val:val});i=end+1;}
  let res=null,chain=null;terms.forEach(t=>{if(t.val===null)return;if(chain===null){chain=t.val;return;}if(t.op==='And')chain=chain&&t.val;else{res=res===null?chain:(res||chain);chain=t.val;}});
  if(chain===null)return res===null?true:res;return res===null?chain:(res||chain);}
const RELD=d=>d===0?'Today':(d===-1?'Yesterday':(-d)+' days ago');
const DEF={listTab:CFG.listTab||'all',bbMenu:!!CFG.bbMenu,bq:CFG.bq||null,asg:CFG.asg||null,asgVar:CFG.asgVar||'A',bAct:CFG.bAct||null,bf:CFG.bf||{},editVar:CFG.editVar||'A',target:CFG.target||null,mName:CFG.mName||'',screen:CFG.screen||'list',queries:CFG.queries==='none'?[]:clone(SAMPLE).map(q=>CFG.noFav?Object.assign(q,{pinned:false}):q).map(q=>CFG.noShared?Object.assign(q,{owner:'NM'}):q),qid:CFG.qid===undefined?null:CFG.qid,tab:CFG.tab||'results',draft:null,modal:CFG.modal||null,mErr:'',
  menu:CFG.menu||null,listTab:CFG.listTab||'all',shareQ:CFG.shareQ||'',shareLast:CFG.shareLast||null,shareSel:CFG.shareSel||[],sharePerm:CFG.sharePerm||{},shareGa:CFG.shareGa||'restricted',qMenu:!!CFG.qMenu,dd:CFG.dd||null,ddQ:'',csel:CFG.csel||{},toast:'',listQ:'',lsort:{key:'name',dir:'asc'},
  rq:'',sort:null,w:{},cols:{},colsOpen:false,colsQ:'',limit:40,loadingMore:false,leaveAfter:false,edRun:null,edH:null,splOn:false,rzk:null,dragOver:null};
class Component extends DCLogic {
  componentWillUnmount(){clearTimeout(this._lm);clearTimeout(this._tipT);}
  S(){const s=Object.assign({},DEF,this.state||{});if(!s.draft){const q=s.queries.find(x=>x.id===s.qid);s.draft=q?Object.assign(normD(q.x),{vt:q.vt,clauses:clone(q.clauses),groups:clone(q.groups)}):(CFG.draft?clone(CFG.draft):{vt:null,clauses:[],groups:[]});}s.draft=normD(s.draft);if(CFG.ran&&!(this.state&&('edRun' in this.state)))s.edRun=clone(s.draft);return s;}
  renderVals(){
    if(!this._kd&&typeof document!=='undefined'){this._kd=true;const me=this;document.addEventListener('keydown',e=>{const st=me.S?me.S():{};const tg=e.target;const typing=tg&&(/INPUT|TEXTAREA|SELECT/.test(tg.tagName)||tg.isContentEditable);
      if(st.screen!=='query')return;
      if((e.ctrlKey||e.metaKey)&&(e.key==='a'||e.key==='A')&&!typing&&st.tab==='results'){e.preventDefault();const ids=[...document.querySelectorAll('.resPane .trP')].length?me._rowIds||[]:[];const n={};ids.forEach(id=>n[id]=true);me.setState({rsel:n});}
      if(e.shiftKey&&(e.key==='ArrowDown'||e.key==='ArrowUp')&&!typing){const ids=me._rowIds||[];if(!ids.length)return;e.preventDefault();
        const sel=st.rsel||{};const keys=Object.keys(sel);let anc=st.rAnchor!=null?st.rAnchor:(keys.length?keys[keys.length-1]:null);
        let ai=anc!=null?ids.indexOf(anc):-1;let ci=st.rCursor!=null?ids.indexOf(st.rCursor):ai;
        if(ai<0){ai=e.key==='ArrowDown'?0:ids.length-1;ci=ai;}else{ci=Math.max(0,Math.min(ids.length-1,(ci<0?ai:ci)+(e.key==='ArrowDown'?1:-1)));}
        const n={};for(let i=Math.min(ai,ci);i<=Math.max(ai,ci);i++)n[ids[i]]=true;me.setState({rsel:n,rAnchor:ids[ai],rCursor:ids[ci]});
        const el=document.querySelectorAll('.resPane .trP')[ci];if(el&&el.scrollIntoView)el.scrollIntoView({block:'nearest'});return;}
      if(e.key==='Escape'&&st.bq)return;if(e.key==='Escape'&&st.asg){me.setState({asg:null,bbMenu:false});return;}if(e.key==='Escape'&&st.rsel&&Object.keys(st.rsel).length)me.setState({rsel:{},rAnchor:null,rCursor:null});});}
    DK=((this.props.theme??CFG.theme)==='dark');
    const self=this,s=this.S(),cur=()=>self.S();const set=o=>{const b=cur();self.setState(Object.assign({draft:b.draft,queries:b.queries},o));};
    const toast=t=>{set({toast:t});clearTimeout(self._tt);self._tt=setTimeout(()=>self.setState({toast:''}),2600);};
    const Q=s.queries.find(x=>x.id===s.qid)||null;const isNew=!Q;
    const d=s.draft;const vt=tarr(d.vt).length?tarr(d.vt):FT4.slice();const VT=vt||[];const SIG=sigOf(VT);
    const openQuery=(id,tab)=>{const q=cur().queries.find(x=>x.id===id);/*BBHIDE*/if(id!==cur().qid)self.setState({rsel:{},rAnchor:null,rCursor:null,asg:null,bbMenu:false,bAct:null});self.setState({screen:'query',qid:id,tab:tab||'results',draft:Object.assign(normD(q.x),{vt:q.vt,clauses:clone(q.clauses),groups:clone(q.groups)}),menu:null,qMenu:false,dd:null,csel:{},rq:'',sort:null,limit:40,modal:null,edRun:null});};
    const newQuery=()=>self.setState({rsel:{},rAnchor:null,rCursor:null,asg:null,bbMenu:false,bAct:null,screen:'query',qid:null,tab:'editor',draft:{vt:null,clauses:[],groups:[]},menu:null,qMenu:false,dd:null,csel:{},rq:'',sort:null,limit:40,edRun:null});
    const toList=()=>self.setState({rsel:{},rAnchor:null,rCursor:null,asg:null,bbMenu:false,bAct:null,screen:'list',menu:null,qMenu:false,dd:null,modal:null});
    // ---------- list ----------
    const lq=(s.listQ||'').trim().toLowerCase();
    const lt=s.listTab||'all';const inTab=q=>lt==='fav'?q.pinned:(lt==='shared'?q.owner!==ME:true);
    let ql=s.queries.filter(inTab).filter(q=>!lq||q.name.toLowerCase().indexOf(lq)>-1||PEOPLE[q.owner][0].toLowerCase().indexOf(lq)>-1);
    if(s.lsort){const k=s.lsort.key,dir=s.lsort.dir==='asc'?1:-1;const val=q=>k==='name'?q.name.toLowerCase():k==='owner'?PEOPLE[q.owner][0]:q.updated;ql=ql.slice().sort((a,b)=>(val(a)>val(b)?1:val(a)<val(b)?-1:0)*dir);}
    const lhdr=k=>{const st=s.lsort&&s.lsort.key===k?s.lsort.dir:'';return {sortCls:st?'on '+st:'',aria:st==='asc'?'ascending':st==='desc'?'descending':'none',sort:()=>{const c=cur().lsort;set({lsort:!c||c.key!==k?{key:k,dir:'asc'}:(c.dir==='asc'?{key:k,dir:'desc'}:{key:k,dir:'asc'})});}};};
    const EV=CFG.ev||0;const startDraft=dr=>self.setState({screen:'query',qid:null,tab:'editor',draft:dr,menu:null,qMenu:false,dd:null,csel:{},rq:'',sort:null,limit:40,edRun:null});
    const startType=k=>()=>{const dr=normD({vt:null,clauses:[],groups:[],qt:k});if(k==='tree'){dr.vt=['en'];dr.lvt=['ws','wi','dl'];dr.lclauses=[C('And','','=','')];}if(k==='links'){dr.lvt=['wi'];dr.lclauses=[C('And','','=','')];}startDraft(dr);};
    const EVT=[['Q1','Work items assigned to you that aren’t done yet'],['Q4','Everything waiting on your review this week'],['Q2','Workstreams currently on hold or snoozed'],['Q9','Engagements with their workstreams, work items and deliverables']].map(([id,desc])=>{const q=SAMPLE.find(x=>x.id===id);const qq=(q.x&&q.x.qt)||'flat';return {name:q.name,desc:desc,meta:QT[qq][0]+' · '+q.clauses.length+(q.clauses.length===1?' clause':' clauses'),flat:qq==='flat',links:qq==='links',tree:qq==='tree',
      open:()=>startDraft(Object.assign(normD(clone(q.x||{})),{vt:clone(q.vt),clauses:clone(q.clauses),groups:clone(q.groups||[])}))};});
    const NAVC=(s.navC!==undefined)?s.navC:!!CFG.navC;const MODE=(s.mode!==undefined)?s.mode:(CFG.mode||(CFG.admin?'admin':'app'));const ADMN=MODE==='admin';const MEM=MODE==='pref'||MODE==='info';const ACC=!!(s.acct!==undefined?s.acct:CFG.acct);const SHV=CFG.shareV||'card';const ACV=CFG.acctV||'gear';
    const NT={};['Focus','Activity','MySquads','Tasks','Marketplace','Overpass','Clients','Engagements','Queries','Dashboard','TeamWorkload','DeliverableReport','Starttour'].forEach(k=>NT[k]='');
    if(NAVC){Object.assign(NT,{Focus:'Focus',Activity:'Activity',MySquads:'My Squads',Tasks:'Tasks',Marketplace:'Marketplace',Overpass:'Overpass',Clients:'Clients',Engagements:'Engagements',Queries:'Queries',Dashboard:'Dashboard',TeamWorkload:'Team Workload',DeliverableReport:'Deliverable Report',Starttour:'Start tour',Share:'Share Idea',Me:'Mehraniya, Neeraj',Back:'Back to Wipflo',MPref:'My Preferences',MInfo:'Personal Info',AAnnouncement:'Announcement',ABulkImport:'Bulk Import',AClients:'Clients',ADeliverables:'Deliverables',ADepartments:'Departments',AMakeovers:'Makeovers',ARoleManagement:'Role Management',ASkills:'Skills',ASquads:'Squads',ATags:'Tags',ATemplates:'Templates',AUserManagement:'User Management',AWorkspaces:'Workspaces',Gear:'Settings',Toggle:'Expand menu'});}
    const qrows=ql.map((q,qi)=>{const p=pp(q.owner);const qq=(q.x&&q.x.qt)||'flat';return {qIsFlat:qq==='flat',qIsLinks:qq==='links',qIsTree:qq==='tree',qtTitle:QT[qq][0],id:q.id,name:q.name,owner:p.name,ownerIni:p.ini,ownerStyle:p.style,updated:RELD(q.updated),updatedFull:fdate(iso(q.updated)),vtLabel:q.vt==='ws'?'Workstreams':'Work items',
      pinCls:q.pinned?'on':'',pinStr:String(q.pinned),pinLabel:(q.pinned?'Remove from favorites: ':'Add to favorites: ')+q.name,
      pin:()=>{const qs=clone(cur().queries);const x=qs.find(y=>y.id===q.id);x.pinned=!x.pinned;set({queries:qs});},
      run:()=>openQuery(q.id,'results'),edit:()=>openQuery(q.id,'editor'),
      menuOpen:s.menu===q.id,menuUp:(qi>=ql.length-3&&ql.length>4)?'up':'',menuStr:String(s.menu===q.id),toggleMenu:()=>set({menu:cur().menu===q.id?null:q.id}),
      rename:()=>set({menu:null,modal:'rename',target:q.id,mName:q.name,mErr:''}),del:()=>set({menu:null,modal:'delete',target:q.id})};});
    // ---------- editor ----------
    const upd=fn=>{const dd=clone(cur().draft);fn(dd);set({draft:dd});};
    const mkGrid=(CK,GK,gvt)=>{const cl=d[CK]||[];const groups=d[GK]||[];
    const levels=[];groups.slice().sort((a,b)=>(b.e-b.s)-(a.e-a.s)).forEach(g=>{let L=0;while(levels[L]&&levels[L].some(h=>!(g.e<h.s||g.s>h.e)))L++;(levels[L]=levels[L]||[]).push(g);});
    const nL=levels.length;const TK=CK==='clauses'?'vt':'lvt';const typeShown=tarr(d[TK]).length>0;
    const fieldsOf=gvt?fieldsFor(gvt):[];const ddq=(s.ddQ||'').trim().toLowerCase();
    const sel=Object.keys(s.csel).filter(k=>s.csel[k]).map(id=>cl.findIndex(c=>c.id===id)).filter(i=>i>-1).sort((a,b)=>a-b);
    const contiguous=sel.length>1&&sel[sel.length-1]-sel[0]===sel.length-1;
    const ns={s:sel[0],e:sel[sel.length-1]};
    const crosses=contiguous&&groups.some(g=>!(ns.e<g.s||ns.s>g.e)&&!((ns.s<=g.s&&ns.e>=g.e)||(g.s<=ns.s&&g.e>=ns.e)));
    const exists=contiguous&&groups.some(g=>g.s===ns.s&&g.e===ns.e);
    const canGroup=contiguous&&!crosses&&!exists&&levels.length<3;
    const canUngroup=exists;
    const groupHint=sel.length<2?'Select two or more neighbouring clauses to group them':(!contiguous?'Grouped clauses must be next to each other':(crosses?'A group can’t partly overlap another group':(exists?'These clauses are already grouped':(levels.length>=3?'Up to 3 levels of grouping':'Group the selected clauses'))));
    const gridEd='grid-template-columns:28px 28px 32px '+(nL*30)+'px 112px minmax(220px,1.3fr) 170px minmax(220px,2fr)';
    const clauses=cl.map((c,i)=>{const t=c.field?ftype(c.field):null;const ops=t?OPS[t]:['='];const needV=c.field&&NOVAL.indexOf(c.op)<0;const multi=(t==='enum'||t==='person'||t==='tags'||(t==='text'&&(c.op==='='||c.op==='<>')));
      const key=k=>c.id+':'+k;const isOpen=k=>s.dd===key(k);
      const tog=k=>()=>set({dd:cur().dd===key(k)?null:key(k),ddQ:''});
      const ev=t==='enum'||t==='person'||t==='bool'||t==='tags'?enumVals(gvt,c.field):(t==='text'&&(c.op==='='||c.op==='<>')?textVals(gvt,c.field):[]);
      const vlabel=Array.isArray(c.value)?(c.value.length?c.value.map(v=>{const f=ev.find(x=>x[0]===v);return f?f[1]:v;}).join(', '):''):((ev.find(x=>x[0]===c.value)||[0,c.value])[1]||'');
      const invalid=c.field&&needV&&!clauseOk(c);
      const markers=[];for(let L=0;L<nL;L++){const g=(levels[L]||[]).find(g=>i>=g.s&&i<=g.e);markers.push({cls:g?('gm in l'+L+(i===g.s?' st':(i===g.e?' en':' md'))):'gm',show:!!g&&i===g.s,ungroup:g?()=>upd(dd=>{dd[GK]=dd[GK].filter(x=>!(x.s===g.s&&x.e===g.e));}):()=>{}});}
      return {gs:gridEd,id:c.id,idx:i,first:i===0&&typeShown,firstBlank:i===0&&!typeShown,notFirst:i>0,andOr:c.andOr,checked:!!s.csel[c.id],toggleSel:()=>{const n=Object.assign({},cur().csel);n[c.id]=!n[c.id];set({csel:n});},
        markers:markers,
        fieldLabel:c.field?flabel(gvt,c.field):'',fieldPh:c.field?'':'Select a field',fieldCls:c.field?'':'ph',
        opLabel:c.op,valueLabel:vlabel,valuePh:(!c.field||vlabel)?'':(multi?'Select one or more':'Select a value'),valCls:vlabel?'':'ph',
        hasField:!!c.field,noField:!c.field,needV:needV,noV:!needV,vEnum:needV&&ev.length>0,vText:needV&&!ev.length&&(t==='text'),vNum:needV&&t==='num',vDate:needV&&t==='date',
        inputVal:Array.isArray(c.value)?'':(c.value||''),onInput:e=>{const v=e.target.value;upd(dd=>{dd[CK][i].value=v;});},
        datePh:'YYYY-MM-DD or @Today, @Today - 7',invalid:invalid,rowCls:invalid?'bad':'',
        aoOpen:isOpen('ao'),aoToggle:tog('ao'),aoStr:String(isOpen('ao')),aoOpts:['And','Or'].map(x=>({label:x,cls:x===c.andOr?'mi on':'mi',pick:()=>{upd(dd=>{dd[CK][i].andOr=x;});set({dd:null});}})),
        fOpen:isOpen('f'),fToggle:tog('f'),fStr:String(isOpen('f')),
        fOpts:isOpen('f')?(typeShown||(ddq&&'item type'.indexOf(ddq)<0)?[]:[{label:'Item type',type:'List',cls:'mi',pick:()=>{upd(dd=>{dd[CK].splice(i,1);dd[GK].forEach(g=>{if(i<g.s){g.s--;g.e--;}else if(i<=g.e)g.e--;});dd[GK]=dd[GK].filter(g=>g.e>g.s);dd[TK]=FT4.slice();});self.setState({dd:null});}}]).concat(fieldsOf.filter(k=>!ddq||flabel(gvt,k).toLowerCase().indexOf(ddq)>-1).map(k=>({label:flabel(gvt,k),type:({text:'Text',enum:'List',person:'Person',date:'Date',num:'Number',bool:'Yes/No',tags:'Tags'})[ftype(k)],cls:k===c.field?'mi on':'mi',
          pick:()=>{upd(dd=>{const x=dd[CK][i];x.field=k;x.op=OPS[ftype(k)][0];x.value='';});self.setState({dd:null});}}))):[],
        fEmpty:isOpen('f')&&(typeShown||(ddq&&'item type'.indexOf(ddq)<0))&&!fieldsOf.some(k=>!ddq||flabel(gvt,k).toLowerCase().indexOf(ddq)>-1),
        oOpen:isOpen('o'),oToggle:tog('o'),oStr:String(isOpen('o')),oDis:!c.field,
        oOpts:ops.map(o=>({label:o,cls:o===c.op?'mi on':'mi',pick:()=>{upd(dd=>{const x=dd[CK][i];const kind=op=>NOVAL.indexOf(op)>-1?'none':((t==='enum'||t==='person'||t==='tags'||(t==='text'&&(op==='='||op==='<>')))?'list':'scalar');if(kind(x.op)!==kind(o))x.value=kind(o)==='list'?[]:'';x.op=o;});self.setState({dd:null});}})),
        vOpen:isOpen('v'),vToggle:tog('v'),vStr:String(isOpen('v')),multi:multi,single:!multi,
        vOpts:isOpen('v')?ev.filter(x=>!ddq||x[1].toLowerCase().indexOf(ddq)>-1).slice(0,150).map(x=>{const on=Array.isArray(c.value)?c.value.indexOf(x[0])>-1:c.value===x[0];return {label:x[1],on:on,cls:on?'mi on':'mi',
          pick:()=>{upd(dd=>{const y=dd[CK][i];if(multi){const a=Array.isArray(y.value)?y.value.slice():(y.value?[y.value]:[]);const j=a.indexOf(x[0]);if(j>-1)a.splice(j,1);else a.push(x[0]);y.value=a;if(ops.indexOf('In')>-1&&a.length>1&&y.op==='=')y.op='In';if(ops.indexOf('Not in')>-1&&a.length>1&&y.op==='<>')y.op='Not in';}else y.value=x[0];});if(!multi)self.setState({dd:null});}};}):[],
        vSearch:multi||ev.length>7,vChips:(Array.isArray(c.value)?c.value:(c.value?[c.value]:[])).slice(0,2).map(v=>{const f=ev.find(x=>x[0]===v);return {t:f?f[1]:v};}),hasVMore:multi&&Array.isArray(c.value)&&c.value.length>2,vMore:'+'+((Array.isArray(c.value)?c.value.length:0)-2),vSingle:multi?'':vlabel,
        add:()=>upd(dd=>{dd[CK].splice(i+1,0,C('And','','=',''));dd[GK].forEach(g=>{if(g.s>i){g.s++;g.e++;}else if(g.e>i)g.e++;});}),
        remove:()=>{upd(dd=>{dd[CK].splice(i,1);dd[GK].forEach(g=>{if(i<g.s){g.s--;g.e--;}else if(i<=g.e)g.e--;});dd[GK]=dd[GK].filter(g=>g.e>g.s);});const n=Object.assign({},cur().csel);delete n[c.id];set({csel:n});},
        removeLabel:'Remove clause '+(i+2),addLabel:'Insert clause after clause '+(i+2)};});
    const validN=cl.filter(clauseOk).length;const badN=cl.filter(c=>c.field&&NOVAL.indexOf(c.op)<0&&!clauseOk(c)).length;
    return {cl:cl,clauses:clauses,gridEd:gridEd,validN:validN,badN:badN,
      addClause:()=>upd(dd=>{dd[CK].push(C('And','','=',''));}),addFirst:()=>upd(dd=>{dd[CK].unshift(C('And','','=',''));dd[GK].forEach(g=>{g.s++;g.e++;});}),
      hasCsel:sel.length>0,grpDis:!canGroup,groupHint:groupHint,
      groupSel:()=>{if(!canGroup)return;upd(dd=>{dd[GK].push({s:ns.s,e:ns.e});});set({csel:{}});},
      removeSel:()=>{const ids=Object.keys(cur().csel).filter(k=>cur().csel[k]);upd(dd=>{ids.forEach(id=>{const i=dd[CK].findIndex(c=>c.id===id);if(i<0)return;dd[CK].splice(i,1);dd[GK].forEach(g=>{if(i<g.s){g.s--;g.e--;}else if(i<=g.e)g.e--;});dd[GK]=dd[GK].filter(g=>g.e>g.s);});});set({csel:{}});},
      clearCsel:()=>set({csel:{}}),allCsel:cl.length>0&&cl.every(c=>s.csel[c.id]),
      cselRef:el=>{if(el)el.indeterminate=sel.length>0&&sel.length<cl.length;},toggleAllCsel:()=>{const all=cl.length>0&&cl.every(c=>cur().csel[c.id]);const n=Object.assign({},cur().csel);cl.forEach(c=>n[c.id]=!all);set({csel:n});},
      noClauses:(!!gvt&&cl.length===0)&&!typeShown,validLabel:validN+(validN===1?' clause':' clauses')+(badN?' · '+badN+' need a value':''),hasVt:!!gvt,noVt:!gvt,typeShown:typeShown,removeType:()=>{const o={};o[TK]=[];setD(o);set({edRun:null});}};};
    const isH=d.qt!=='flat';
    const LVT=tarr(d.lvt).length?tarr(d.lvt):FT4.slice();const top=mkGrid('clauses','groups',vt);const lg=isH?mkGrid('lclauses','lgroups',LVT):null;
    const cl=top.cl;const validN=top.validN;const badN=top.badN+(lg?lg.badN:0);
    const savedSnap=Q?JSON.stringify([tarr(Q.vt),Q.clauses,Q.groups,pickX(normD(Q.x))]):null;const dirty=Q?JSON.stringify([tarr(d.vt),d.clauses,d.groups,pickX(d)])!==savedSnap:(!!vt);
    // ---------- results ----------
    const src=[].concat(...VT.map(t=>ALL[t]));
    const edRun=(s.edRun&&sigOf(tarr(s.edRun.vt).length?tarr(s.edRun.vt):FT4)===SIG)?s.edRun:null;const split=s.tab==='editor'&&!!edRun;
    const rd=split?edRun:d;const rcl=rd.clauses;const rgr=rd.groups||[];const rValid=rcl.filter(clauseOk).length;
    let res=(vt&&rValid>0)?src.filter(r=>evalRange(r,rcl,rgr,0,rcl.length-1)):[];
    const rq=(s.rq||'').trim().toLowerCase();if(rq)res=res.filter(r=>(r.title+' '+(r.client||'')+' '+r.rid).toLowerCase().indexOf(rq)>-1);
    const COLMAP2=Object.assign({},COLMAP);COLMAP2.status=['status',flabel(VT,'status'),'status',VT.length===1&&VT[0]==='wi'?170:190];if(VT.indexOf('ws')<0&&VT.indexOf('wi')<0)COLMAP2.dueDate=['dueDate','Due Date','date',130];
    if(s.sort&&vt){const c=COLMAP2[s.sort.key];const t=c[2];const dir=s.sort.dir==='asc'?1:-1;const order=[].concat(...VT.map(t=>STATUS_OF[t]));
      const val=r=>{const v=r[c[0]];if(t==='itype')return TORD.indexOf(r.t);if(t==='person')return v?PEOPLE[v][0]:'';if(t==='status')return order.indexOf(v);if(t==='priority')return ({High:0,Medium:1,Low:2})[v];if(t==='level')return ({Low:0,Medium:1,High:2})[v];if(t==='bool')return v?1:0;if(t==='tags')return v.length;return v;};
      res=res.slice().sort((a,b)=>{const x=val(a),y=val(b);if(x===y)return 0;if(x===''||x==null)return 1;if(y===''||y==null)return -1;return (x>y?1:-1)*dir;});}
    let H=null;const R0=normD(rd);const rqt=R0.qt;
    if(rqt!=='flat'&&vt&&rValid>0){const R=R0;const lcl=R.lclauses||[],lgr=R.lgroups||[];const LV=tarr(R.lvt).length?tarr(R.lvt):FT4.slice();const lHas=lcl.filter(clauseOk).length>0;
      const lOk=x=>lHas?evalRange(x,lcl,lgr,0,lcl.length-1):true;const out=[];const cnt={};let nTop=0,nL=0;const coll=s.coll||{};
      if(rqt==='links'){const types=LINKS.filter(L=>R.linkAny||R.linkSel.indexOf(L.k)>-1);
        res.forEach(t=>{const kids=[];types.forEach(L=>(L.get(t)||[]).forEach(x=>{if(x&&LV.indexOf(x.t)>-1&&lOk(x))kids.push({x:x,lt:L.label});}));
          if(R.linkMode==='with'&&!kids.length)return;if(R.linkMode==='without'&&kids.length)return;nTop++;
          const showK=R.linkMode!=='without';const open=!coll[t.rid];out.push({lvl:0,x:t,lt:'',kids:showK?kids.length:0,open:open});if(showK){nL+=kids.length;if(open)kids.forEach(k=>out.push({lvl:1,x:k.x,lt:k.lt,kids:0}));}});}
      else{const desc=r=>{const o=[];kidsOf(r).forEach(c=>{if(LV.indexOf(c.t)>-1){if(lOk(c))o.push({x:c,sub:desc(c)});}else o.push(...desc(c));});return o;};
        const countOnly=nodes=>nodes.forEach(n=>{cnt[n.x.t]=(cnt[n.x.t]||0)+1;nL++;countOnly(n.sub);});
        const emit=(nodes,lvl)=>nodes.forEach(n=>{cnt[n.x.t]=(cnt[n.x.t]||0)+1;nL++;const open=!coll[n.x.rid];out.push({lvl:lvl,x:n.x,lt:'',kids:n.sub.length,open:open});if(open)emit(n.sub,lvl+1);else countOnly(n.sub);});
        res.forEach(t=>{const sub=desc(t);if(R.treeMatch==='linked'&&!sub.length)return;nTop++;cnt[t.t]=(cnt[t.t]||0)+1;const open=!coll[t.rid];out.push({lvl:0,x:t,lt:'',kids:sub.length,open:open});if(open)emit(sub,1);else countOnly(sub);});}
      H={rows:out,nTop:nTop,nL:nL,qt:rqt,cnt:cnt,lv:LV};}
    const total=H?H.nTop+H.nL:res.length;const loaded=res.slice(0,s.limit);
    const CT=H?TORD.filter(t=>VT.indexOf(t)>-1||H.lv.indexOf(t)>-1):VT;const CK=(H?'h|':'')+sigOf(CT);const defC=()=>H?['title','itype','status','client','engMgr','em','assignee','dueDate','curDue']:defCols(VT);
    COLMAP2.status=['status',flabel(CT,'status'),'status',CT.length===1&&CT[0]==='wi'?170:190];if(CT.length>1||CT[0]==='en')COLMAP2.dueDate=['dueDate','Due Date','date',130];COLMAP2.title=['title','Title',H?'text':'text',H?380:320];
    const vcols=vt?(s.cols[CK]||defC()):[];const primary='title';const colsCopy=()=>{const c2=clone(cur().cols);if(!c2[CK])c2[CK]=vcols.slice();return c2;};const shownKeys=vcols;
    const WN=k=>s.w[k]||COLMAP2[k][3];const W=k=>WN(k)+'px';
    const grid='40px '+shownKeys.map(W).join(' ')+' minmax(0,1fr)';const tableW=40+shownKeys.reduce((t,k)=>t+WN(k),0);
    const cell=(r,k)=>{const c=COLMAP2[k];const t=c[2];const v=(k==='status'&&r._ns)?r._ns:r[k];const o={pgCls:'hid',svCls:'',pi:'',pn:'',ps:'',st:'',pill:'',dot:'',bar:'',pct:'',pr:'',prStyle:'',b2:'',b3:'',key:k,cls:'',tCls:'hid',pCls:'hid',sCls:'hid',chCls:'hid',yCls:'hid',nCls:'hid',prCls:'hid',tyCls:'hid',ty:'',tyK:'',isTitle:false,isTitleOff:true,lkCls:'hid',lk:'',text:'',tStyle:'',title:'',chips:[]};
      if(t==='itype'){o.tCls='';o.text=TN[r.t];o.title=TN[r.t];return o;}
      const txt=(x,st)=>{o.tCls='';o.text=x;o.title=x;o.tStyle=st||'';};
      if(v===''||v==null||(Array.isArray(v)&&!v.length)){o.nCls='';o.title='No value';return o;}
      if(t==='person'){const p=pp(v);o.pCls='';o.pi=p.ini;o.pn=p.name;o.ps=p.style;o.title=p.name;}
      else if(t==='status'){const cc=sc(v);o.sCls='';o.st=LBL[v];o.pill='background:'+cc[0]+';color:'+cc[1];o.dot='background:'+cc[2];o.bar='width:'+r.pct+'%;background:'+cc[2];o.pct=r.pct+'%';const prog=(r.t==='ws'&&k==='status');o.pgCls=prog?'':'hid';o.svCls=prog?'':'only';}
      else if(t==='date'){const dd=diffOf(v);const late=(k==='dueDate'||k==='wsDue')&&dd<0&&['complete','done'].indexOf(r.status)<0;txt(fdate(v),late?'color:'+(DK?'#FF9A90':'#B42318')+';font-weight:600':'');}
      else if(t==='month')txt(fmonth(v));
      else if(t==='amount'){txt(money(v));o.cls='r num';}
      else if(t==='percent'){txt(v+'%',v>100?'color:'+(DK?'#FF9A90':'#B42318')+';font-weight:600':'');o.cls='r num';}
      else if(t==='days'){txt(String(v));o.cls='r num';}
      else if(t==='bool'){if(v){o.yCls='';o.title='Yes';}else{o.nCls='';o.title='No';}o.cls='ctr';}
      else if(t==='tags'){o.chCls='';o.chips=v.map(x=>({t:x}));o.title=v.join(', ');}
      else if(t==='priority'){o.prCls='';o.pr=v;o.prStyle=({High:'color:'+(DK?'#FF9A90':'#B42318'),Medium:'color:'+(DK?'#FDBA6B':'#B54708'),Low:'color:var(--tx3)'})[v];o.title=v+' priority';o.b2=v==='Low'?'opacity:.28':'';o.b3=v==='High'?'':'opacity:.28';}
      else if(t==='letter'){txt(v,'color:'+(v==='Signed'?(DK?'#7EE2A8':'#067647'):v==='Sent'?(DK?'#FDBA6B':'#B54708'):'var(--tx3)')+';font-weight:600');}
      else txt(String(v));
      if(LINKK.indexOf(k)>-1&&o.tCls===''){o.lkCls='';o.lk=o.text;o.tCls='hid';}
      return o;};
    const tcell=(x,m)=>Object.assign(cell(x,'title'),{tCls:'hid',isTitle:true,isTitleOff:false,titleText:x.title,title:x.title,indent:m?'padding-left:'+(m.lvl*20)+'px':'',isTree:!!m,
      hasKids:!!m&&m.kids>0,noKidsTree:!!m&&!(m.kids>0),chevCls:m&&m.open?'open':'',openStr:String(!!(m&&m.open)),togLabel:(m&&m.open?'Collapse ':'Expand ')+x.title,
      toggle:()=>{const c=Object.assign({},cur().coll||{});c[x.rid]=!c[x.rid];set({coll:c});},tipType:TN[x.t],tEN:x.t==='en',tWS:x.t==='ws',tWI:x.t==='wi',tDL:x.t==='dl'});
    const qh=str=>{let h=0;for(const ch of String(str))h=(h*31+ch.charCodeAt(0))>>>0;return h;};
    const qInfo=x0=>{const x=x0._ns?Object.assign({},x0,{status:x0._ns}):x0;const h=qh(x.rid);if(x._err)return {k:'err',tip:x._err};
      if(x.t==='ws'&&x.status==='hold')return {k:'hold',tip:'On hold until '+fdate(iso(5+h%40))};
      if(x.t==='wi'&&x.status==='snooze')return {k:'snooze',tip:'WI Snoozed. Reminder date - '+fdate(iso(2+h%20))};
      if((x.t==='ws'||x.t==='wi')&&h%13===0&&['done','complete'].indexOf(x.status)<0)return {k:'warn',tip:'Caution! Earlier work item(s) are still open.'};
      if(x.t==='ws'&&x.status==='setup')return {k:'rocket',tip:'Quick Publish'};
      return null;};
    const rowIds=(H?H.rows.filter(r=>!r.x._del).map(r=>r.x.rid):loaded.filter(r=>!r._del).map(r=>r.rid));const RSEL=s.rsel||(CFG.rselPick?Object.fromEntries(CFG.rselPick.map(i=>[rowIds[i],true]).filter(x=>x[0])):{});
    const selClick=(id,idx)=>e=>{const t=e&&e.target;if(t&&t.closest&&t.closest('a,button,input,.chevB,.rz'))return;const b=cur();const ids=rowIds;let n=Object.assign({},b.rsel||RSEL);
      const anc=b.rAnchor!=null?b.rAnchor:Object.keys(b.rsel||RSEL).slice(-1)[0];if(e.shiftKey&&anc!=null){const a=ids.indexOf(anc);const lo=Math.min(a<0?idx:a,idx),hi=Math.max(a<0?idx:a,idx);if(!(e.metaKey||e.ctrlKey))n={};for(let i=lo;i<=hi;i++)n[ids[i]]=true;try{window.getSelection().removeAllRanges();}catch(_){}}
      else if(e.metaKey||e.ctrlKey){if(n[id])delete n[id];else n[id]=true;self.setState({rAnchor:id,rCursor:id});}
      else{const only=Object.keys(n).length===1&&n[id];n=only?{}:{[id]:true};self.setState({rAnchor:id,rCursor:id});}
      self.setState({rsel:n});};
    const mkRow=(x,m,idx)=>{const q=qInfo(x);const on=!!RSEL[x.rid];return {id:x.rid,level:String(m?m.lvl+1:1),cells:shownKeys.map(k=>k==='title'?tcell(x,m):cell(x,k)),
      selCls:(on?'rsel ':'')+(x._st==='ok'?'rDone':x._st==='err'?'rDone rErr':'')+(x._pdel&&x._st==='ok'?' rDel':''),selStr:String(on),click:selClick(x.rid,idx),hasQi:!!q,qiCls:q?'q-'+q.k:'',qiTip:q?q.tip:'',qRocket:!!q&&q.k==='rocket',qHold:!!q&&q.k==='hold',qSnooze:!!q&&q.k==='snooze',qWarn:!!q&&q.k==='warn',qErr:!!q&&q.k==='err',
      qiAct:e=>{e&&e.stopPropagation&&e.stopPropagation();toast((q&&q.k==='rocket'?'Quick Publish':q&&q.k==='hold'?'Hold details':q&&q.k==='snooze'?'Snooze reminder':'Open earlier work items')+' — '+x.title);}};};
    const rows=(H?H.rows.filter(r=>!r.x._del).map((r,i)=>mkRow(r.x,r,i)):loaded.filter(r=>!r._del).map((r,i)=>mkRow(r,null,i)));const RITEMS={};(H?H.rows.map(r=>r.x):loaded).forEach(x=>RITEMS[x.rid]=x);const SELX=Object.keys(RSEL).map(id=>RITEMS[id]).filter(Boolean);
    const SELT=[...new Set(SELX.map(x=>x.t))];const ONE=SELT.length===1?SELT[0]:null;const TNOUN={en:['Engagement','Engagements'],ws:['Workstream','Workstreams'],wi:['Work item','Work items'],dl:['Deliverable','Deliverables']};
    const nSel=SELX.length;const selLbl=ONE?(nSel+' '+TNOUN[ONE][nSel===1?0:1]+' selected'):(nSel+' items selected');
    const selCnt=t=>{const n=SELX.filter(x=>x.t===t).length;return n+' '+(TNOUN[t][n===1?0:1]);};const ofT=t=>SELX.filter(x=>x.t===t);const anyS=(st,t)=>(t?ofT(t):SELX).some(x=>(x._ns||x.status)===st),allS=(st,t)=>{const a=t?ofT(t):SELX;return a.length>0&&a.every(x=>(x._ns||x.status)===st);};
    const BB={},BD={},BT={},BS={};const ACTS={"EN": ["Edit", "Duplicate", "Renew Now"], "WS": ["Publish", "Complete", "Edit", "Hold", "Unhold", "Link WS", "|", "Delete"], "WI": ["Assignee", "Reviewer 1", "Reviewer 2", "Complete", "Snooze", "Unsnooze"], "DL": ["Extend", "Complete", "Edit", "|", "Remove"], "MX": ["Complete", "Edit"]};
    Object.keys(ACTS).forEach(t=>ACTS[t].forEach(a=>{if(a==='|')return;const k=t+a.replace(/\W/g,'');BB[k]=e=>{e&&e.stopPropagation&&e.stopPropagation();toast(a+' · '+selCnt({EN:'en',WS:'ws',WI:'wi',DL:'dl',MX:'en'}[t]));};BD[k]=false;BT[k]=a;}));
    BD.WSPublish=!anyS('setup','ws');BT.WSPublish=BD.WSPublish?'Only workstreams in Setup can be published':'Publish';
    BD.WSHold=allS('hold','ws');BT.WSHold=BD.WSHold?'Already on hold':'Hold';
    BD.WSUnhold=!anyS('hold','ws');BT.WSUnhold=BD.WSUnhold?'None of the selected workstreams are on hold':'Unhold';
    BD.WSComplete=allS('complete','ws');BD.DLComplete=allS('complete','dl');BD.WIComplete=allS('done','wi');
    BD.WISnooze=allS('snooze','wi');BT.WISnooze=BD.WISnooze?'Already snoozed':'Snooze';
    BD.WIUnsnooze=!anyS('snooze','wi');BT.WIUnsnooze=BD.WIUnsnooze?'None of the selected work items are snoozed':'Unsnooze';
    const SUP={en:['Edit','Duplicate','Renew Now'],ws:ACTS.WS,wi:ACTS.WI,dl:ACTS.DL};BS.MXComplete=SELT.every(t=>SUP[t].indexOf('Complete')>-1);BS.MXEdit=SELT.every(t=>SUP[t].indexOf('Edit')>-1);

    const BA_T={"en": ["Edit", "Duplicate", "Renew Now"], "ws": ["Publish", "Complete", "Edit", "Hold", "Unhold", "Link WS", "Delete"], "wi": ["Assignee", "Reviewer 1", "Reviewer 2", "Complete", "Snooze", "Unsnooze"], "dl": ["Extend", "Complete", "Edit", "Remove"]};const BA_ICON=["Duplicate", "Delete", "Remove"];const BA_ALL=["Edit", "Duplicate", "Renew Now", "Publish", "Complete", "Hold", "Unhold", "Link WS", "Delete", "Assignee", "Reviewer 1", "Reviewer 2", "Snooze", "Unsnooze", "Extend", "Remove"];const MAXL=6;
    const bk=a=>a.replace(/\W/g,'');const supT=a=>SELT.filter(t=>BA_T[t].indexOf(a)>-1);
    const avail=[];['en','ws','wi','dl'].forEach(t=>{if(SELT.indexOf(t)<0)return;BA_T[t].forEach(a=>{if(avail.indexOf(a)<0)avail.push(a);});});
    const lbl=avail.filter(a=>BA_ICON.indexOf(a)<0);const shown=lbl.slice(0,MAXL),over=lbl.slice(MAXL);
    const supItems=a=>SELX.filter(x=>BA_T[x.t].indexOf(a)>-1);
    const isDone=x=>['complete','done'].indexOf(x._ns||x.status)>-1;
    const bv={},bm={},bo={},bd={},bt={},bkk={};
    BA_ALL.forEach(a=>{const k=bk(a);const its=supItems(a);const n=its.length;bv[k]=shown.indexOf(a)>-1||(BA_ICON.indexOf(a)>-1&&avail.indexOf(a)>-1);bm[k]=over.indexOf(a)>-1;bo[k]=String(avail.indexOf(a));
      let dis=false,why='';
      if(a==='Complete'&&its.length&&its.every(isDone)){dis=true;why='Everything selected is already complete';}
      if(a==='Publish'&&!its.some(x=>(x._ns||x.status)==='setup')){dis=true;why='Only workstreams in Setup can be published';}
      if(a==='Hold'&&its.length&&its.every(x=>(x._ns||x.status)==='hold')){dis=true;why='Already on hold';}
      if(a==='Unhold'&&!its.some(x=>(x._ns||x.status)==='hold')){dis=true;why='None of the selected workstreams are on hold';}
      if(a==='Snooze'&&its.length&&its.every(x=>(x._ns||x.status)==='snooze')){dis=true;why='Already snoozed';}
      if(a==='Unsnooze'&&!its.some(x=>(x._ns||x.status)==='snooze')){dis=true;why='None of the selected work items are snoozed';}
      bd[k]=dis;const tn=supT(a);bt[k]=dis?why:(SELT.length>1?a+' · '+tn.map(t=>{const c=ofT(t).length;return c+' '+TNOUN[t][c===1?0:1];}).join(', '):a);
      bkk[k]=e=>{e&&e.stopPropagation&&e.stopPropagation();self.setState({bbMenu:false});toast(a+' · '+n+' '+(n===1?'item':'items'));};});
    const bbHasMore=over.length>0;
    // ===== bulk action flow =====
    const stOf=x=>x._ns||x.status;const ELIG={Complete:x=>x.t==='ws'?stOf(x)!=='complete':x.t==='wi'?stOf(x)!=='done':x.t==='dl'?stOf(x)!=='complete':false,
      Hold:x=>x.t==='ws'&&['hold','complete'].indexOf(stOf(x))<0,Unhold:x=>x.t==='ws'&&stOf(x)==='hold',Snooze:x=>x.t==='wi'&&['snooze','done'].indexOf(stOf(x))<0,Unsnooze:x=>x.t==='wi'&&stOf(x)==='snooze',
      Publish:x=>x.t==='ws'&&stOf(x)==='setup',Extend:x=>x.t==='dl'&&stOf(x)!=='complete',Delete:x=>x.t==='ws',Remove:x=>x.t==='dl',Duplicate:x=>x.t==='en','Renew Now':x=>x.t==='en'};
    const LATER=[];
    const nounOf=(arr,plural)=>{const ts=[...new Set(arr.map(x=>x.t))];if(ts.length===1)return TNOUN[ts[0]][plural?1:0].toLowerCase();return plural?'items':'item';};
    const cntTxt=(n,arr)=>n+' '+nounOf(arr,n!==1);
    const BF=s.bf||{};const BACT=s.bAct||null;
    const supAll=a=>SELX.filter(x=>BA_T[x.t].indexOf(a)>-1);const eligOf=a=>supAll(a).filter(x=>!x._pdel&&(ELIG[a]||(()=>true))(x));
    const addMonths=(isoS,m)=>{const d=new Date(isoS+'T00:00:00');d.setMonth(d.getMonth()+m);return d.toISOString().slice(0,10);};
    const mdy=isoS=>{if(!isoS)return '—';const p=isoS.split('-');return p[1]+'/'+p[2]+'/'+p[0];};
    const ERRS={Complete:'Open review notes need to be cleared first',Hold:'Workstream is locked by another user',Unhold:'Previous status could not be restored',Snooze:'Work item is assigned to an inactive user',Unsnooze:'Reminder could not be cleared',
      Publish:'Missing engagement letter',Extend:'Extension limit reached for this deliverable',Delete:'Workstream has billed time',Remove:'Deliverable already e-filed',Duplicate:'Duplicate name already exists',Edit:'Field is locked by the template','Link WS':'Workstream is already linked','Renew Now':'Engagement already renewed for next year'};
    const applyOk=(a,x)=>{if(a==='Complete')x._ns=x.t==='ws'?'complete':x.t==='wi'?'done':'complete';if(a==='Hold')x._ns='hold';if(a==='Unhold')x._ns='working';if(a==='Snooze')x._ns='snooze';if(a==='Unsnooze')x._ns='working';
      if(a==='Publish')x._ns='notstarted';if(a==='Extend'){const base=x.curDue||x.origDue;if(base)x.curDue=addMonths(base,6);}if(a==='Delete'||a==='Remove')x._pdel=true;if(['complete','done'].indexOf(stOf(x))>-1&&x.pct!=null)x._pct=x.pct,x.pct=100;};
    /*saveItems*/const BQN=10,BQS=25;const snapIt=x=>{if(!x._orig)x._orig={_ns:x._ns,curDue:x.curDue,pct:x.pct,_pct:x._pct,_as:x._as?JSON.parse(JSON.stringify(x._as)):null};};
    const runOne=(a,x)=>{snapIt(x);x._err=null;self._dirty.add(x);if(qh(x.rid+a)%9===0){x._st='err';x._err=(ERRS[a]||'Something went wrong')+' — '+a+' failed';return false;}x._st='ok';applyOk(a,x);return true;};
    const runAct=(a,items,msg)=>{if(!items.length){toast('Nothing to update');return;}const total=items.length;self._dirty=self._dirty||new Set();const noun=nounOf(items,true);const lbl=msg||a;
      if(total>BQN){clearTimeout(self._bqT);let i=0,fail=0;self.setState({bbMenu:false,bq:{lbl:lbl,noun:noun,total:total,done:0,from:1,to:Math.min(BQS,total),fail:0,running:true}});
        const step=()=>{const from=i+1;const end=Math.min(i+BQS,total);for(;i<end;i++){if(!runOne(a,items[i]))fail++;}const nx=i<total;self.setState({bq:{lbl:lbl,noun:noun,total:total,done:i,from:nx?i+1:from,to:nx?Math.min(i+BQS,total):end,fail:fail,running:nx}});if(nx)self._bqT=setTimeout(step,650);else self._bqT=setTimeout(()=>self.setState({bq:null,bAct:null,bf:{},asg:null,bbMenu:false}),900);};
        self._bqT=setTimeout(step,450);return true;}
      let fail=0;items.forEach(x=>{if(!runOne(a,x))fail++;});
      self.setState({bAct:null,bf:{},bbMenu:false});toast(lbl+' · '+(total-fail)+' of '+total+' '+noun+' updated'+(fail?' · '+fail+' failed':'')+' · Save items to keep changes');return false;};
    const saveItems=()=>{const d=self._dirty;if(!d||!d.size)return;const n=d.size;let rm=0;const sel=Object.assign({},cur().rsel||{});d.forEach(x=>{if(x._pdel){x._del=true;x._pdel=false;delete sel[x.rid];rm++;}x._st=null;x._err=null;x._orig=null;});self._dirty=new Set();self.setState({rsel:sel});toast(n+' item'+(n>1?'s':'')+' saved');};
    const dirtyN=self._dirty?self._dirty.size:0;/*leaveItems*/const IDN=()=>!!(self._dirty&&self._dirty.size);
    const discardItems=()=>{const d=self._dirty;if(!d)return;d.forEach(x=>{if(x._orig){Object.assign(x,x._orig);}x._orig=null;x._st=null;x._err=null;x._pdel=false;});self._dirty=new Set();self.setState({rsel:{},bAct:null});};
    const openAct=(a,ev)=>{if(['Assignee','Reviewer 1','Reviewer 2'].indexOf(a)>-1){/*ASGACT*/const c0=cur().asg;if(c0&&c0.a===a){self.setState({asg:null,bbMenu:false});return;}const fromMenu=!!(ev&&ev.currentTarget&&ev.currentTarget.classList&&ev.currentTarget.classList.contains('bbMi'));if(fromMenu){let mx=null,my=null;try{const bb=document.querySelector('.bulkBar');const br=bb.getBoundingClientRect();const mr=ev.currentTarget.closest('.bbMenu').getBoundingClientRect();const W=((cur().asgVar||CFG.asgVar)==='B'?640:340)/2;mx=Math.round(mr.left-br.left-8-W);my=Math.round(br.bottom-mr.bottom);}catch(_){}self.setState({asg:{a:a,x:mx,by:my,view:'root',q:'',menu:true},bbMenu:true});return;}let x=null;try{const bb=document.querySelector('.bulkBar');const br=bb.getBoundingClientRect();const r=ev&&ev.currentTarget?ev.currentTarget.getBoundingClientRect():null;const W=((cur().asgVar||CFG.asgVar)==='B'?640:340)/2+8;x=r?r.left-br.left+r.width/2:br.width/2;if(br.width>W*2)x=Math.max(W,Math.min(br.width-W,x));else x=br.width/2;x=Math.round(x);}catch(_){}self.setState({asg:{a:a,x:x,view:'root',q:''},bbMenu:false});return;}if(LATER.indexOf(a)>-1){toast(a+' — we’ll design this next');return;}if(a==='Publish'){runAct(a,eligOf(a));return;}self.setState({bAct:a,bf:a==='Snooze'?{remChip:7,rem:iso(7)}:a==='Hold'?{hold:'until',holdDate:iso(30)}:a==='Edit'?{ef:[],v:{},on:{}}:{},bbMenu:false});};
    Object.keys(bkk).forEach(k=>{const a=BA_ALL.find(z=>bk(z)===k);bkk[k]=e=>{e&&e.stopPropagation&&e.stopPropagation();self.setState({bbMenu:false});openAct(a,e);};});
    const BMV=(()=>{if(!BACT||BACT==='Edit'||BACT==='Link WS')return {bmOpen:false};const a=BACT;const sup=supAll(a),el=eligOf(a);const n=el.length,m=sup.length;const types=[...new Set(el.map(x=>x.t))];
      const setBF=o=>self.setState({bf:Object.assign({},cur().bf||{},o)});const o={bmOpen:true,bmPre:'',bmHasPre:false,bmHasBul:false,bmBul:[],bmHasQ:true,bmReason:false,bmHold:false,bmSnooze:false,bmExtend:false,bmSec:'Hang on a sec..',bmSecCls:'',bmPri:'Let’s Go!',bmPriCls:'pri',bmDis:n===0};
      const outOf=(verbTxt)=>{o.bmCnt=(n===m?n+' out of '+m:n+' out of '+m)+' '+nounOf(sup,m!==1);o.bmIntro=' '+verbTxt;};
      const ask=(v)=>{o.bmQ1='Are you sure, you want to '+v+' ';o.bmQb=cntTxt(n,el);};
      if(a==='Complete'){o.bmTitle='Mark as Complete';outOf('can be marked complete. It will -');const B=[];const multi=types.length>1;
        const L={ws:['complete the entire WS.','purge the status notes.','purge the prep/review notes.','create auto-rolled WS if applicable.'],wi:['complete the entire work item.','complete any open milestones.'],dl:['mark the deliverable as complete.']};
        ['ws','wi','dl'].forEach(t=>{if(types.indexOf(t)<0)return;if(multi)B.push({head:true,li:false,t:'For '+TNOUN[t][1].toLowerCase()});L[t].forEach(z=>B.push({head:false,li:true,t:z}));});o.bmHasBul=true;o.bmBul=B;
        if(types.indexOf('ws')>-1){o.bmReason=true;o.bmHasQ=false;o.bmPri='Complete';o.bmDis=n===0||!BF.reason;
          o.bmReasons=['Renewable','No Filing Required','Non Renewable','Final','No Longer A Client','No Longer Providing Service'].map(t=>({t:t,on:BF.reason===t,pick:()=>setBF({reason:t})}));
          o.bfExpl=BF.expl||'';o.bfExplLen=(BF.expl||'').length+'/50';o.bfExplCh=e=>setBF({expl:e.target.value});}else ask('mark');if(!o.bmReason){o.bmQ1='Are you sure, you want to mark ';o.bmQb=cntTxt(n,el)+' complete';}}
      else if(a==='Hold'){o.bmTitle='Put WS on Hold';outOf('can be hold. Put WS on');o.bmHasQ=false;o.bmHold=true;o.bmPri='Hold WS';const h=BF.hold||'';
        o.bhUntil=h==='until';o.bhAr=h==='ar';o.bhOther=h==='other';o.bhPickUntil=()=>setBF({hold:'until'});o.bhPickAr=()=>setBF({hold:'ar'});o.bhPickOther=()=>setBF({hold:'other'});
        o.bfHoldDate=BF.holdDate||'';o.bfHoldDateF=BF.holdDate?mdy(BF.holdDate):'';o.bfHoldDateCh=e=>setBF({holdDate:e.target.value});o.bfHoldReason=BF.holdReason||'';o.bfHoldReasonLen=(BF.holdReason||'').length+'/250';o.bfHoldReasonCh=e=>setBF({holdReason:e.target.value});
        o.bmDis=n===0||!h||(h==='until'&&!BF.holdDate)||(h==='other'&&!(BF.holdReason||'').trim());}
      else if(a==='Snooze'){o.bmTitle='Snooze Work Item(s)';outOf('can be snoozed.');ask('snooze');o.bmSnooze=true;o.bmSec='Cancel';o.bmPri='Snooze WI(s)';
        o.bfNote=BF.note||'';o.bfNoteLen=(BF.note||'').length+'/250';o.bfNoteCh=e=>setBF({note:e.target.value});o.bfRem=BF.rem||'';o.bfRemF=BF.rem?mdy(BF.rem):'';o.bfRemCh=e=>setBF({rem:e.target.value,remChip:null});o.bfRemLabel=mdy(BF.rem);
        o.bmChips=[7,14,30].map(d=>({t:d+' days',cls:BF.remChip===d?'on':'',pick:()=>setBF({remChip:d,rem:iso(d)})}));o.bmDis=n===0||!(BF.note||'').trim();}
      else if(a==='Extend'){o.bmTitle='Extend Date';o.bmHasPre=true;o.bmPre='Are you sure, you want to extend due date of ';o.bmCnt=n+' selected '+nounOf(el,n!==1);o.bmIntro='?';o.bmHasQ=false;o.bmExtend=true;
        o.bmExtRows=el.map(x=>{const b=x.curDue||x.origDue;return {n:x.title,d:mdy(b),e:b?mdy(addMonths(b,6)):'—'};});if(m>n){o.bmHasPre=true;}}
      else if(a==='Delete'||a==='Remove'){const w=a==='Delete'?'deleted':'removed';o.bmTitle=(a==='Delete'?'Delete ':'Remove ')+TNOUN[a==='Delete'?'ws':'dl'][1];o.bmCnt=cntTxt(n,el);o.bmIntro=' will be permanently '+w+', and this action cannot be undone.';ask(a.toLowerCase());o.bmSec='Never Mind';o.bmSecCls='nvm';o.bmPri='Yes, '+a;o.bmPriCls='danger';}
      else if(a==='Unhold'){o.bmTitle='Unhold Workstreams';outOf('can be unhold. They’ll move back to their previous status.');ask('unhold');}
      else if(a==='Unsnooze'){o.bmTitle='Unsnooze Work Items';outOf('can be unsnoozed. Their reminders will be cleared.');ask('unsnooze');}
      else if(a==='Duplicate'){o.bmTitle='Duplicate Engagements';o.bmCnt=cntTxt(n,el);o.bmIntro=' will be duplicated with their workstreams and deliverables.';ask('duplicate');}
      else if(a==='Renew Now'){o.bmTitle='Renew Engagements';outOf('can be renewed now. It will -');o.bmHasBul=true;o.bmBul=[{head:false,li:true,t:'create next year’s engagement.'},{head:false,li:true,t:'roll over its workstreams and deliverables.'}];ask('renew');}
      o.bmClose=()=>self.setState({bAct:null,bf:{}});o.bmGo=()=>{if(o.bmDis)return;runAct(a,el);};return o;})();
    /*EMV*/const EMV=(()=>{const off={emOpen:false};if(BACT!=='Edit'&&BACT!=='Link WS')return off;const a=BACT;const el=eligOf(a);const n=el.length;const types=['en','ws','dl'].filter(t=>el.some(x=>x.t===t));const mixed=types.length>1;
      const V=BF.v||{};const setBF=o=>self.setState({bf:Object.assign({},cur().bf||{},o)});const setV=(id,val,extra)=>{const b=cur().bf||{};setBF(Object.assign({v:Object.assign({},b.v||{},typeof id==='object'?id:{[id]:val})},extra||{}));};
      const CAR='<svg class="car" width="16" height="16" viewBox="0 0 256 256" aria-hidden="true"><path fill="currentColor" d="m213.66 101.66l-80 80a8 8 0 0 1-11.32 0l-80-80a8 8 0 0 1 11.32-11.32L128 164.69l74.34-74.35a8 8 0 0 1 11.32 11.32"/></svg>';
      const base=(label,o)=>({lab:!!label,label:label||'',req:!!o.req,tag:o.tag||'',hasTag:!!o.tag,w:(o.w||'w2')+(BF.dd&&o.id&&BF.dd===o.id?' open':''),dis:!!o.dis,isSel:false,isDate:false,isText:false,isMoney:false,isTa:false,isYn:false,isAuto:false,isTxt:false,isCombo:false,hasHint:!!o.hint,hint:o.hint||''});
      const PPL=Object.keys(PEOPLE).map(k=>{const p=PEOPLE[k];return {v:k,t:p[0],ini:k,st:'background:'+p[1]+';color:'+p[2]};}).sort((x,y)=>x.t.localeCompare(y.t));
      const mkSel=(id,label,opts,o)=>{o=o||{};const val=o.fixed!=null?o.fixed:V[id];const open=BF.dd===id;const q=(BF.ddq||'').toLowerCase();const sel=opts.find(z=>z.v===val);const list=o.search?opts.filter(z=>!q||z.t.toLowerCase().indexOf(q)>-1):opts;
        return Object.assign(base(label,Object.assign({id:id},o)),{isSel:true,open:open&&!o.dis,search:!!o.search,q:BF.ddq||'',onQ:e=>setBF({ddq:e.target.value}),toggle:e=>{e&&e.stopPropagation&&e.stopPropagation();setBF({dd:open?null:id,ddq:''});},
          disp:sel?sel.t:(o.dis&&o.keep?'Keep current value':(o.ph||'Select')),phCls:sel?'':'ph',hasAv:!!(sel&&sel.ini),avIni:sel?sel.ini:'',avSt:sel?sel.st:'',selCls:(open?'open ':'')+(o.cmp?'cmp':''),
          opts:list.map(z=>({t:z.t,meta:z.meta||'',hasMeta:!!z.meta,av:!!z.ini,ini:z.ini||'',st:z.st||'',cls:z.v===val?'on':'',pick:e=>{e&&e.stopPropagation&&e.stopPropagation();setV(id,z.v,{dd:null,ddq:''});}})),none:list.length===0});};
      const MONS=['January','February','March','April','May','June','July','August','September','October','November','December'];
      const OPT=l=>l.map(t=>({t:t,v:t}));
      const FD=[{k:'enDue',t:'en',l:'Due Date',kind:'date',m:'due'},{k:'em',t:'en',l:'Engagement Manager',kind:'person'},{k:'renew',t:'en',l:'Renewal Date',kind:'date'},
        {k:'autoPub',t:'ws',l:'Auto Publish Date',kind:'date',setup:true},{k:'autoRoll',t:'ws',l:'Auto Roll',kind:'auto'},{k:'complexity',t:'ws',l:'Complexity',kind:'sel',opts:['Ultra Basic','Basic','Intermediate','Complex','None']},{k:'desc',t:'ws',l:'Description',kind:'ta',max:250,opt:true},{k:'iwm',t:'ws',l:'International Project Manager',kind:'person'},{k:'jobId',t:'ws',l:'Job Id',kind:'text',ph:'e.g. 2026-10452'},{k:'period',t:'ws',l:'Period',kind:'period'},{k:'priority',t:'ws',l:'Priority',kind:'sel',opts:['Low','Medium','High','Critical']},{k:'wm',t:'ws',l:'Project Manager',kind:'person'},{k:'signer',t:'ws',l:'Project RE',kind:'person'},{k:'renewSt',t:'ws',l:'Renewable Status',kind:'sel',opts:['Renewable','Non Renewable','Final']},{k:'sp',t:'ws',l:'Signing Partner',kind:'person'},{k:'wsDue',t:'ws',l:'WS Due Date',kind:'date',m:'due'},
        {k:'efile',t:'dl',l:'eFile',kind:'sw'},{k:'note',t:'dl',l:'Note',kind:'ta',max:250,opt:true},{k:'dlDue',t:'dl',l:'Override Due Date',kind:'override',m:'due'}];
      const setupN=el.filter(x=>x.t==='ws'&&stOf(x)==='setup').length,wsN=el.filter(x=>x.t==='ws').length;
      const UF=(()=>{const out=[];const seen={};FD.filter(f=>types.indexOf(f.t)>-1).forEach(f=>{if(f.m){if(seen[f.m])return;const mem=FD.filter(g=>g.m===f.m&&types.indexOf(g.t)>-1);seen[f.m]=1;
          out.push(mem.length>1?{k:f.m,l:'Due Date',kind:'due',mem:mem,hasDl:mem.some(g=>g.t==='dl')}:mem[0]);}else out.push(f);});return out.sort((x,y)=>x.l.localeCompare(y.l));})();
      const DEFV={autoRoll:{'autoRoll.on':true,'autoRoll.n':'1'},efile:{'efile.on':true}};
      const ctrlsOf=(f,dis,keep)=>{const k=f.k;const req=!f.opt;const tag='';const v=V[k]||'';const ph=dis&&keep?'Keep current value':'';
        if(f.kind==='person')return [mkSel(k,f.l,PPL,{search:true,req:req,dis:dis,keep:keep,tag:tag,ph:'Select '+f.l.toLowerCase()})];
        if(f.kind==='sel')return [mkSel(k,f.l,OPT(f.opts),{req:req,dis:dis,keep:keep,tag:tag,ph:'Select '+f.l.toLowerCase()})];
        if(f.kind==='date')return [Object.assign(base(f.l,{req:req,dis:dis,tag:tag,hint:f.setup?('Applies to '+setupN+' of '+wsN+' workstream'+(wsN>1?'s':'')+' in Setup. Others keep their status.'):''}),{isDate:true,v:dis?'':v,ch:e=>setV(k,e.target.value)})];
        if(f.kind==='text')return [Object.assign(base(f.l,{req:req,dis:dis,tag:tag}),{isText:true,v:dis?'':v,ph:ph||f.ph,ch:e=>setV(k,e.target.value)})];
        if(f.kind==='money')return [Object.assign(base(f.l,{req:req,dis:dis,tag:tag}),{isMoney:true,v:dis?'':v,ph:ph||'0.00',ch:e=>setV(k,e.target.value.replace(/[^0-9.,]/g,''))})];
        if(f.kind==='ta')return [Object.assign(base(f.l,{req:req,dis:dis,tag:tag,w:'wf'}),{isTa:true,v:dis?'':v,ph:ph||('Enter '+f.l.toLowerCase()+' here…'),len:v.length+'/'+f.max,max:String(f.max),ch:e=>setV(k,e.target.value.slice(0,f.max))})];
        if(f.kind==='yn'){const y=V[k];return [Object.assign(base(f.l,{req:req,dis:dis,tag:tag}),{isYn:true,yCls:y==='Yes'?'on':'',nCls:y==='No'?'on':'',yes:()=>setV(k,'Yes'),no:()=>setV(k,'No')})];}
        if(f.kind==='override')return [Object.assign(base(f.l,{req:req,dis:dis,tag:tag}),{isDate:true,v:dis?'':v,ch:e=>setV(k,e.target.value)})];
        if(f.kind==='due'){const r=[Object.assign(base('Due Date',{req:req,dis:dis,hint:f.hasDl?'Deliverables get this as an override due date.':''}),{isDate:true,v:dis?'':(V.due||''),ch:e=>setV('due',e.target.value)})];return r;}
        if(f.kind==='sw'){const on=V['efile.on']!==false;return [Object.assign(base('',{w:'wauto'}),{isAuto:true,swLbl:'eFile',swTxt:on?'Selected deliverable(s) will be e-filed.':'Selected deliverable(s) won’t be e-filed.',togCls:on?'on':'',togStr:String(on),tog:()=>setV('efile.on',!on)})];}
        if(f.kind==='period'){const pt=V['period.type']||'';const yrs=OPT(['2024','2025','2026','2027']);const endIx=MONS.indexOf(V['period.end']);
          return [mkSel('period.type','Period Type',OPT(['Calendar','Fiscal','Flex']),{req:req,dis:dis,keep:keep,w:'w4',tag:tag,ph:'Select'}),mkSel('period.year','Year',yrs,{req:req,dis:dis,keep:keep,w:'w4',ph:'Select'}),
            mkSel('period.start','Starting Month',OPT(MONS),{req:req,dis:dis||pt==='Calendar'||pt==='Fiscal',keep:keep,w:'w4',ph:'Select',fixed:pt==='Calendar'?'January':(pt==='Fiscal'&&endIx>-1?MONS[(endIx+1)%12]:null)}),
            mkSel('period.end','Ending Month',OPT(MONS),{req:req,dis:dis||pt==='Calendar',keep:keep,w:'w4',ph:'Select',fixed:pt==='Calendar'?'December':null})];}
        if(f.kind==='auto'){const on=dis?false:V['autoRoll.on']!==false;return [Object.assign(base('',{w:'wauto',dis:dis}),{isAuto:true,togCls:on?'on':'',togStr:String(on),tog:()=>setV('autoRoll.on',!on),swLbl:'Auto Roll',swTxt:'Selected workstream(s) will roll forward for',autoTag:tag,hasAutoTag:!!tag}),mkSel('autoRoll.n','',OPT(['1','2','3','4','5']),{dis:dis||!on,w:'wxs',cmp:true,fixed:dis?'1':null}),Object.assign(base('',{w:'wsuf'}),{isTxt:true,txt:'time(s).'})];}
        return [];};
      const ctrlsOf2=ctrlsOf;const DPO=e=>{const n=e.currentTarget.parentNode.querySelector('.dpN');try{n.showPicker();}catch(_){n.focus();n.click();}};const ctrlsF=(f,d,k)=>ctrlsOf2(f,d,k).map(c=>c.isDate?Object.assign(c,{vF:c.v?mdy(c.v):'',dpOpen:DPO}):c);
      const okF=f=>{const k=f.k;const has=id=>!!String(V[id]||'').trim();if(f.opt)return true;if(f.kind==='auto'||f.kind==='sw')return true;if(f.kind==='due')return has('due');
        if(f.kind==='period'){const pt=V['period.type'];if(!pt||!has('period.year'))return false;if(pt==='Calendar')return true;if(pt==='Fiscal')return has('period.end');return has('period.start')&&has('period.end');}return has(k);};
      const ddClose=()=>setBF({dd:null,ddq:'',add:false});
      const o={emOpen:true,emDD:!!(BF.dd||BF.add),emDDClose:ddClose,emCount:String(n),emClose:()=>self.setState({bAct:null,bf:{}}),emA:false,emIsB:false,emLink:a==='Link WS',emCls:'',emPri:'Save',emFt:'',emAddOpen:false,emAddCls:'',emAddOpts:[],emRows:[]};
      if(a==='Link WS'){o.emTitle='Link Workstream(s)';o.emCls='lkm';o.emPri='Link WS';
        const clients=[...new Set(Object.values(RITEMS).map(x=>x.client).filter(Boolean).concat(['CalFinancial Group','Northwind Holdings','Summit Ridge Partners','Harbor & Pine LLC']))].sort();
        const engOf=c=>{const h=qh(c);return [0,1,2,3,4].map(i=>{const id='WE-0'+String((h+i*1117)%9000+1000).padStart(4,'0');return {t:id,v:id,meta:'WS: '+(2+(h+i)%4)};});};
        const WSN=['Federal Return','State Apportionment','K-1 Package','Extension','Tax Provision','Payroll Compliance'];const wsOf=e=>{const h=qh(e);const c=2+h%4;return Array.from({length:c},(_,i)=>{const t=WSN[(h+i)%WSN.length]+' '+(2026-(i%2));return {t:t,v:e+'|'+i};});};
        const combo=(id,label,opts,dis,ph,down)=>{const val=V[id];const sel=opts.find(z=>z.v===val);const q=BF['q_'+id]||'';const open=BF.dd===id&&!dis;const lst=opts.filter(z=>!q||z.t.toLowerCase().indexOf(q.toLowerCase())>-1);
          const clr={};down.forEach(d=>{clr[d]='';});
          return Object.assign(base(label,{req:true,dis:dis,w:'wf',id:id}),{isCombo:true,v:sel?sel.t:q,ph:ph,hasClear:!!sel||!!q,open:open,none:lst.length===0,
            onIn:e=>{const nv=Object.assign({[id]:''},clr);setV(nv,null,{['q_'+id]:e.target.value,dd:id});},onFocus:()=>{if(cur().bf&&cur().bf.dd!==id)setBF({dd:id});},
            clear:e=>{e&&e.stopPropagation&&e.stopPropagation();setV(Object.assign({[id]:''},clr),null,{['q_'+id]:'',dd:null});},
            opts:lst.map(z=>({t:z.t,meta:z.meta||'',hasMeta:!!z.meta,av:false,ini:'',st:'',cls:z.v===val?'on':'',pick:e=>{e&&e.stopPropagation&&e.stopPropagation();setV(Object.assign({[id]:z.v},clr),null,{['q_'+id]:'',dd:null});}}))});};
        const c=V.lc,eg=V.le;
        o.emRows=[combo('lc','Client',clients.map(t=>({t:t,v:t})),false,'Search client to select',['le','lw']),combo('le','Workflow - Engagement',c?engOf(c):[],!c,'Search Workflow - Engagement to select',['lw']),combo('lw','Workstream',eg?wsOf(eg):[],!eg,'Search Workstream to select',[])].map(ct=>({head:false,field:true,headT:'',cls:'lk',chk:false,on:true,ctrls:[ct],del:false}));
        o.emDis=n===0||!(V.lc&&V.le&&V.lw);}
      else{const isB=(cur().editVar||CFG.editVar)==='B';o.emIsB=isB;o.emA=!isB;o.emTitle=mixed?'Edit Items':'Edit '+TNOUN[types[0]][1];o.emCls=isB?'vb':'va';
        const avail=FD.filter(f=>types.indexOf(f.t)>-1);
        if(!isB){const added=BF.ef||[];const rows=added.map(k=>UF.find(f=>f.k===k)).filter(Boolean);
          o.emRows=rows.map(f=>({head:false,headT:'',field:true,cls:(f.kind==='auto'||f.kind==='sw')?'inl':'',chk:false,on:true,ctrls:ctrlsF(f,false,false),del:true,delLbl:'Remove '+f.l,remove:()=>{const b=cur().bf||{};setBF({ef:(b.ef||[]).filter(z=>z!==f.k),dd:null});}}));
          const left=UF.filter(f=>added.indexOf(f.k)<0);const aq=(BF.addq||'').toLowerCase();const shownF=left.filter(f=>!aq||f.l.toLowerCase().indexOf(aq)>-1);o.emAddOpen=!!BF.add;o.emAddCls=(BF.add?'open ':'')+(left.length?'':'dis');o.emAddDis=!left.length;o.emAddQ=BF.addq||'';o.emAddQCh=e=>setBF({addq:e.target.value});o.emAddNone=!shownF.length;
          o.emAddToggle=e=>{e&&e.stopPropagation&&e.stopPropagation();setBF({add:!BF.add,addq:'',dd:null});};
          o.emAddOpts=shownF.map(f=>{const off=!!f.setup&&setupN===0;return {head:false,item:true,t:f.l,off:off,offCls:off?'off':'',meta:off?'Only for WS in Setup':'',hasMeta:off,pick:()=>{if(off)return;const b=cur().bf||{};setBF({ef:(b.ef||[]).concat([f.k]),v:Object.assign({},b.v||{},DEFV[f.k]||{}),add:false,addq:''});}};});
          o.emDis=n===0||!rows.length||!rows.every(okF);o.emNoRows=!rows.length;}
        else{const ON=BF.on||{};const R=[];types.forEach(t=>{if(mixed)R.push({head:true,headT:TNOUN[t][1]+' · '+el.filter(x=>x.t===t).length,field:false,ctrls:[]});
            avail.filter(f=>f.t===t).forEach(f=>{const on=!!ON[f.k];R.push({head:false,headT:'',field:true,cls:(on?'':'off ')+((f.kind==='auto'||f.kind==='sw')?'inl':''),chk:true,on:on,chkLbl:'Change '+f.l,toggle:()=>{const b=cur().bf||{};const O=Object.assign({},b.on||{},{[f.k]:!on});setBF({on:O,v:Object.assign({},b.v||{},!on?(DEFV[f.k]||{}):{}),dd:null});},ctrls:ctrlsF(f,!on,true),del:false});});});
          o.emRows=R;const picked=avail.filter(f=>ON[f.k]);o.emFt=picked.length?(picked.length+' field'+(picked.length>1?'s':'')+' will change on '+cntTxt(n,el)):'Tick the fields you want to change';o.emDis=n===0||!picked.length||!picked.every(okF);}}
      o.emGo=()=>{if(o.emDis)return;runAct(a,el);};return o;})();
    /*ASG*/const ASGA=['Assignee','Reviewer 1','Reviewer 2'];const AS=s.asg||null;const ASV=(()=>{const off={asgOpen:false,asgOpenB:false,asgAny:false};if(!AS||!ASGA.includes(AS.a))return off;const a=AS.a;const el=eligOf(a);const n=el.length;
      const setA=o=>self.setState({asg:Object.assign({},cur().asg||{},o)});const close=()=>self.setState({asg:null,bbMenu:false});
      const ids=el.map(x=>x.rid).join(',');const ME='NM';
      const P=Object.keys(PEOPLE).map(k=>{const p=PEOPLE[k];const pct=k===ME?1+qh(k+ids)%9:4+qh(k+a+ids)%95;return {k:k,t:p[0],ini:k,st:'background:'+p[1]+';color:'+p[2],pct:pct};});
      const pc=v=>v>=80?'hi':v>=40?'md':'lo';const byK=k=>P.find(p=>p.k===k);
      const ROLES=[['Project Manager','AK'],['Project RE','ML'],['Signing Partner',null],['International Project Manager',null],['Preparer','HB'],['Reviewer',null]].map(([t,f])=>({t:t,f:f}));
      const SQ=['Audit & Accounting','Automation Department of WIPFLI','Federal Tax','State & Local Tax','Outsourcing Services'].map(t=>{const h=qh(t);const ks=P.filter((p,i)=>p.k!==ME&&(h>>i)%3!==0).slice(0,4+h%3).map(p=>p.k);if(t.indexOf('Automation')===0)ks.unshift(ME);return {t:t,mem:ks};});
      const SQN=SQ.map(z=>z.t),RLN=ROLES.map(r=>r.t),PK=Object.keys(PEOPLE).filter(k=>k!==ME);
      const curOf=x=>{x._as=x._as||{};if(!(a in x._as)){const h=qh(x.rid+a)%7;let v=null;
          if(a==='Reviewer 2'&&h<5)v=null;else if(h<2)v={s:null,r:null,u:PK[qh(x.rid)%PK.length]};else if(h===2){const z=SQ[qh(x.rid)%SQ.length];v={s:z.t,r:null,u:null};}else if(h===3){const z=SQ[qh(x.rid+'m')%SQ.length];v={s:z.t,r:null,u:z.mem[0]};}else if(h===4){const r=ROLES[qh(x.rid)%ROLES.length];v={s:null,r:r.t,u:r.f};}
          if(CFG.asgPre&&CFG.asgPre[a]!==undefined)v=CFG.asgPre[a];x._as[a]=v;}return x._as[a];};
      el.forEach(curOf);
      const setV=(fn,items)=>(items||el).forEach(x=>{snapIt(x);x._as=x._as||{};const v=fn(x._as[a]?Object.assign({},x._as[a]):{s:null,r:null,u:null});x._as[a]=(v&&(v.s||v.r||v.u))?v:null;});
      const go=(msg,fn,keep,items)=>{const its=items||el;setV(fn,its);const bt=runAct(a,its,msg);if(!keep&&!bt&&cur().asg)close();};
      const all=el.map(x=>x._as[a]);const same=f=>{const v=all.map(z=>z?z[f]:null);return v.every(z=>z&&z===v[0])?v[0]:null;};
      const ctxS=same('s'),ctxR=ctxS?null:same('r');const sqObj=ctxS?SQ.find(z=>z.t===ctxS):null;
      const q=(AS.q||'').toLowerCase().trim();const has=t=>!q||t.toLowerCase().indexOf(q)>-1;
      const pickPerson=p=>go('Assigned to '+p.t+(ctxS?' ('+ctxS+')':ctxR?' as '+ctxR:''),v=>ctxS?{s:v.s,r:null,u:p.k}:ctxR?{s:null,r:v.r,u:p.k}:{s:null,r:null,u:p.k});
      const pRow=p=>({row:true,av:true,ini:p.ini,st:p.st,t:p.t,hasPct:true,pct:p.pct+'%',pc:pc(p.pct),pick:()=>pickPerson(p)});
      const pickSquad=z=>go('Assigned to '+z.t,()=>({s:z.t,r:null,u:null}),true);
      const pickRole=r=>go(r.f?('Assigned to '+r.t+' · '+byK(r.f).t+' auto-assigned'):('Assigned to '+r.t),()=>({s:null,r:r.t,u:r.f}),!r.f);
      const sig=x=>JSON.stringify(x._as[a]||null);const uni=!!el[0]&&!!el[0]._as[a]&&el.every(x=>sig(x)===sig(el[0]));const U=uni?el[0]._as[a]:null;
      const asd=[];if(U&&U.u){const p=byK(U.u);asd.push({asd:true,av:true,ini:p.ini,st:p.st,t:p.t,hasSub:false,sub:'',rmLbl:'Remove '+p.t,rm:e=>{e&&e.stopPropagation&&e.stopPropagation();go(p.t+' removed',v=>v.r?null:{s:v.s,r:null,u:null},true);}});}
      if(U&&!U.u&&!U.s&&U.r&&false){}
      const anyAs=all.some(Boolean);const me=byK(ME);
      const meOut=!!sqObj&&sqObj.mem.indexOf(ME)<0;const tail=[{row:true,isSelf:true,dis:meOut,t:'Assign Myself',hasPct:true,pct:me.pct+'%',pc:pc(me.pct),pick:()=>{if(!meOut)pickPerson(me);}},{row:true,isRm:true,cls:'rm',dis:!anyAs,t:'Remove '+a,pick:()=>{if(anyAs)go(a+' removed',()=>null);}}];
      const It=[];if(asd.length&&!q){It.push({head:true,t:'Assigned'});asd.forEach(x=>It.push(x));It.push({sep:true});}
      let ph='Search people, roles or squads',note='';const noteAt=It.length;
      if(sqObj){ph='Search people of squad';note='Members';const ms=sqObj.mem.map(byK).filter(p=>has(p.t));(q?ms.sort((x,y)=>x.t.localeCompare(y.t)):ms.sort((x,y)=>y.pct-x.pct)).forEach(p=>It.push(pRow(p)));}
      else if(ctxR){ph='Search people for '+ctxR;note='Select to assign as '+ctxR;const ms=P.filter(p=>p.k!==ME&&has(p.t));(q?ms.sort((x,y)=>x.t.localeCompare(y.t)):ms.sort((x,y)=>y.pct-x.pct)).forEach(p=>It.push(pRow(p)));}
      else{const rR=r=>({row:true,isRole:true,t:r.t,pick:()=>pickRole(r)});const sR=z=>({row:true,isSquad:true,t:z.t,pick:()=>pickSquad(z)});
        if(q){P.filter(p=>p.k!==ME&&has(p.t)).map(p=>({s:p.t,r:pRow(p)})).concat(ROLES.filter(r=>has(r.t)).map(r=>({s:r.t,r:rR(r)})),SQ.filter(z=>has(z.t)).map(z=>({s:z.t,r:sR(z)}))).sort((x,y)=>x.s.localeCompare(y.s)).forEach(x=>It.push(x.r));}
        else{It.push({head:true,t:'Suggested'});P.filter(p=>p.k!==ME).sort((x,y)=>y.pct-x.pct).slice(0,3).forEach(p=>It.push(pRow(p)));ROLES.map(r=>({s:r.t,r:rR(r)})).concat(SQ.map(z=>({s:z.t,r:sR(z)}))).sort((x,y)=>x.s.localeCompare(y.s)).forEach(x=>It.push(x.r));}}
      if(note&&!q)It.splice(noteAt,0,{head:true,t:note});
      if(!q){It.push({sep:true});tail.forEach(x=>It.push(x));}
      const o={asgAny:true,asgOpen:true,asgTitle:a,asgQ:AS.q||'',asgQCh:e=>setA({q:e.target.value}),asgClose:close,asgSt:'left:'+(AS.x!=null?AS.x+'px':'50%')+(AS.by!=null?';bottom:'+AS.by+'px':''),asgHasHead:!!(sqObj||ctxR),asgHdSquad:!!sqObj,asgHdRole:!sqObj&&!!ctxR,asgHeadT:sqObj?sqObj.t:(ctxR||''),asgBackTip:sqObj?'Remove squad':'Remove role',asgBack:()=>go((sqObj?sqObj.t:ctxR)+' removed',v=>({s:null,r:null,u:v.u}),true),asgPh:ph,asgNote:note,asgHasNote:false,
        asgItems:It.map(x=>Object.assign({asd:false,dis:false,rm:null,rmLbl:'',row:false,head:false,sep:false,av:false,isRole:false,isSquad:false,isSelf:false,isRm:false,isAll:false,hasSub:false,sub:'',subCls:'',hasPct:false,chev:false,cls:''},x))};
      o.asgNone=!It.some(x=>x.row||x.asd);return o;})();
    if(typeof document!=='undefined'&&!self._asgDoc){self._asgDoc=1;document.addEventListener('pointerdown',ev=>{const st=self.S();if(!st.asg)return;const t=ev.target;if(!t||!t.closest)return;if(t.closest('.asgPop')||t.closest('.bbBtn.on')||t.closest('.bbMi.on'))return;const inMenu=!!t.closest('.bbMenu');self.setState({asg:null,bbMenu:inMenu?st.bbMenu:(t.closest('.bbMore')?st.bbMenu:false)});},true);}
    if(AS&&AS.x==null&&typeof document!=='undefined'&&!self._asgX){self._asgX=true;setTimeout(()=>{self._asgX=false;const bb=document.querySelector('.bulkBar');if(!bb)return;if(AS.menu){const m=bb.querySelector('.bbMenu');const st0=cur().asg;if(m&&st0&&st0.x==null){const br0=bb.getBoundingClientRect(),mr=m.getBoundingClientRect();self.setState({asg:Object.assign({},st0,{x:Math.round(mr.left-br0.left-8-170),by:Math.round(br0.bottom-mr.bottom)})});}return;}const b=[...bb.querySelectorAll('.bbBtn')].find(z=>z.textContent.trim()===AS.a);const br=bb.getBoundingClientRect();const r=b?b.getBoundingClientRect():null;const st=cur().asg;if(st&&st.x==null)self.setState({asg:Object.assign({},st,{x:Math.round(r?r.left-br.left+r.width/2:br.width/2)})});},60);}
    /*BQ*/const BQ=s.bq||null;const BQV=(()=>{if(!BQ)return {bqOpen:false};const pct=Math.round(BQ.done/BQ.total*100);const nn=BQ.noun.replace(/s$/,'(s)');return {bqOpen:true,bqRun:BQ.running,bqDone:!BQ.running,bqW:'width:'+pct+'%',bqTitle:'Processing '+nn,bqTxt:BQ.running?('Processing '+BQ.noun+' '+BQ.from+' - '+BQ.to+' of '+BQ.total):('Processed '+BQ.done+' of '+BQ.total+' '+BQ.noun),bqOk:()=>{if(BQ.running)return;clearTimeout(self._bqT);self.setState({bq:null,bAct:null,bf:{},asg:null,bbMenu:false});}};})();
    const BP=s.bp||null;

self._rowIds=rowIds;
    const hdr=k=>{const c=COLMAP2[k];const st=s.sort&&s.sort.key===k?s.sort.dir:'';return {label:c[1],cls:(['amount','percent','days'].indexOf(c[2])>-1?'r ':'')+(c[2]==='bool'?'ctr ':''),sortCls:st?'on '+st:'',aria:st==='asc'?'ascending':st==='desc'?'descending':'none',
      sort:()=>{const cs=cur().sort;set({sort:!cs||cs.key!==k?{key:k,dir:'asc'}:(cs.dir==='asc'?{key:k,dir:'desc'}:null)});},hint:st==='asc'?'Sorted ascending — click for descending':st==='desc'?'Sorted descending — click to clear':'Click to sort',
      dropCls:s.dragOver===k?' drop':'',rzOn:s.rzk===k?' on':'',
      rzDown:e=>{e.preventDefault();e.stopPropagation();try{e.currentTarget.setPointerCapture(e.pointerId);}catch(_){}self._rz={k:k,x:e.clientX,w:WN(k)};set({rzk:k});},
      rzMove:e=>{const z=self._rz;if(!z||z.k!==k)return;const nw=Math.max(72,Math.min(640,Math.round(z.w+e.clientX-z.x)));if(nw!==WN(k)){const w=Object.assign({},cur().w);w[k]=nw;set({w:w});}},
      rzUp:e=>{self._rz=null;try{e.currentTarget.releasePointerCapture(e.pointerId);}catch(_){}set({rzk:null});},
      rzReset:()=>{const w=Object.assign({},cur().w);delete w[k];set({w:w});},
      rzKey:e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();const w=Object.assign({},cur().w);w[k]=Math.max(72,WN(k)+(e.key==='ArrowRight'?16:-16));set({w:w});}},
      rzLabel:'Resize '+c[1]+' column',
      dragStart:e=>{self._drag=k;try{e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',k);}catch(_){}},
      dragOver:e=>{if(!self._drag||self._drag===k)return;e.preventDefault();if(cur().dragOver!==k)set({dragOver:k});},
      drop:e=>{e.preventDefault();const from=self._drag;self._drag=null;if(!from||from===k){set({dragOver:null});return;}const c2=colsCopy();const a=c2[CK];a.splice(a.indexOf(from),1);a.splice(a.indexOf(k),0,from);set({cols:c2,dragOver:null});},
      dragEnd:()=>{self._drag=null;set({dragOver:null});}};};
    let guide='';if(s.rzk&&vt){const ks=shownKeys;let x=0;for(const k of ks){x+=WN(k);if(k===s.rzk)break;}guide='left:'+(x-1)+'px';}
    const ord=vt?['title','itype'].concat(fieldsFor(CT).filter(k=>k!=='title'&&COLMAP2[k])):[];const cq=(s.colsQ||'').trim().toLowerCase();
    const mv=(k,dlt)=>{const c2=colsCopy();const a=c2[CK];const i=a.indexOf(k);const j=i+dlt;if(i<0||j<0||j>=a.length)return;a.splice(i,1);a.splice(j,0,k);set({cols:c2});};
    const visOpts=vcols.filter(k=>(!cq||COLMAP2[k][1].toLowerCase().indexOf(cq)>-1)).map((k,i,arr)=>({label:COLMAP2[k][1],up:()=>mv(k,-1),down:()=>mv(k,1),upDis:i===0,downDis:i===arr.length-1,canHide:k!=='title',noHide:k==='title',hide:()=>{const c2=colsCopy();c2[CK].splice(c2[CK].indexOf(k),1);set({cols:c2});}}));
    const hidOpts=ord.filter(k=>k!=='title'&&vcols.indexOf(k)<0&&(!cq||COLMAP2[k][1].toLowerCase().indexOf(cq)>-1)).map(k=>({label:COLMAP2[k][1],show:()=>{const c2=colsCopy();c2[CK].push(k);set({cols:c2});}}));
    // ---------- modals ----------
    const tq=s.queries.find(x=>x.id===s.target);
    const validateName=n=>{n=(n||'').trim();if(!n)return 'Enter a query name';if(n.length>80)return 'Keep the name under 80 characters';if(cur().queries.some(q=>q.name.toLowerCase()===n.toLowerCase()&&q.id!==cur().target))return 'A query with this name already exists';return '';};
    const confirmSave=()=>{const b=cur();const err=validateName(b.mName);if(err){set({mErr:err});return;}/*SEED*/const qs=b.queries.length?clone(b.queries):clone(SAMPLE);
      if(b.modal==='save'){const id='Q'+(100+qs.length+Math.floor(Math.random()*900));qs.push({id:id,name:b.mName.trim(),owner:ME,updated:0,pinned:false,vt:b.draft.vt,clauses:clone(b.draft.clauses),groups:clone(b.draft.groups),x:pickX(b.draft)});self.setState({queries:qs,qid:id,modal:null,mErr:'',draft:b.draft});if(b.leaveAfter)self.setState({screen:'list',leaveAfter:false});self.setState({saveAs:false});toast(b.saveAs?'Saved as a new query':'Query saved');}
      else{const x=qs.find(q=>q.id===b.target);x.name=b.mName.trim();x.updated=0;self.setState({queries:qs,modal:null,mErr:'',draft:b.draft});toast('Query renamed');}};
    const confirmDelete=()=>{const b=cur();const qs=b.queries.filter(q=>q.id!==b.target);const onQuery=b.screen==='query'&&b.qid===b.target;self.setState({queries:qs,modal:null,screen:onQuery?'list':b.screen,qid:onQuery?null:b.qid,draft:onQuery?null:b.draft,menu:null,qMenu:false});toast('Query deleted');};
    const close={dd:null,menu:null,qMenu:false,colsOpen:false};
    const SQD={'Federal Core':'Federal tax preparers and reviewers','SALT Pod':'State & local tax specialists','International Desk':'Cross-border and transfer pricing','Private Client Pod':'Trusts, estates and individuals','Partnership Pod':'Partnership returns and K-1s','Credits Lab':'R&D credits and incentives'};
    const mail=k=>{const n=PEOPLE[k][0].split(' [')[0].split(', ');return (n[0]+'.'+n[1]).toLowerCase().replace(/[^a-z.]/g,'')+'@wipfli.com';};
    const ent=id=>{const k=id.slice(2);if(id[0]==='p'){const p=pp(k);return {id:id,isP:true,isS:false,ini:k,style:p.style,name:PEOPLE[k][0].split(' [')[0],sub:mail(k)};}return {id:id,isP:false,isS:true,ini:'',style:'',name:k,sub:SQD[k]||'Squad'};};
    const ALLSH=Object.keys(PEOPLE).filter(k=>k!==ME).map(k=>'p:'+k).concat(Object.keys(SQD).map(k=>'s:'+k));
    const SV=CFG.shareVar||'a2';const shSel=s.shareSel||[];const shq=(s.shareQ||'').trim().toLowerCase();
    const shareCands=ALLSH.filter(id=>SV==='a3'||shSel.indexOf(id)<0).map(ent).filter(e=>!shq||(e.name+' '+e.sub).toLowerCase().indexOf(shq)>-1).sort((x,y)=>(shSel.indexOf(y.id)>-1)-(shSel.indexOf(x.id)>-1)).slice(0,SV==='a3'?8:6).map(e=>Object.assign(e,{on:shSel.indexOf(e.id)>-1,cls:shSel.indexOf(e.id)>-1?'mi shc on':'mi shc',add:()=>{const b=cur();const cs=(b.shareSel||[]);if(SV==='a3'){set({shareSel:cs.indexOf(e.id)>-1?cs.filter(x=>x!==e.id):cs.concat([e.id]),shareLast:e.id,shareErr:''});return;}set({shareSel:cs.concat([e.id]),shareQ:'',dd:SV==='a1'?null:(SV==='a2'?'share':null),shareLast:e.id,shareErr:''});if(SV==='a2')setTimeout(()=>{if(self._shq)self._shq.focus();},0);}}));
    const perm=s.sharePerm||{};
    const shareRows=shSel.map(id=>{const e=ent(id);const pk='perm:'+id;const pv=perm[id]||'view';const setP=v=>()=>{const p=Object.assign({},cur().sharePerm||{});p[id]=v;set({sharePerm:p,dd:null});};
      return Object.assign(e,{rowCls:s.shareLast===id?'shr new':'shr',tokCls:s.shareLast===id?'tok new':'tok',remove:()=>{const b=cur();set({shareSel:(b.shareSel||[]).filter(x=>x!==id),dd:null});},permLabel:pv==='edit'?'Can edit':'Can view',permOpen:s.dd===pk,permStr:String(s.dd===pk),permToggle:()=>set({dd:cur().dd===pk?null:pk}),viewCls:pv==='view'?'mi on':'mi',editCls:pv==='edit'?'mi on':'mi',setView:setP('view'),setEdit:setP('edit')});});
    const via=s.shareVia||{app:true,mail:true};const ga=s.shareGa||'restricted';

    const pickWS=()=>{const b=cur();if(b.draft.vt==='ws'){set({dd:null});return;}if(b.draft.clauses.length&&b.draft.vt){set({modal:'switch',target:'ws',dd:null});return;}set({dd:null,edRun:null,draft:Object.assign({},b.draft,{vt:'ws',clauses:[C('And','status','=','')],groups:[],linkSel:[]}),cols:b.cols});};
    const pickWI=()=>{const b=cur();if(b.draft.vt==='wi'){set({dd:null});return;}if(b.draft.clauses.length&&b.draft.vt){set({modal:'switch',target:'wi',dd:null});return;}set({dd:null,edRun:null,draft:Object.assign({},b.draft,{vt:'wi',clauses:[C('And','status','=','')],groups:[],linkSel:[]})});};
    const togT=(key,t)=>{const b=cur();const a=tarr(b.draft[key]).length?tarr(b.draft[key]).slice():FT4.slice();const i=a.indexOf(t);if(i>-1){if(a.length===1)return;a.splice(i,1);}else a.push(t);a.sort((x,y)=>TORD.indexOf(x)-TORD.indexOf(y));const o={};o[key]=a;set({edRun:null,draft:Object.assign({},b.draft,o)});};
    const typeRow=(gv,key)=>{const a=gv||[];const allT=a.length===4;return {vtText:allT?'All item types':a.map(t=>TNP[t]).join(', '),vtCls:a.length?'':'ph',vtOpen:s.dd===key,vtStr:String(s.dd===key),vtToggle:()=>set({dd:cur().dd===key?null:key,ddQ:''}),
      typeOpts:TORD.map(t=>({tEN:t==='en',tWS:t==='ws',tWI:t==='wi',tDL:t==='dl',label:TNP[t],on:a.indexOf(t)>-1,cls:a.indexOf(t)>-1?'mi on':'mi',pick:()=>togT(key,t)})),typeChips:allT?[{t:'All item types'}]:a.map(t=>({t:TNP[t]})),hasTypes:a.length>0,noTypes:!a.length,opLabel:a.length>1?'In':'=',
      typeEdit:true,typeLocked:false,vtOpOpen:s.dd===key+'op',vtOpStr:String(s.dd===key+'op'),vtOpToggle:()=>set({dd:cur().dd===key+'op'?null:key+'op'})};};
    const isTreeQ=d.qt==='tree',isLinksQ=d.qt==='links';
    const grids=[Object.assign(top,typeRow(vt,'vt'),{hasTitle:true,title:'Filters for top-level items',showOpts:false,secCls:''})];
    if(lg||isH)grids.push(Object.assign(lg||mkGrid('lclauses','lgroups',null),typeRow(LVT,'lvt'),{hasTitle:true,title:'Filters for linked items',showOpts:true,secCls:'linked'}));
    const pickQt=k=>()=>{const b=cur();const dr=Object.assign({},b.draft,{qt:k});
      if(k==='tree'){if(!tarr(dr.vt).length){dr.vt=['en'];dr.clauses=[C('And','status','=','')];dr.groups=[];}if(!tarr(dr.lvt).length)dr.lvt=['ws','wi','dl'];if(!(dr.lclauses||[]).length)dr.lclauses=[C('And','','=','')];}
      if(k==='links'){if(!tarr(dr.lvt).length)dr.lvt=['wi'];if(!(dr.lclauses||[]).length)dr.lclauses=[C('And','','=','')];}
      set({dd:null,edRun:null,draft:dr,csel:{}});};
    const compat=LINKS;
    const setD=o=>set({draft:Object.assign({},cur().draft,o)});
    return {
      themeCls:DK?'thm dk':'thm',density:(this.props.density??'comfortable')==='compact'?'compact':'',resizingCls:s.rzk?'resizing':'',
      isList:s.screen==='list',isQuery:s.screen==='query',
      hasQueries:s.queries.length>0,noQueries:s.queries.length===0,qrows:qrows,navCls:NAVC?'col':'',navApp:MODE==='app',navAdm:ADMN,navMe:MEM,showLogo:!NAVC&&MODE==='app',admExp:!NAVC&&MODE!=='app',mePrefCls:MODE==='pref'?'on':'',meInfoCls:MODE==='info'?'on':'',mePrefCur:MODE==='pref'?'page':'false',meInfoCur:MODE==='info'?'page':'false',enterAdmin:()=>self.setState({mode:'admin',acct:false}),enterPref:e=>{e&&e.preventDefault&&e.preventDefault();self.setState({mode:'pref',acct:false});},enterInfo:e=>{e&&e.preventDefault&&e.preventDefault();self.setState({mode:'info',acct:false});},exitAdmin:e=>{e&&e.preventDefault&&e.preventDefault();self.setState({mode:'app'});},navExp:!NAVC,navCol:NAVC,navTogTip:NAVC?'Expand menu':'Collapse menu',nt:NT,navToggle:()=>self.setState({navC:!NAVC,acct:false}),acctOpen:ACC,acctStr:String(ACC),acctOnCls:ACC?' on':'',toggleAcct:()=>self.setState({acct:!ACC}),closeAcct:()=>self.setState({acct:false}),shCard:SHV==='card',shBtn:SHV==='button',shChip:SHV==='chip',acGear:ACV==='gear',acRow:ACV==='row',ev0:!!s.queries.length===false&&EV===0,ev1:!s.queries.length&&EV===1,ev2:!s.queries.length&&EV===2,ev3:!s.queries.length&&EV===3,ev4:!s.queries.length&&EV===4,evTpls:EVT,evFlat:startType('flat'),evLinks:startType('links'),evTree:startType('tree'),noNav:e=>{e&&e.preventDefault&&e.preventDefault();},qCount:String(s.queries.length),ltAll:lt==='all'?'on':'',ltFav:lt==='fav'?'on':'',ltSh:lt==='shared'?'on':'',ltAllStr:String(lt==='all'),ltFavStr:String(lt==='fav'),ltShStr:String(lt==='shared'),nAll:String(s.queries.length),nFav:String(s.queries.filter(q=>q.pinned).length),nSh:String(s.queries.filter(q=>q.owner!==ME).length),
      goAll:()=>set({listTab:'all'}),goFav:()=>set({listTab:'fav'}),goSh:()=>set({listTab:'shared'}),qCountLabel:qrows.length+(qrows.length===1?' query':' queries'),listEmpty:s.queries.length>0&&qrows.length===0&&!(!lq&&(lt==='fav'||lt==='shared')),/*EMPTAB*/favEmpty:s.queries.length>0&&!lq&&lt==='fav'&&qrows.length===0,shEmpty:s.queries.length>0&&!lq&&lt==='shared'&&qrows.length===0,listQ:s.listQ,onListQ:e=>set({listQ:e.target.value}),clearListQ:()=>set({listQ:''}),hasListQ:!!lq,
      lhName:lhdr('name'),lhOwner:lhdr('owner'),lhUpd:lhdr('updated'),
      newQuery:newQuery,toList:toList,
      title:Q?Q.name:'New query',isNew:isNew,isSaved:!isNew,pinCls:Q&&Q.pinned?'on':'',favLabel:Q&&Q.pinned?'Remove from favorites':'Add to favorites',pinStr:String(!!(Q&&Q.pinned)),pinQ:()=>{if(!Q)return;const qs=clone(cur().queries);const x=qs.find(y=>y.id===Q.id);x.pinned=!x.pinned;set({queries:qs});},
      ownerLine:Q?('Owned by '+PEOPLE[Q.owner][0]+' · Updated '+RELD(Q.updated).toLowerCase()):'Not saved yet',
      vtChip:(vt?vt.map(t=>TNP[t]).join(', '):''),vtOpen:s.dd==='vt',vtOpOpen:s.dd==='vtop',vtOpStr:String(s.dd==='vtop'),vtOpToggle:()=>set({dd:cur().dd==='vtop'?null:'vtop'}),vtStr:String(s.dd==='vt'),vtToggle:()=>set({dd:cur().dd==='vt'?null:'vt',ddQ:''}),vtText:vt==='ws'?'Workstreams':(vt==='wi'?'Work items':'Select query type'),vtCls:vt?'':'ph',vtWSmi:vt==='ws'?'mi on':'mi',vtWImi:vt==='wi'?'mi on':'mi',hasVt:!!vt,noVt:!vt,
      isResults:s.tab==='results',showRes:s.tab==='results'||split,splitMode:split,resPaneCls:split?'split':'',edCls:split?'ran':'',resReady:!!vt&&rValid>0,needClause:!!vt&&rValid===0,showTabCount:!!vt&&rValid>0,edStale:split&&JSON.stringify(edRun)!==JSON.stringify(d),runDis:!vt||validN===0||badN>0,runHint:!vt?'Choose a query type first':(validN===0?'Add at least one clause to run':'Run query'),closeRun:()=>set({edRun:null}),edRef:el=>{self._ed=el;},edStyle:split&&s.edH?'flex:0 0 '+s.edH+'px;max-height:none':'',splCls:s.splOn?'on':'',splDown:e=>{if(!self._ed)return;try{e.currentTarget.setPointerCapture(e.pointerId);}catch(x){}const fr=self._ed.closest('.frame');self._drag={y:e.clientY,h:self._ed.offsetHeight,lim:fr?fr.getBoundingClientRect().bottom-220:e.clientY+300};set({splOn:true});},splMove:e=>{const g=self._drag;if(!g)return;const y=Math.min(e.clientY,g.lim);const h=Math.max(120,g.h+(y-g.y));self.setState({edH:h});},splUp:e=>{if(!self._drag)return;self._drag=null;try{e.currentTarget.releasePointerCapture(e.pointerId);}catch(x){}self.setState({splOn:false});},splKey:e=>{if(e.key!=='ArrowUp'&&e.key!=='ArrowDown')return;e.preventDefault();const h=(cur().edH||(self._ed?self._ed.offsetHeight:300))+(e.key==='ArrowDown'?32:-32);self.setState({edH:Math.max(120,h)});},splReset:()=>self.setState({edH:null}),isEditor:s.tab==='editor',tabRes:s.tab==='results'?'on':'',tabEd:s.tab==='editor'?'on':'',tabResStr:String(s.tab==='results'),tabEdStr:String(s.tab==='editor'),
      goResults:()=>set(Object.assign({tab:'results'},close)),goEditor:()=>set(Object.assign({tab:'editor'},close)),runQuery:()=>{set(Object.assign({edRun:clone(cur().draft),limit:40,loadingMore:false,rq:''},close));},
      dirty:dirty,dirtyDot:isNew?false:dirty,canUpdate:dirty&&badN===0,updDis:!(dirty&&badN===0),saveDis:!(vt&&badN===0&&validN>0),
      save:()=>set({modal:'save',mName:'',mErr:'',target:null}),update:()=>{const b=cur();const qs=clone(b.queries);const x=qs.find(q=>q.id===b.qid);x.clauses=clone(b.draft.clauses);x.groups=clone(b.draft.groups);x.vt=b.draft.vt;x.x=pickX(b.draft);x.updated=0;self.setState({queries:qs,draft:b.draft});toast('Query updated');},
      leaveQuery:()=>{if((dirty&&(isNew?(validN>0):true))||IDN()){set(Object.assign({},close,{modal:'leave'}));return;}toList();},mLeave:s.modal==='leave',leaveMsg:IDN()?('You have '+dirtyN+' unsaved bulk-edited item'+(dirtyN>1?'s':'')+(dirty?' and unsaved changes to the query':'')+'. If you leave now, '+(dirtyN>1||dirty?'they':'it')+'’ll be lost.'):isNew?'This new query hasn’t been saved. If you leave now, its clauses will be lost.':'You have unsaved changes to “'+(Q?Q.name:'')+'”. If you leave now, they’ll be lost.',leaveCanSave:IDN()&&!dirty?true:isNew?(!!vt&&badN===0&&validN>0):badN===0,leaveCta:IDN()&&!dirty?'Save items & leave':isNew?'Save query':'Update & leave',confirmLeave:()=>{discardItems();const b=cur();if(b.leaveTo){const id=b.leaveTo;self.setState({leaveTo:null});openQuery(id,b.tab);return;}toList();},saveAndLeave:()=>{if(IDN()){saveItems();if(!dirty){const b0=cur();if(b0.leaveTo){const id=b0.leaveTo;self.setState({leaveTo:null,modal:null});openQuery(id,b0.tab);}else toList();return;}}const b=cur();if(!b.qid){set({modal:'save',mName:'',mErr:'',target:null,leaveAfter:true});return;}const qs=clone(b.queries);const x=qs.find(q=>q.id===b.qid);x.clauses=clone(b.draft.clauses);x.groups=clone(b.draft.groups);x.vt=b.draft.vt;x.x=pickX(b.draft);x.updated=0;self.setState({queries:qs,screen:'list',menu:null,qMenu:false,dd:null,modal:null});toast('Query updated');},
      qMenu:s.qMenu,qMenuStr:String(s.qMenu),toggleQMenu:()=>set(Object.assign({},close,{qMenu:!cur().qMenu})),
      saveAsQ:()=>set({qMenu:false,modal:'save',saveAs:true,mName:Q?Q.name+' (copy)':'',mErr:'',target:null}),saveTitle:s.saveAs?'Save as new query':'Save query',renameQ:()=>set({qMenu:false,modal:'rename',target:s.qid,mName:Q?Q.name:'',mErr:''}),deleteQ:()=>set({qMenu:false,modal:'delete',target:s.qid}),
      exportCsv:()=>{set({qMenu:false});toast('Exporting '+total+' results as CSV…');},exportXlsx:()=>{set({qMenu:false});toast('Exporting '+total+' results as Excel…');},
      exportDis:!vt||total===0,
      // editor
      qtFlat:d.qt==='flat',qtLinks:isLinksQ,qtTree:isTreeQ,qtText:QT[d.qt][0],qtOpen:s.dd==='qt',qtStr:String(s.dd==='qt'),qtToggle:()=>set({dd:cur().dd==='qt'?null:'qt'}),
      qtFlatMi:d.qt==='flat'?'mi qtmi on':'mi qtmi',qtLinksMi:isLinksQ?'mi qtmi on':'mi qtmi',qtTreeMi:isTreeQ?'mi qtmi on':'mi qtmi',pickFlat:pickQt('flat'),pickLinks:pickQt('links'),pickTree:pickQt('tree'),
      linkModes:[['all','Return all top-level items'],['with','Return only top-level items that have matching links'],['without','Return only top-level items that don’t have matching links']].map(m=>({label:m[1],on:d.linkMode===m[0],pick:()=>setD({linkMode:m[0]})})),
      linkAnyOn:!!d.linkAny,linkSelOn:!d.linkAny,pickLinkAny:()=>setD({linkAny:true}),pickLinkSel:()=>setD({linkAny:false}),linkSelMode:!d.linkAny,
      linkTypeOpts:compat.map(L=>({label:L.label,hint:L.hint,on:d.linkSel.indexOf(L.k)>-1,toggle:()=>{const a=cur().draft.linkSel.slice();const i=a.indexOf(L.k);if(i>-1)a.splice(i,1);else a.push(L.k);setD({linkSel:a});}})),
      noLinkTypes:false,linkTypesNote:'',
      treeTop:d.treeMatch==='top',treeLinked:d.treeMatch==='linked',pickTreeTop:()=>setD({treeMatch:'top'}),pickTreeLinked:()=>setD({treeMatch:'linked'}),
      pickWS:pickWS,pickWI:pickWI,grids:grids,
      vtWS:vt==='ws'?'on':'',vtWI:vt==='wi'?'on':'',vtWSStr:String(vt==='ws'),vtWIStr:String(vt==='wi'),
      confirmSwitch:()=>{const b=cur();self.setState({draft:Object.assign({},b.draft,{vt:b.target,clauses:[C('And','status','=','')],groups:[],linkSel:[]}),modal:null,csel:{},edRun:null});},
      switchLabel:s.target==='ws'?'Workstreams':'Work items',
      ddQ:s.ddQ,onDdQ:e=>set({ddQ:e.target.value}),modalDD:!!s.dd&&!!s.modal,closeDD:()=>set({dd:null}),anyDD:(!!s.dd&&!s.modal)||!!s.menu||s.qMenu||s.colsOpen,closeAll:()=>set(close),
      // results
      rq:s.rq,onRq:e=>set({rq:e.target.value,limit:40}),hasRq:!!rq,clearRq:()=>set({rq:''}),
      resultLabel:H?(H.nTop+' top-level · '+H.nL+' linked'):total+(total===1?' result':' results'),resultCount:String(total),
      hasSub:!!H,showSubBar:false,resultSub:H?(H.qt==='tree'?TORD.filter(t=>H.cnt[t]).map(t=>H.cnt[t]+' '+(H.cnt[t]===1?TN[t]:TNP[t]).toLowerCase()).join(' · '):(H.nTop+' top-level · '+H.nL+' linked')):'',
      isHRes:!!H,isFlatRes:!H,isTreeRes:!!H,hEmpty:!!H&&H.rows.length===0,
      expandAll:()=>set({coll:{}}),collapseAll:()=>{const c={};(H?H.rows:[]).forEach(r=>{if(r.kids)c[r.x.rid]=true;});set({coll:c});},hasKidsAny:!!H&&H.rows.some(r=>r.kids>0),resultsNote:(!isNew&&dirty)?'Showing results for your unsaved edits':'',hasNote:!isNew&&dirty,
      grid:grid,tableW:'min-width:'+tableW+'px;position:relative',headers:vt?shownKeys.map(hdr):[],rows:rows,...BMV,...EMV,...ASV,...BQV,toastUp:Object.keys(RSEL).length?'up':'',dpOpen:e=>{const nn=e.currentTarget.parentNode.querySelector('.dpN');try{nn.showPicker();}catch(_){nn.focus();nn.click();}},saveItems:saveItems,svDis:!dirtyN,svLbl:dirtyN?'Save items ('+dirtyN+')':'Save items',svTip:dirtyN?'Save '+dirtyN+' bulk-edited item'+(dirtyN>1?'s':''):'No bulk edits to save',bpOpen:!!BP,bpPosCls:Object.keys(RSEL).length?'up':'',bpRunning:!!BP&&BP.running,bpDone:!!BP&&!BP.running,bpIcoCls:BP&&BP.fail?'bpWarn':'bpOk',bpTitle:BP?(BP.running?BP.verb+' '+BP.noun+'…':BP.a+' finished'):'',bpMeta:BP?(BP.done+' of '+BP.total+' processed'):'',bpHasFail:!!BP&&BP.fail>0,bpFailLbl:BP?BP.fail+' failed':'',bpBarStyle:BP?'width:'+Math.round(BP.done/BP.total*100)+'%;'+(BP.fail?'background:linear-gradient(90deg,var(--brand,#0050FF),var(--brand,#0050FF))':''):'',bpClose:()=>{clearTimeout(self._bpH);self.setState({bp:null});},bv:bv,bm:bm,bo:bo,bk:bkk,ba:(()=>{const A=s.asg&&s.asg.a;return {Assignee:A==='Assignee'?'on':'',Reviewer1:A==='Reviewer 1'?'on':'',Reviewer2:A==='Reviewer 2'?'on':''};})(),bbHasMore:bbHasMore,bbIcons:avail.some(a=>BA_ICON.indexOf(a)>-1),bbMenu:!!s.bbMenu,bbMenuStr:String(!!s.bbMenu),bbMenuClose:()=>self.setState({bbMenu:false}),bbMenuToggle:e=>{e&&e.stopPropagation&&e.stopPropagation();self.setState({bbMenu:!cur().bbMenu});},bb:BB,bd:bd,bt:bt,bs:BS,bbEN:SELT.indexOf('en')>-1,bbWS:SELT.indexOf('ws')>-1,bbWI:SELT.indexOf('wi')>-1,bbDL:SELT.indexOf('dl')>-1,bbMX:false,bbMxEmpty:false,bbMulti:SELT.length>1,bbMultiCls:SELT.length>1?'multi':'',bbGC:{EN:String(ofT('en').length),WS:String(ofT('ws').length),WI:String(ofT('wi').length),DL:String(ofT('dl').length)},bbGN:{EN:selCnt('en'),WS:selCnt('ws'),WI:selCnt('wi'),DL:selCnt('dl')},navQ:e=>{if(e&&e.preventDefault)e.preventDefault();const bk=typeof document!=='undefined'&&document.querySelector('[aria-label="Back to queries"]');if(bk)bk.click();else toList();},hasRsel:Object.keys(RSEL).length>0&&s.screen==='query'&&s.tab==='results',rselN:String(Object.keys(RSEL).length),rselLabel:selLbl,
      rselAll:()=>{const n={};rowIds.forEach(id=>n[id]=true);self.setState({rsel:n});},rselClear:()=>self.setState({rsel:{},rAnchor:null,rCursor:null}),
      rselAllLabel:'Select all '+rowIds.length,bbAll:Object.keys(RSEL).length>=rowIds.length&&rowIds.length>0,bbChkCls:Object.keys(RSEL).length>=rowIds.length?'all':'some',bbChkLabel:Object.keys(RSEL).length>=rowIds.length?'Deselect all':'Select all '+rowIds.length,bbChkToggle:()=>{if(Object.keys(cur().rsel||RSEL).length>=rowIds.length)self.setState({rsel:{},rAnchor:null});else{const n={};rowIds.forEach(id=>n[id]=true);self.setState({rsel:n});}},bbSoon:()=>toast('Bulk action — we’ll define this next'),rselNotAll:Object.keys(RSEL).length<rowIds.length,
      resizing:!!s.rzk,guide:guide,
      rEmpty:!!vt&&rValid>0&&(H?H.rows.length===0:total===0),rNotEmpty:total>0,more:total>s.limit,done:total>0&&total<=s.limit,loadedLabel:'Showing '+Math.min(s.limit,total)+' of '+total,endLabel:'End of results · '+total,
      onScroll:e=>{const el=e.currentTarget;const b=cur();if(el.scrollTop+el.clientHeight>el.scrollHeight-120&&b.limit<total&&!b.loadingMore){set({loadingMore:true});clearTimeout(self._lm);self._lm=setTimeout(()=>{self.setState({limit:self.S().limit+40,loadingMore:false});},2000);}},loadMore:()=>set({limit:cur().limit+40}),loadingMore:!H&&!!s.loadingMore&&total>s.limit,shimRows:[0,1,2,3,4].map(r=>({cells:[0].concat(shownKeys.map((k,j)=>j+1)).map(j=>({w:'width:'+[62,48,70,40,56,66,44,58][(j+r*3)%8]+'%'})).concat([{w:'width:0'}])})),
      colsOpen:s.colsOpen,colsOpenStr:String(s.colsOpen),toggleCols:()=>set(Object.assign({},close,{colsOpen:!cur().colsOpen})),colsQ:s.colsQ,onColsQ:e=>set({colsQ:e.target.value}),
      visOpts:visOpts,hidOpts:hidOpts,hasVis:visOpts.length>0,hasHid:hidOpts.length>0,visLabel:'Shown · '+visOpts.length,hidLabel:'Hidden · '+hidOpts.length,colsEmpty:!visOpts.length&&!hidOpts.length,
      colsLabel:vcols.length+' of '+ord.length+' shown',primaryLabel:vt?COLMAP2[primary][1]:'',showAllCols:()=>{const c2=colsCopy();c2[CK]=ord.slice();set({cols:c2});},hideAllCols:()=>{const c2=colsCopy();c2[CK]=['title'];set({cols:c2});},resetCols:()=>{const c2=colsCopy();c2[CK]=defC();set({cols:c2});},
      widthsChanged:Object.keys(s.w).length>0,resetWidths:()=>set({w:{}}),
      hqFlat:d.qt==='flat',hqLinks:d.qt==='links',hqTree:d.qt==='tree',qswOpen:s.dd==='qsw',qswStr:String(s.dd==='qsw'),qswToggle:()=>set(Object.assign({},close,{dd:cur().dd==='qsw'?null:'qsw'})),
      favQs:s.queries.filter(q=>q.pinned).map(q=>({qFlat:((q.x&&q.x.qt)||'flat')==='flat',qLinks:(q.x&&q.x.qt)==='links',qTree:(q.x&&q.x.qt)==='tree',name:q.name,cls:q.id===s.qid?'mi on':'mi',open:()=>{const b=cur();if(q.id===b.qid){set({dd:null});return;}if(dirty||IDN()){set(Object.assign({},close,{modal:'leave',leaveTo:q.id}));return;}openQuery(q.id,b.tab);}})),
      noFavs:!s.queries.some(q=>q.pinned),qswAll:()=>{set({dd:null});if(dirty||IDN()){set(Object.assign({},close,{modal:'leave',leaveTo:null}));return;}toList();},
      hasTip:!!s.tip,tipText:s.tip?s.tip.t:'',hasTipKbd:!!(s.tip&&s.tip.k),tipKbd:s.tip&&s.tip.k||'',tipStyle:s.tip?('left:'+s.tip.x+'px;top:'+s.tip.y+'px'):'',tipPlace:s.tip?s.tip.p:'',
      hideTip:()=>{clearTimeout(self._tipT);if(cur().tip)self.setState({tip:null});},
      onTipOver:e=>{let el=e.target,found=null,txt='';for(let n=0;el&&n<5;n++,el=el.parentElement){if(el.getAttribute&&el.getAttribute('data-tip')){found=el;txt=el.getAttribute('data-tip');break;}
          if(el.nodeType===1){const cs=getComputedStyle(el);if(cs.textOverflow==='ellipsis'&&el.scrollWidth>el.clientWidth+1){found=el;txt=(el.textContent||'').trim();break;}}}
        if(!found||!txt){return;}if(self._tipEl===found)return;self._tipEl=found;clearTimeout(self._tipT);
        self._tipT=setTimeout(()=>{if(self._tipEl!==found)return;const r=found.getBoundingClientRect();if(found.closest&&found.closest('.sideG.col')){self.setState({tip:{k:found.getAttribute('data-kbd')||'',t:txt,x:Math.round(r.right+10),y:Math.round(r.top+r.height/2),p:'right'}});return;}const below=r.top<44;self.setState({tip:{k:found.getAttribute('data-kbd')||'',t:txt,x:Math.round(Math.min(Math.max(r.left+r.width/2,120),window.innerWidth-120)),y:Math.round(below?r.bottom+8:r.top-8),p:below?'below':'above'}});},350);},
      onTipOut:e=>{const to=e.relatedTarget;if(self._tipEl&&to&&self._tipEl.contains(to))return;self._tipEl=null;clearTimeout(self._tipT);if(cur().tip)self.setState({tip:null});},
      // sharing
      copyUrl:()=>{set({qMenu:false});toast('Query URL copied to clipboard');},
      openShare:()=>set({qMenu:false,shareLast:null,modal:CFG.shareVar==='b'?'share2':'share',shareSel:[],shareQ:'',shareErr:'',shareVia:{app:true,mail:true},sharePerm:{},shareGa:'restricted',notify:true,shareMsg:''}),
      mShare:s.modal==='share',mShare2:s.modal==='share2',shareName:Q?Q.name:'',shareQ:s.shareQ||'',onShareQ:e=>set({shareQ:e.target.value,dd:'share'}),onTokKey:e=>{if(e.key==='Backspace'&&!e.target.value){const b=cur();const cs=b.shareSel||[];if(cs.length)set({shareSel:cs.slice(0,-1)});}},shareFocus:()=>{if(cur().dd!=='share')set({dd:'share'});},
      shqRef:el=>{self._shq=el;},preventBlur:e=>e.preventDefault(),shareOpen:s.dd==='share'&&SV!=='a1',inlineOpen:SV==='a1'&&!!(s.shareQ||'').trim(),notInline:!(SV==='a1'&&!!(s.shareQ||'').trim()),svA:SV==='a'||SV==='b',sv1:SV==='a1',sv2:SV==='a2',sv3:SV==='a3',notSv2:SV!=='a2',shareDone:()=>set({dd:null,shareQ:''}),shareSelN:shSel.length+(shSel.length===1?' selected':' selected'),shareCands:shareCands,shareNoCands:shareCands.length===0,
      shareRows:shareRows,hasShareSel:shSel.length>0,noShareSel:shSel.length===0,shareSelLabel:shSel.length+' selected '+(shSel.length===1?'person/squad':'people/squads'),
      shareOwner:Object.assign(ent('p:'+(Q?Q.owner:ME)),{}),
      viaApp:!!via.app,viaMail:!!via.mail,togApp:()=>{const v=Object.assign({},cur().shareVia||{app:true,mail:true});v.app=!v.app;set({shareVia:v,shareErr:''});},togMail:()=>{const v=Object.assign({},cur().shareVia||{app:true,mail:true});v.mail=!v.mail;set({shareVia:v,shareErr:''});},
      notifyOn:s.notify!==false,togNotify:()=>set({notify:cur().notify===false}),shareMsg:s.shareMsg||'',onShareMsg:e=>set({shareMsg:e.target.value}),
      gaOrg:ga==='org',gaRestricted:ga!=='org',gaCls:ga==='org'?'org':'',gaLabel:ga==='org'?'Everyone at Wipfli':'Only people added',gaSub:ga==='org'?'Anyone at Wipfli with the link can view':'Only people and squads added above can open it',
      gaOpen:s.dd==='ga',gaStr:String(s.dd==='ga'),gaToggle:()=>set({dd:cur().dd==='ga'?null:'ga'}),gaRMi:ga!=='org'?'mi on':'mi',gaOMi:ga==='org'?'mi on':'mi',pickGaR:()=>set({shareGa:'restricted',dd:null}),pickGaO:()=>set({shareGa:'org',dd:null}),
      hasShareErr:!!s.shareErr&&s.shareErrK!=='who',hasWhoErr:!!s.shareErr&&s.shareErrK==='who',tokErrCls:s.shareErr&&s.shareErrK==='who'?'err':'',shareErr:s.shareErr||'',
      confirmShare:()=>{const b=cur();const sel=b.shareSel||[];const v=b.shareVia||{app:true,mail:true};const needVia=b.modal==='share'||b.notify!==false;
        if(!sel.length&&!(b.modal==='share2'&&(b.shareGa||'restricted')==='org')){set({shareErr:'Add at least one person or squad',shareErrK:'who'});return;}
        if(needVia&&!v.app&&!v.mail){set({shareErr:'Choose at least one way to share',shareErrK:'via'});return;}
        set({modal:null,dd:null});toast(sel.length?'Shared with '+sel.length+(sel.length===1?' person/squad':' people/squads'):'Link access updated');},
      // modals
      mSave:s.modal==='save',mRename:s.modal==='rename',mDelete:s.modal==='delete',mSwitch:s.modal==='switch',mName:s.mName,mErr:s.mErr,hasErr:!!s.mErr,
      onMName:e=>set({mName:e.target.value,mErr:''}),mNameLen:(s.mName||'').length+'/80',confirmSave:confirmSave,confirmDelete:confirmDelete,closeModal:()=>set({modal:null,mErr:'',leaveAfter:false,saveAs:false,dd:null}),
      delName:tq?tq.name:'',modalTitle:s.modal==='save'?'Save query':'Rename query',modalCta:s.modal==='save'?'Save query':'Rename',
      toast:s.toast,hasToast:!!s.toast,navCount:'10'
    };
  }
}


return Component;
}
