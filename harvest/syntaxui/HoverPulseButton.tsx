// SOURCE: Syntax UI
// COMPONENT: HoverPulseButton
// ORIGIN: https://github.com/SyntaxUI/syntaxui/blob/main/src/showcase/animations/hover/HoverPulseButton.tsx
// LICENSE: MIT
// STATUS: raw harvest — not yet adapted to black.ui system

export const HoverPulseButton = () => {
  return (
    <button className="rounded-lg bg-red-500 px-6 py-2 font-semibold text-white no-underline group-hover:animate-hover-pulse">
      Hover Me
    </button>
  )
}
