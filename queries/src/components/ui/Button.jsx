import { cx } from './cx.js';

/**
 * Text button. Variants: "secondary" (default), "primary", "danger".
 * Size "sm" for compact rows. Extra classes and any <button> props pass through.
 */
export default function Button({ variant = 'secondary', size, className, children, ...rest }) {
  return (
    <button
      className={cx('btn', variant === 'primary' && 'pri', variant === 'danger' && 'danger', size === 'sm' && 'sm', className)}
      {...rest}
    >
      {children}
    </button>
  );
}
