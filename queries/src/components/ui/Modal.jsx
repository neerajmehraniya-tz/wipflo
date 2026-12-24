import { cx } from './cx.js';
import { IconClose } from '../icons';

/**
 * Centred modal on a scrim: header (title + close), body, optional footer.
 * Footer follows Wipflo copy: "Hang on a sec.." + "Let's Go!" / action label,
 * or "Never Mind" + "Yes, Delete" for destructive actions.
 */
export default function Modal({
  title, titleId, onClose, closeLabel = 'Close', footer, children,
  className, bodyClassName, footerClassName,
  backdropProps, modalProps, bodyProps, footerProps, headerProps,
}) {
  return (
    <div className="mback" {...backdropProps}>
      <div className={cx('modal', className)} {...modalProps}>
        <div className="mhd" {...headerProps}>
          <h2 id={titleId}>{title}</h2>
          {onClose && (
            <button className="ib mx" aria-label={closeLabel} onClick={onClose}>
              <IconClose />
            </button>
          )}
        </div>
        <div className={cx('mb', bodyClassName)} {...bodyProps}>{children}</div>
        {footer && <div className={cx('ft', footerClassName)} {...footerProps}>{footer}</div>}
      </div>
    </div>
  );
}
