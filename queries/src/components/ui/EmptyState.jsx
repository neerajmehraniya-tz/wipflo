import { cx } from './cx.js';

/**
 * Empty state: V4 isometric line illustration, title, one or two lines, up to two actions (primary last).
 * The illustration animates on hover (and never with reduced motion).
 */
export default function EmptyState({ illustration, title, description, actions, className }) {
  return (
    <div className={cx('esX hv', className)}>
      <div className="esI isoW">{illustration}</div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      {actions && <div className="esA">{actions}</div>}
    </div>
  );
}
