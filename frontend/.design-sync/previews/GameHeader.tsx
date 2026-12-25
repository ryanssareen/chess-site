import { GameHeader } from 'chess-site'

// GameHeader takes a full GameState; supply a realistic blitz game between two
// rated players. Only the fields GameHeader reads (players, timeControl) need
// to be meaningful, but we fill a plausible whole object.
const game: any = {
  id: 'g_8f21',
  fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
  pgn: '',
  moves: [],
  turn: 'w',
  players: {
    white: { id: 'u1', username: 'MagnusFan99', rating: 1847 },
    black: { id: 'u2', username: 'KnightRider', rating: 1792 },
  },
  clocks: { white: 180000, black: 180000 },
  status: 'active',
  timeControl: { label: 'Blitz 3+2', initial: 180, increment: 2, code: 'blitz' },
}

const classical: any = {
  ...game,
  players: {
    white: { id: 'u3', username: 'EndgameWizard', rating: 2104 },
    black: { id: 'u4', username: 'pawnstorm', rating: 2068 },
  },
  timeControl: { label: 'Rapid 10+0', initial: 600, increment: 0, code: 'rapid' },
}

const Stage = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: '#0f172a', padding: 24, borderRadius: 16, width: 640 }}>
    {children}
  </div>
)

export const Matchup = () => (
  <Stage>
    <GameHeader game={game} />
  </Stage>
)

export const RapidGame = () => (
  <Stage>
    <GameHeader game={classical} />
  </Stage>
)
