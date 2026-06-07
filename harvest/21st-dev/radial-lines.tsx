// SOURCE: 21st.dev
// COMPONENT: Radial Lines
// AUTHOR: Ali Imam (@aliimam)
// ORIGIN: https://21st.dev/community/components/aliimam/radial-lines/default
// LICENSE: MIT
// STATUS: raw harvest — not yet adapted to black.ui system

import type React from "react"
interface RadialLinesProps {
  lineCount?: number
  lineColor?: string
  lineThickness?: number
  lineWidth?: number
  leftOffset?: number
  opacity?: number
  containerWidth?: string
  containerHeight?: string
  backgroundColor?: string
  startAngle?: number
  endAngle?: number
}

export function RadialLines({
  lineCount = 180,
  lineColor = "#000000",
  lineThickness = 1,
  lineWidth = 200,
  leftOffset = -50,
  opacity = 1,
  containerWidth = "100vw",
  containerHeight = "100vh",
  backgroundColor = "transparent",
  startAngle = 1,
  endAngle = 181,
}: RadialLinesProps) {
  const angleStep = (endAngle - startAngle) / (lineCount - 1)
  const angles = Array.from({ length: lineCount }, (_, i) => startAngle + i * angleStep)

  const containerStyle: React.CSSProperties = {
    position: "relative",
    width: containerWidth,
    height: containerHeight,
    overflow: "hidden",
    backgroundColor: backgroundColor,
  }

  const lineStyle: React.CSSProperties = {
    position: "absolute",
    top: "50%",
    left: `${leftOffset}%`,
    width: `${lineWidth}%`,
    height: `${lineThickness}px`,
    backgroundColor: lineColor,
    opacity: opacity,
    transformOrigin: "center center",
    border: "none",
    margin: 0,
    padding: 0,
  }

  return (
    <div style={containerStyle}>
      {angles.map((angle, index) => (
        <hr
          key={index}
          style={{
            ...lineStyle,
            transform: `rotate(${angle}deg)`,
          }}
        />
      ))}
    </div>
  )
}
