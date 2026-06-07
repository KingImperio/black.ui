// SOURCE: Syntax UI
// COMPONENT: TextTicker
// ORIGIN: https://github.com/SyntaxUI/syntaxui/blob/main/src/showcase/components/text/text-ticker/TextTicker.tsx
// LICENSE: MIT
// STATUS: raw harvest — not yet adapted to black.ui system

import Counter from './Counter'

export const TextTicker = () => {
  return (
    <div className="text-4xl font-semibold tabular-nums tracking-tight text-red-500">
      <Counter value={1000} />
    </div>
  )
}
