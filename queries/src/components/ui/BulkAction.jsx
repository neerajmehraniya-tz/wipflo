import { cx } from './cx.js';

/**
 * One action in the dark bulk bar. Labelled by default; `iconOnly` for Duplicate/Delete/Remove.
 * `order` keeps actions in Engagement → Workstream → Work item → Deliverable order.
 */
export default function BulkAction({ icon, label, iconOnly, order, tip, className, wrapClassName = 'bbW', ...rest }) {
  return (
    <span className={wrapClassName} style={order != null ? { order } : undefined} data-tip={tip}>
      <button className={cx('bbBtn', iconOnly && 'ico', className)} aria-label={iconOnly ? label : undefined} {...rest}>
        {icon}
        {!iconOnly && <span>{label}</span>}
      </button>
    </span>
  );
}
