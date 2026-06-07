// SOURCE: Syntax UI
// COMPONENT: ShimmerButton
// ORIGIN: https://github.com/SyntaxUI/syntaxui/blob/main/src/showcase/components/button/ShimmerButton.tsx
// LICENSE: MIT
// STATUS: raw harvest — not yet adapted to black.ui system

import React from 'react'

const ShimmerButton: React.FC = () => {
  return (
    <button className="relative overflow-hidden rounded-lg bg-red-500 px-6 py-2 font-semibold text-white before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_2s_infinite] before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent">
      Shimmer
    </button>
  )
}

export default ShimmerButton
