// SOURCE: Animata
// COMPONENT: Collab Card
// ORIGIN: https://animata.design/docs/card/collab-card
// LICENSE: MIT
// STATUS: raw harvest — not yet adapted to black.ui system

import { cn } from "@/lib/utils";

export interface Collaborator {
  name: string;
  pill: string;
  pillText?: string;
  cursor: string;
}

export interface CollabCardProps {
  greeting?: string;
  eyebrow?: string;
  intro?: string;
  conjunction?: string;
  trailing?: string;
  liveLabel?: string;
  presenceColors?: string[];
  extraCount?: number;
  collaborators?: [Collaborator, Collaborator];
  backgroundUrl?: string;
  className?: string;
}

export default function CollabCard({
  greeting = "hello!",
  eyebrow = "Now in multiplayer",
  intro = "editing",
  conjunction = "&",
  trailing = "",
  liveLabel = "Live · 4 editing",
  presenceColors = ["#A259FF", "#FF7262", "#1ABCFE", "#0ACF83"],
  extraCount = 2,
  collaborators = [
    { name: "Dylan", pill: "bg-[#A259FF]", pillText: "text-white", cursor: "text-[#A259FF]" },
    { name: "Evan", pill: "bg-[#FF7262]", pillText: "text-white", cursor: "text-[#FF7262]" },
  ],
  backgroundUrl,
  className,
}: CollabCardProps) {
  const [first, second] = collaborators;

  return (
    <div
      className={cn(
        "group/collab relative isolate aspect-3/2 w-full overflow-hidden rounded-2xl",
        "bg-[#111114] text-white shadow-xl ring-1 ring-white/10",
        "@container",
        className,
      )}
      style={
        backgroundUrl
          ? {
              backgroundImage: `url(${backgroundUrl})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : undefined
      }
    >
      {!backgroundUrl && (
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(165deg,#18181f_0%,#0c0c10_55%,#09090c_100%)]"
        />
      )}

      <header className="absolute inset-x-[5cqi] top-[4cqi] z-10 flex items-center justify-between gap-[2cqi]">
        <span className="flex min-w-0 items-center gap-[1.4cqi] text-[2.4cqi] font-medium leading-none tracking-tight text-white/75">
          <span className="relative inline-flex h-[1.7cqi] w-[1.7cqi] shrink-0">
            <span className="relative inline-block h-full w-full rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.75)]" />
          </span>
          <span className="truncate tabular-nums leading-snug">{liveLabel}</span>
        </span>
      </header>

      <div className="relative flex h-full w-full flex-col items-center justify-center gap-[3.2cqi] px-[5.5cqi] pb-[5cqi] pt-[9cqi]">
        <p className="max-w-[88%] text-center text-[2.75cqi] font-medium leading-snug tracking-tight text-[#0D99FF]">
          {eyebrow}
        </p>

        <div className="relative w-[80%] max-w-full">
          <div className="relative grid place-items-center rounded-[1.8cqi] border-2 border-dashed border-[#0D99FF]/75 px-[5.5cqi] py-[4.2cqi]">
            <h2 className="font-(family-name:--font-display) text-[17.5cqi] font-medium leading-[0.92] tracking-[-0.035em] text-white">
              {greeting}
            </h2>
          </div>
        </div>

        <p className="flex max-w-full flex-wrap items-baseline justify-center gap-x-[1.5cqi] gap-y-[1.2cqi] text-[3.85cqi] font-medium leading-none tracking-tight text-white/95">
          <span className="text-white/80">{intro}</span>

          <span className="relative inline-flex items-center">
            <span
              className={cn(
                "inline-flex items-center rounded-full px-[2.8cqi] py-[0.55cqi] text-[3.5cqi] font-semibold leading-none",
                first.pill,
                first.pillText ?? "text-white",
              )}
            >
              {first.name}
            </span>
          </span>

          <span className="text-white/55">{conjunction}</span>

          <span className="relative inline-flex items-center">
            <span
              className={cn(
                "inline-flex items-center rounded-full px-[2.8cqi] py-[0.55cqi] text-[3.5cqi] font-semibold leading-none",
                second.pill,
                second.pillText ?? "text-white",
              )}
            >
              {second.name}
            </span>
          </span>

          {trailing ? <span className="text-white/80">{trailing}</span> : null}
        </p>
      </div>
    </div>
  );
}
