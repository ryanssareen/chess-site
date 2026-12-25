import { EvalBar } from 'chess-site'

// EvalBar is a tall vertical gauge; give it a dark canvas + fixed height so the
// fill and centerline read clearly.
const Stage = ({ children }: { children: React.ReactNode }) => (
  <div
    style={{
      display: 'flex',
      gap: 32,
      alignItems: 'stretch',
      padding: 24,
      height: 420,
      background: '#0f172a',
      borderRadius: 16,
    }}
  >
    {children}
  </div>
)

export const Scores = () => (
  <Stage>
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      <EvalBar score="+1.8" />
      <span style={{ color: '#94a3b8', fontSize: 12 }}>White better</span>
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      <EvalBar score="0.0" />
      <span style={{ color: '#94a3b8', fontSize: 12 }}>Equal</span>
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      <EvalBar score="-3.4" />
      <span style={{ color: '#94a3b8', fontSize: 12 }}>Black better</span>
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      <EvalBar score="M5" />
      <span style={{ color: '#94a3b8', fontSize: 12 }}>Mate in 5</span>
    </div>
  </Stage>
)

export const Perspective = () => (
  <Stage>
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      <EvalBar score="+2.5" perspective="white" />
      <span style={{ color: '#94a3b8', fontSize: 12 }}>White POV</span>
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      <EvalBar score="+2.5" perspective="black" />
      <span style={{ color: '#94a3b8', fontSize: 12 }}>Black POV</span>
    </div>
  </Stage>
)
