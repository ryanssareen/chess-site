EvalBar from chess-site. Use via `window.ChessSite.EvalBar` (bundle loaded from the root `_ds_bundle.js`).

## Props

```ts
interface EvalBarProps {
  score?: string;
  perspective?: "white" | "black";
  className?: string;
}
```

## Examples

### Scores

```jsx
() => (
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
```

### Perspective

```jsx
() => (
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
```
