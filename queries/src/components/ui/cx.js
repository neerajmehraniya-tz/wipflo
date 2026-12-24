/** Joins class names, skipping falsy values. */
export const cx = (...a) => a.filter(Boolean).join(' ');
