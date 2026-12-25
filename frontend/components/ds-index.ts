// Claude Design barrel — presentational chess UI primitives.
// Only self-contained, prop-driven components are exported here.
// State/engine-coupled components (ChessBoard, Navbar, ThemeProvider) are
// intentionally excluded (live socket / chess.js / firebase / react-chessboard).
export { EvalBar } from './EvalBar';
export { GameHeader } from './GameHeader';
export { MoveList } from './MoveList';
export { TimerBar } from './TimerBar';
