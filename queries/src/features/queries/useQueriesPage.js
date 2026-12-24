import { useLogic } from '../../lib/dc.js';
import { createQueriesLogic } from './logic.js';

/** View-model for the Queries page. `preset` sets the starting state (screen, query, selection, open modal…). */
export function useQueriesPage(preset) {
  return useLogic(createQueriesLogic, preset || {});
}
