import { MoveList } from 'chess-site'

// MoveList renders SAN move pairs (white / black) per row. Feed a real opening
// line so the two-column ply layout is obvious.
const sans = [
  'e4', 'c5', 'Nf3', 'd6', 'd4', 'cxd4', 'Nxd4', 'Nf6',
  'Nc3', 'a6', 'Be2', 'e5', 'Nb3', 'Be7', 'O-O', 'O-O',
  'Be3', 'Be6', 'Nd5', 'Nbd7',
]

const moves: any[] = sans.map((san, i) => ({
  san,
  from: '',
  to: '',
  fen: '',
  moveNumber: Math.floor(i / 2) + 1,
  player: i % 2 === 0 ? 'white' : 'black',
}))

const Stage = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: '#0f172a', padding: 24, borderRadius: 16, width: 320 }}>
    {children}
  </div>
)

export const NajdorfLine = () => (
  <Stage>
    <MoveList moves={moves} />
  </Stage>
)

export const Empty = () => (
  <Stage>
    <MoveList moves={[]} />
  </Stage>
)
