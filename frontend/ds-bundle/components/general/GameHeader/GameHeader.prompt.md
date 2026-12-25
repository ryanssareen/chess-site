GameHeader from chess-site. Use via `window.ChessSite.GameHeader` (bundle loaded from the root `_ds_bundle.js`).

## Props

```ts
interface GameHeaderProps {
  game: GameState;
}
```

## Examples

### Matchup

```jsx
() => (
  <Stage>
    <GameHeader game={game} />
  </Stage>
)
```

### RapidGame

```jsx
() => (
  <Stage>
    <GameHeader game={classical} />
  </Stage>
)
```
