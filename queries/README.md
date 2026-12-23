# Wipflo · Queries prototype

Interactive prototype of the Wipflo Queries module (Taazaa Design for WIPFLI). Plain HTML, CSS and JS, no build step.

- `/` opens Queries with no queries yet. Create one and the sample queries load.
- `/all-screens/` lists every preset screen.
- Each URL below opens the prototype in that state; everything stays clickable.

### Queries list

- `/` · Queries
- `/favorites` · Favorites — no favorite queries yet
- `/shared-with-me` · Shared with me — nothing shared yet

### Build a query

- `/new-query` · New query
- `/new-query/choose-type` · New query — choose type
- `/new-query/add-clauses` · New query — clauses & values
- `/new-query/group-clauses` · New query — group clauses
- `/new-query/save` · New query — save
- `/query/editor` · Query editor — run in place
- `/query/tree-editor` · Tree query — item types
- `/query/direct-links-editor` · Direct links query — editor

### Results & query actions

- `/query/results` · Results — flat list
- `/query/results-mixed` · Results — engagements and deliverables
- `/query/results-tree` · Results — tree
- `/query/results-direct-links` · Results — direct links
- `/query/switch-favorites` · Switch favorite queries
- `/query/switch-favorites-empty` · Switch favorites — none yet
- `/query/menu` · Query menu
- `/query/share` · Share query
- `/query/rename` · Rename query

### Bulk actions

- `/bulk-actions/quick-info` · Quick-info column
- `/bulk-actions/select` · Row selection and bulk bar
- `/bulk-actions/complete` · Mark as Complete
- `/bulk-actions/hold` · Put WS on Hold
- `/bulk-actions/snooze` · Snooze work items
- `/bulk-actions/extend` · Extend deliverables
- `/bulk-actions/delete` · Delete workstreams
- `/bulk-actions/edit` · Edit — add fields
- `/bulk-actions/edit-mixed` · Edit — mixed selection
- `/bulk-actions/link-ws` · Link WS
- `/bulk-actions/assign` · Assign — people, roles & squads
- `/bulk-actions/assign-squad` · Assign — squad members
- `/bulk-actions/assign-role` · Assign — empty role
- `/bulk-actions/assign-from-menu` · Assign from the overflow menu
- `/bulk-actions/processing` · Processing — in progress
- `/bulk-actions/processing-done` · Processing — finished

### Navigation

- `/navigation` · Navigation — expanded
- `/navigation/collapsed` · Navigation — collapsed
- `/navigation/account-menu` · Navigation — account menu
- `/navigation/gear-menu` · Navigation — gear menu
- `/administration` · Administration
- `/administration/collapsed` · Administration — collapsed
- `/my-account` · My Account
- `/my-account/collapsed` · My Account — collapsed

### Empty states across modules (V4 isometric)

- `/empty-states` · Empty states across modules

## Files

- `js/runtime.js` rendering runtime · `js/template-NN.js` UI template in parts · `js/logic.js` behaviour and sample data · `js/boot.js` start-up
- `css/styles-NN.css` app styles in parts · `assets/` logos

Publish the folder contents at the root of your Pages branch. `.nojekyll` is included.
