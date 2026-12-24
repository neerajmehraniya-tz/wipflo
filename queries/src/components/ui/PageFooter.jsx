import { cx } from './cx.js';

/** Strip centred under the content area: Wipfli logo, rights and version. */
export default function PageFooter({ className, logoSrc = 'assets/wipfli-logo.svg', version = '7.1.0', year = 2027 }) {
  return (
    <footer className={cx(className)}>
      <img src={logoSrc} alt="Wipfli" width="68" height="22" />
      <span>{`All Rights Reserved ${year}. Version: ${version}`}</span>
    </footer>
  );
}
