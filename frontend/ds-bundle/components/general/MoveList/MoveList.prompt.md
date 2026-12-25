MoveList from chess-site. Use via `window.ChessSite.MoveList` (bundle loaded from the root `_ds_bundle.js`).

## Props

```ts
interface MoveListProps {
  moves: Move[];
}
```

## Examples

### NajdorfLine

```jsx
() => (
  <Stage>
    <MoveList moves={moves} />
  </Stage>
)
```

### Empty

```jsx
() => (
  <Stage>
    <MoveList moves={[]} />
  </Stage>
)
```
