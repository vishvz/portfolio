import { ImageResponse } from 'next/og';

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = 'image/png';

// Same colors as app/globals.css (CSS variables don't reach ImageResponse).
const bg = '#0B0D10';
const fg = '#EDEDED';
const fg2 = '#A1A1A6';
const muted = '#8A8A90';
const accent = '#C7B9A6';
const line = '#2A2D35';

/** One share-card layout for every route: eyebrow, title, subtitle, and an optional stat row. */
export function ogImage({
  eyebrow,
  title,
  subtitle,
  stats = [],
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  stats?: { value: string; label: string }[];
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: bg,
          padding: '72px 80px',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 24, color: accent, letterSpacing: 2, textTransform: 'uppercase' }}>
            {eyebrow}
          </div>
          <div
            style={{
              fontSize: title.length > 40 ? 64 : 84,
              fontWeight: 700,
              color: fg,
              letterSpacing: -2,
              lineHeight: 1.05,
              marginTop: 24,
            }}
          >
            {title}
          </div>
          {subtitle && <div style={{ fontSize: 36, color: fg2, marginTop: 16, lineHeight: 1.3 }}>{subtitle}</div>}
        </div>

        {stats.length > 0 && (
          <div style={{ display: 'flex', borderTop: `2px solid ${line}`, paddingTop: 32 }}>
            {stats.map((item) => (
              <div key={item.label} style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                {/* lineHeight 1: the arrow glyph comes from a fallback font with a taller line box */}
                <div style={{ fontSize: 48, color: fg, lineHeight: 1, height: 52 }}>{item.value}</div>
                <div style={{ fontSize: 22, color: muted, marginTop: 6 }}>{item.label}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    ),
    ogSize
  );
}
