TimerBar from chess-site. Use via `window.ChessSite.TimerBar` (bundle loaded from the root `_ds_bundle.js`).

## Props

```ts
interface TimerBarProps {
  value: number;
  active?: boolean;
  lastMoveAt?: number;
  label?: string;
}
```

## Examples

### Clocks

```jsx
() => (
  <Stage>
    <TimerBar value={92_000} active label="Your clock" />
    <TimerBar value={147_000} label="Opponent" />
  </Stage>
)
```

### States

```jsx
() => (
  <Stage>
    <TimerBar value={5_400_000} label="Classical" />
    <TimerBar value={42_000} active label="Time pressure" />
    <TimerBar value={3_000} active label="Flagging" />
  </Stage>
)
```
