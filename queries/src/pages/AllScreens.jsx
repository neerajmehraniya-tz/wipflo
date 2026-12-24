import { Link } from 'react-router-dom';
import { ROUTES } from '../routes.js';
import { PageFooter } from '../components/ui';
import './pages.css';

/** Directory of every preset screen, grouped by section. */
export default function AllScreens() {
  const sections = {};
  ROUTES.forEach((r) => { (sections[r.section] = sections[r.section] || []).push(r); });
  return (
    <div className="pg">
      <header className="pgH">
        <img src="assets/wipflo-logo.svg" alt="Wipflo" height="28" />
        <div>
          <h1>Queries prototype · all screens</h1>
          <p>Every screen is interactive. <Link to="/">Start from the beginning →</Link> · <Link to="/components">Components</Link> · <a href="empty-states/">Empty states across modules</a></p>
        </div>
      </header>
      <main className="pgM">
        {Object.entries(sections).map(([name, items]) => (
          <section key={name} className="pgS">
            <h2>{name}</h2>
            <ul>
              {items.map((r) => (
                <li key={r.path}><Link to={r.path}><span>{r.title}</span><code>{r.path}</code></Link></li>
              ))}
            </ul>
          </section>
        ))}
      </main>
      <PageFooter className="pgF" />
    </div>
  );
}
