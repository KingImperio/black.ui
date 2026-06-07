// SOURCE: Syntax UI
// COMPONENT: BounceButton
// ORIGIN: https://github.com/SyntaxUI/syntaxui/blob/main/src/showcase/components/button/BounceButton.tsx
// LICENSE: MIT
// STATUS: raw harvest — not yet adapted to black.ui system

import React from 'react'

const BounceButton: React.FC = () => {
  return (
    <button className="rounded-lg bg-red-500 px-6 py-2 font-semibold text-white transition-transform hover:scale-110 active:scale-95">
      Bounce
    </button>
  )
}

export default BounceButton
