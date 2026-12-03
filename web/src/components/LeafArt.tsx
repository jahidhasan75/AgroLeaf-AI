// Illustrated leaf placeholders. Round 1 uses drawings, not dataset photos.
export type LeafKind = 'blast' | 'brownspot' | 'blight' | 'healthy' | 'blurry' | 'banana'

export default function LeafArt({ kind, className = '' }: { kind: LeafKind; className?: string }) {
  if (kind === 'banana') {
    return (
      <svg viewBox="0 0 200 140" className={className} role="img" aria-label="Wide non-rice leaf">
        <rect width="200" height="140" fill="#eef5e6" />
        <path d="M20 110 C60 20 150 10 185 30 C160 90 90 125 20 110Z" fill="#5fa83a" />
        <path d="M22 108 C80 80 140 50 183 31" stroke="#3d7a22" strokeWidth="3" fill="none" />
        {[40, 70, 100, 130, 160].map((x) => (
          <path key={x} d={`M${x} ${110 - (x - 20) * 0.5} l${-8} ${-30}`} stroke="#4b8f2c" strokeWidth="1.5" />
        ))}
      </svg>
    )
  }
  const spots: Record<string, { cx: number; cy: number; rx: number; ry: number; fill: string; stroke?: string }[]> = {
    blast: [
      { cx: 70, cy: 68, rx: 14, ry: 5, fill: '#e8e1c8', stroke: '#7a4a1f' },
      { cx: 120, cy: 63, rx: 11, ry: 4, fill: '#e8e1c8', stroke: '#7a4a1f' },
      { cx: 155, cy: 60, rx: 8, ry: 3, fill: '#e8e1c8', stroke: '#7a4a1f' },
    ],
    brownspot: [
      { cx: 60, cy: 70, rx: 4, ry: 3, fill: '#7a4a1f' }, { cx: 85, cy: 66, rx: 3, ry: 2.5, fill: '#8b5523' },
      { cx: 110, cy: 64, rx: 4, ry: 3, fill: '#7a4a1f' }, { cx: 135, cy: 62, rx: 3, ry: 2, fill: '#8b5523' },
      { cx: 150, cy: 58, rx: 3, ry: 2.5, fill: '#7a4a1f' },
    ],
    blight: [], healthy: [], blurry: [
      { cx: 70, cy: 68, rx: 14, ry: 5, fill: '#e8e1c8', stroke: '#7a4a1f' },
    ],
  }
  return (
    <svg viewBox="0 0 200 140" className={className} role="img" aria-label={`Rice leaf illustration: ${kind}`}>
      <rect width="200" height="140" fill="#eef5e6" />
      <g style={kind === 'blurry' ? { filter: 'blur(4px)' } : undefined}>
        <path d="M10 80 C60 62 140 52 192 40 C150 62 70 80 10 84Z" fill="#4d9a2e" />
        {kind === 'blight' && <path d="M120 58 C150 50 175 44 192 40 C175 50 150 60 122 66Z" fill="#d9c37a" />}
        <path d="M12 82 C80 68 150 54 190 41" stroke="#357020" strokeWidth="1.5" fill="none" />
        {spots[kind].map((s, i) => (
          <ellipse key={i} {...s} strokeWidth={1.5} transform={`rotate(-8 ${s.cx} ${s.cy})`} />
        ))}
      </g>
    </svg>
  )
}
