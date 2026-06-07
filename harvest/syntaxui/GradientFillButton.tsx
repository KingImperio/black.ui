// SOURCE: Syntax UI
// COMPONENT: GradientFillButton
// ORIGIN: https://github.com/SyntaxUI/syntaxui/blob/main/src/showcase/components/button/GradientFillButton.tsx
// LICENSE: MIT
// STATUS: raw harvest — not yet adapted to black.ui system

import React from 'react'

const GradientFillButton: React.FC = () => {
  return (
    <button className="relative overflow-hidden rounded-lg border-2 border-red-500 px-6 py-2 font-semibold text-red-500 transition-all hover:text-white before:absolute before:inset-0 before:-z-10 before:scale-x-0 before:origin-left before:bg-red-500 before:transition-transform before:duration-300 hover:before:scale-x-100">
      Gradient Fill
    </button>
  )
}

export default GradientFillButton
