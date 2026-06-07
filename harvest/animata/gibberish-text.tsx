// SOURCE: Animata
// COMPONENT: Gibberish Text
// ORIGIN: https://animata.design/docs/text/gibberish-text
// LICENSE: MIT
// STATUS: raw harvest — not yet adapted to black.ui system

import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

interface GibberishTextProps {
  text: string;
  className?: string;
}

const Letter = ({ letter, className }: { letter: string; className?: string }) => {
  const [code, setCode] = useState(letter.toUpperCase().charCodeAt(0));

  useEffect(() => {
    let count = Math.floor(Math.random() * 10) + 5;
    const interval = setInterval(() => {
      setCode(() => Math.floor(Math.random() * 26) + 65);
      count--;
      if (count === 0) {
        setCode(letter.toUpperCase().charCodeAt(0));
        clearInterval(interval);
      }
    }, 24);

    return () => clearInterval(interval);
  }, [letter]);

  const char = String.fromCharCode(code);

  return (
    <span
      className={cn("inline-block min-w-[1ch] font-mono text-center text-foreground", className)}
    >
      {char === " " ? "\u00A0" : char}
    </span>
  );
};

export default function GibberishText({ text, className }: GibberishTextProps) {
  return (
    <>
      {text.split("").map((letter, index) => {
        return <Letter className={className} letter={letter} key={`${index}-${letter}`} />;
      })}
    </>
  );
}
