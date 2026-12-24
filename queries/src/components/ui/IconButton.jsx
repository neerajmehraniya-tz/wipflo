import { cx } from './cx.js';

/** Square icon-only button. Always give it an aria-label (and data-tip for the tooltip). */
export default function IconButton({ className, children, ...rest }) {
  return (
    <button className={cx('ib', className)} {...rest}>
      {children}
    </button>
  );
}
