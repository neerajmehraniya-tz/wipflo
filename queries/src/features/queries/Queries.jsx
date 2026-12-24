import QueriesPage from './QueriesPage.jsx';
import { useQueriesPage } from './useQueriesPage.js';
import './styles/index.js';

/** The Queries module, started in a preset state. */
export default function Queries({ preset }) {
  const vm = useQueriesPage(preset);
  return <QueriesPage vm={vm} />;
}
