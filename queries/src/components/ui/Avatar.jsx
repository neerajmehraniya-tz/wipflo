/** Initials avatar. Pass the person's colours from their profile. */
export default function Avatar({ initials, bg = '#EAF0FF', fg = '#0040CC', size = 24 }) {
  return (
    <span style={{ width: size, height: size, borderRadius: '50%', background: bg, color: fg, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: Math.round(size * 0.42), fontWeight: 600, flex: 'none' }}>
      {initials}
    </span>
  );
}
