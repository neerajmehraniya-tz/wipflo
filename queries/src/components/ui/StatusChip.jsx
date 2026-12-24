const PALETTE = {
  waiting: ['#FFF8E6', '#966B00', '#FFB703'], setup: ['#FFF8E6', '#966B00', '#FFB703'], external: ['#FFF8E6', '#966B00', '#FFB703'],
  ready: ['#E8E8E8', '#181919', '#181919'], notstarted: ['#F6F7F8', '#68727E', '#A9B0B8'],
  working: ['#E6F8FF', '#0079A3', '#00BDFF'], active: ['#E6F8FF', '#0079A3', '#00BDFF'],
  toreview: ['#F7E6FF', '#A400F2', '#AD00FF'], rework: ['#F6ECE6', '#A33C00', '#A33C00'],
  hold: ['#FFEEE8', '#CE3300', '#FF5017'], snooze: ['#FFEEE8', '#CE3300', '#FF5017'],
  done: ['#E6F5F0', '#007D54', '#009966'], complete: ['#E6F5F0', '#007D54', '#009966'],
};
export const STATUS_KEYS = Object.keys(PALETTE);

/** Status pill in the Wipflo palette: tinted fill, coloured label, 6px dot. */
export default function StatusChip({ status = 'notstarted', children }) {
  const [bg, fg, dot] = PALETTE[status] || PALETTE.notstarted;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, height: 22, padding: '0 8px', borderRadius: 6, background: bg, color: fg, fontSize: 13, fontWeight: 500, whiteSpace: 'nowrap' }}>
      <i style={{ width: 6, height: 6, borderRadius: '50%', background: dot }} />
      {children}
    </span>
  );
}
