import { Link } from 'react-router-dom';
import { Avatar, BulkAction, Button, EmptyState, IconButton, Modal, PageFooter, Spinner, StatusChip } from '../components/ui';
import * as Icons from '../components/icons';
import { FavoritesIllustration, QueriesIllustration, SharedIllustration } from '../components/illustrations';
import '../features/queries/styles/index.js';
import './pages.css';

const STATUSES = [['waiting', 'Waiting'], ['ready', 'Ready'], ['notstarted', 'Not Started'], ['working', 'Working'], ['toreview', 'To Review'], ['rework', 'Rework'], ['hold', 'Hold'], ['done', 'Done/Accepted']];

/** Reusable building blocks of the Queries prototype, with how to use them. */
export default function ComponentGallery() {
  const { IconComplete, IconHold, IconEdit2, IconAssignee, IconDelete, IconClose, IconSearch } = Icons;
  return (
    <div className="pg thm">
      <header className="pgH">
        <img src="assets/wipflo-logo.svg" alt="Wipflo" height="28" />
        <div>
          <h1>Components</h1>
          <p>Reusable pieces from <code>src/components</code>. <Link to="/">Open the prototype →</Link> · <Link to="/all-screens">All screens</Link></p>
        </div>
      </header>
      <div className="gal">
        <section className="galC"><h2>Button</h2><p><code>{'<Button variant="primary|secondary|danger" size="sm">'}</code></p>
          <div className="galRow"><Button>Hang on a sec..</Button><Button variant="primary">Let’s Go!</Button><Button variant="danger">Yes, Delete</Button><Button size="sm">Small</Button><Button variant="primary" disabled>Disabled</Button></div></section>
        <section className="galC"><h2>IconButton</h2><p><code>{'<IconButton aria-label="Close">'}</code></p>
          <div className="galRow"><IconButton aria-label="Close"><IconClose /></IconButton><IconButton aria-label="Search"><IconSearch /></IconButton></div></section>
        <section className="galC"><h2>StatusChip</h2><p><code>{'<StatusChip status="working">Working</StatusChip>'}</code> · Wipflo status palette</p>
          <div className="galRow">{STATUSES.map(([k, l]) => <StatusChip key={k} status={k}>{l}</StatusChip>)}</div></section>
        <section className="galC"><h2>Avatar</h2><p><code>{'<Avatar initials="MN" bg="#0036B3" fg="#fff" />'}</code></p>
          <div className="galRow"><Avatar initials="MN" bg="#0036B3" fg="#fff" /><Avatar initials="KS" /><Avatar initials="OB" bg="#E8F7D9" fg="#3B6B0A" size={32} /></div></section>
        <section className="galC"><h2>BulkAction</h2><p><code>{'<BulkAction icon={<IconComplete />} label="Complete" />'}</code> · inside the dark bulk bar</p>
          <div className="galBar"><div className="bulkBar" style={{ animation: 'none' }}><div className="bbActs">
            <BulkAction icon={<IconAssignee />} label="Assignee" /><BulkAction icon={<IconComplete />} label="Complete" /><BulkAction icon={<IconEdit2 />} label="Edit" /><BulkAction icon={<IconHold />} label="Hold" disabled /><BulkAction icon={<IconDelete />} label="Delete" iconOnly className="danger" />
          </div></div></div></section>
        <section className="galC"><h2>EmptyState</h2><p><code>{'<EmptyState illustration={<QueriesIllustration />} title description actions />'}</code> · V4 isometric line, animates on hover</p>
          <div className="galRow" style={{ alignItems: 'stretch' }}>
            <div style={{ flex: 1, display: 'flex' }}><EmptyState illustration={<QueriesIllustration />} title="No queries yet" description="Build a query to find engagements, workstreams, work items and deliverables by any field." actions={<Button variant="primary">New query</Button>} /></div>
            <div style={{ flex: 1, display: 'flex' }}><EmptyState illustration={<FavoritesIllustration />} title="No favorite queries yet" description="Star a query to keep it here and reach it from any query." actions={<Button>View all queries</Button>} /></div>
            <div style={{ flex: 1, display: 'flex' }}><EmptyState illustration={<SharedIllustration />} title="Nothing shared with you yet" description="When a teammate shares a query with you, it shows up here." /></div>
          </div></section>
        <section className="galC"><h2>Modal</h2><p><code>{'<Modal title onClose footer>…</Modal>'}</code></p>
          <div className="galStage"><Modal title="Delete query?" onClose={() => {}} footer={<><Button>Never Mind</Button><Button variant="danger">Yes, Delete</Button></>}><p>“My open work items” will be deleted for everyone it’s shared with.</p></Modal></div></section>
        <section className="galC"><h2>Spinner</h2><div className="galRow"><Spinner /><span style={{ fontSize: 13 }}>Processing items 26 - 37 of 37</span></div></section>
        <section className="galC"><h2>PageFooter</h2><PageFooter className="pgF" /></section>
        <section className="galC"><h2>Icons</h2><p><code>{"import { IconComplete } from './components/icons'"}</code></p>
          <div className="galIcons">{Object.entries(Icons).map(([n, I]) => <div key={n}><I /><span>{n}</span></div>)}</div></section>
      </div>
    </div>
  );
}
