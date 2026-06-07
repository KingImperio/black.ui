// SOURCE: Syntax UI
// COMPONENT: HeartbeatButton
// ORIGIN: https://github.com/SyntaxUI/syntaxui/blob/main/src/showcase/components/button/HeartbeatButton.tsx
// LICENSE: MIT
// STATUS: raw harvest — not yet adapted to black.ui system

import React from 'react'

const HeartbeatButton: React.FC = () => {
  return (
    <button className="rounded-lg bg-red-500 px-6 py-2 font-semibold text-white animate-[heartbeat_1.5s_ease-in-out_infinite]">
      Heartbeat
    </button>
  )
}

export default HeartbeatButton
