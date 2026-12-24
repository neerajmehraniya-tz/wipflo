# Wipflo · Queries (React)

The Wipflo Queries prototype as a React app (Vite + React 18), built from the "Queries final" designs.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
```

## Publish on GitHub Pages

**Option A, automatic:** push this folder to a repo's `main` branch, then in *Settings → Pages* set **Source: GitHub Actions**. `.github/workflows/deploy.yml` builds and deploys on every push.

**Option B, no build:** the zip also has a ready-made build in `dist/`. Publish the contents of `dist/` as-is (any branch or folder).

The build uses relative paths, so it works at `user.github.io/` or `user.github.io/<repo>/`.

## URLs

Routing uses the hash, so links work on GitHub Pages without server rules.

- `#/` opens Queries with no queries yet. Create one and the sample queries load.
- `#/all-screens` lists every preset screen.
- `#/components` shows the reusable components.
- `empty-states/` is the empty-state sheet for all modules.
- Presets, e.g. `#/new-query`, `#/query/results-tree`, `#/bulk-actions/assign`, `#/bulk-actions/assign-from-menu`, `#/navigation/collapsed`, `#/administration`. Full list in `src/routes.js`.

## Structure

```
src/
  App.jsx                      routes (one per preset screen)
  routes.js                    path, title, section and starting state for each screen
  components/
    ui/                        reusable building blocks
      Button, IconButton, Modal, BulkAction, EmptyState,
      PageFooter, StatusChip, Avatar, Spinner
    icons/                     58 icon components (Phosphor-based), e.g. <IconComplete />
    illustrations/             V4 isometric illustrations for empty states
  features/queries/
    Queries.jsx                entry: <Queries preset={…} />
    useQueriesPage.js          hook returning the page view-model
    logic.js                   prototype behaviour and sample data
    QueriesPage.jsx            page shell (nav, frame, footer, overlays)
    sections/                  SideNav, QueryListView, QueryHeader, QueryEditor,
                               ResultsPane, ColumnsPanel, BulkBar, BulkBarOverflow,
                               AssignmentPopover, BulkConfirmModal, EditModal,
                               ProcessingModal, Save/Rename/Delete/Leave modals,
                               ShareModal, ShareModalCompact
    styles/                    page styles, split into small files
  pages/                       AllScreens, ComponentGallery
  lib/dc.js                    small helpers (useLogic, style parsing)
```

### How it fits together

`useQueriesPage(preset)` runs the prototype logic and returns a view-model `vm`: values, lists and event handlers. Each section is a plain function component that reads from `vm`:

```jsx
const vm = useQueriesPage({ screen: 'query', qid: 'Q9', tab: 'results' });
return <QueriesPage vm={vm} />;
```

The UI components are independent of the Queries logic and can be used anywhere:

```jsx
import { Button, Modal, EmptyState, StatusChip } from './components/ui';
import { QueriesIllustration } from './components/illustrations';

<EmptyState
  illustration={<QueriesIllustration />}
  title="No queries yet"
  description="Build a query to find engagements, workstreams, work items and deliverables by any field."
  actions={<Button variant="primary">New query</Button>}
/>
```

Fonts load from Google Fonts (Montserrat).
