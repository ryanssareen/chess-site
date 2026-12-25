import { TimerBar } from 'chess-site'

// TimerBar shows a player clock; `active` gives the emerald "your turn" glow.
// value is milliseconds remaining. (When active it counts down via rAF — the
// captured frame shows the starting value.)
const Stage = ({ children }: { children: React.ReactNode }) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      background: '#0f172a',
      padding: 24,
      borderRadius: 16,
      width: 360,
    }}
  >
    {children}
  </div>
)

export const Clocks = () => (
  <Stage>
    <TimerBar value={92_000} active label="Your clock" />
    <TimerBar value={147_000} label="Opponent" />
  </Stage>
)

export const States = () => (
  <Stage>
    <TimerBar value={5_400_000} label="Classical" />
    <TimerBar value={42_000} active label="Time pressure" />
    <TimerBar value={3_000} active label="Flagging" />
  </Stage>
)
