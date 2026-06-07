// SOURCE: Syntax UI
// COMPONENT: ShineButton
// ORIGIN: https://github.com/SyntaxUI/syntaxui/blob/main/src/showcase/components/button/ShineButton.tsx
// LICENSE: MIT
// STATUS: raw harvest — not yet adapted to black.ui system

import React from 'react'

const ShineButton: React.FC = () => {
  return (
    <button className="relative overflow-hidden rounded-lg bg-red-500 px-6 py-2 font-semibold text-white after:absolute after:inset-0 after:-translate-x-full after:animate-[shine_2s_infinite] after:bg-gradient-to-r after:from-transparent after:via-white/30 after:to-transparent">
      Shine
    </button>
  )
}

export default ShineButton
