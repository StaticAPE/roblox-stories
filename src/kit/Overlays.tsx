import React from "react";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT } from "./font";
import type { Line, Timing, Word } from "./timing";
import { useSeconds } from "./timing";

const stroke = (w: number): React.CSSProperties => ({
  WebkitTextStroke: `${w}px #0b0d12`,
  paintOrder: "stroke fill",
});

type Page = { words: Word[]; line: Line };
const paginate = (timing: Timing): Page[] =>
  timing.lines.flatMap((line) => {
    const pages: Page[] = [];
    let cur: Word[] = [];
    const flush = () => {
      if (cur.length) pages.push({ words: cur, line });
      cur = [];
    };
    for (const w of line.words) {
      if (cur.length >= 3 || [...cur, w].map((x) => x.t).join(" ").length > 16)
        flush();
      cur.push(w);
      if (/[.,!?]$/.test(w.t)) flush();
    }
    flush();
    return pages;
  });

/** Word-by-word captions, driven by the narration timings. */
export const StoryCaptions: React.FC<{
  readonly timing: Timing;
  readonly accent: string;
  readonly quoteColor?: string;
}> = ({ timing, accent, quoteColor = "#ffffff" }) => {
  const t = useSeconds();
  const { fps } = useVideoConfig();
  const pages = React.useMemo(() => paginate(timing), [timing]);
  const i = pages.filter((p) => t >= p.words[0].s - 0.04).length - 1;
  if (i < 0) return null;
  const page = pages[i];
  if (t > page.words[page.words.length - 1].e + 0.35) return null;
  const pop = spring({
    frame: (t - page.words[0].s + 0.04) * fps,
    fps,
    config: { damping: 14, stiffness: 260, mass: 0.6 },
  });
  return (
    <div
      style={{
        position: "absolute",
        left: 80,
        right: 80,
        top: 1210,
        height: 240,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignContent: "center",
        columnGap: 26,
        fontFamily: FONT,
        fontSize: 112,
        lineHeight: 1.04,
        textTransform: "uppercase",
        scale: String(0.8 + 0.2 * pop),
        ...stroke(22),
        filter: "drop-shadow(0 8px 0 rgba(0,0,0,.45))",
      }}
    >
      {page.words.map((w, k) => {
        const next = page.words[k + 1];
        const on = t >= w.s - 0.04 && (!next || t < next.s - 0.04);
        return (
          <span
            key={w.s}
            style={{
              color: on ? accent : page.line.quote ? quoteColor : "#fff",
              scale: on ? "1.07" : "1",
              display: "inline-block",
            }}
          >
            {/\w\.\w/.test(w.t) ? w.t : w.t.replace(/[.,]+$/, "")}
          </span>
        );
      })}
    </div>
  );
};

type Styled = {
  readonly style?: React.CSSProperties;
  readonly children?: React.ReactNode;
};

const useEntrance = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame, fps, config: { damping: 13, stiffness: 190 } });
};

const HookTitleInner: React.FC<Styled & { readonly accent: string }> = ({
  style,
  children,
  accent,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const out = interpolate(
    frame,
    [durationInFrames - 7, durationInFrames - 1],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  // Fully visible on frame 0: Shorts uses early frames as the preview.
  const settle = interpolate(frame, [0, 9], [1.16, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return (
    <div
      style={{
        position: "absolute",
        left: 80,
        right: 80,
        top: 210,
        textAlign: "center",
        fontFamily: FONT,
        fontSize: 132,
        lineHeight: 0.98,
        color: accent,
        whiteSpace: "pre-line",
        ...stroke(26),
        filter: "drop-shadow(0 12px 0 rgba(0,0,0,.5))",
        ...style,
      }}
    >
      <div style={{ opacity: out, scale: String(settle), rotate: "-2deg" }}>
        {children}
      </div>
    </div>
  );
};
export const HookTitle = Interactive.create({
  Component: HookTitleInner,
  layout: "none",
  schema: {
    ...Interactive.childrenSchema,
    accent: { type: "color", default: "#ffffff", description: "Colour" },
  },
});

const BubbleInner: React.FC<Styled> = ({ style, children }) => {
  const p = useEntrance();
  return (
    <div
      style={{
        position: "absolute",
        left: 120,
        right: 120,
        top: 250,
        display: "flex",
        justifyContent: "center",
        ...style,
      }}
    >
      <div
        style={{
          position: "relative",
          scale: String(p),
          transformOrigin: "50% 120%",
          background: "#fff",
          color: "#14161c",
          borderRadius: 44,
          padding: "30px 54px 34px",
          fontFamily: FONT,
          fontSize: 76,
          lineHeight: 1.05,
          textAlign: "center",
          boxShadow: "0 14px 0 rgba(0,0,0,.28)",
        }}
      >
        {children}
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: -26,
            marginLeft: -28,
            width: 56,
            height: 56,
            background: "#fff",
            rotate: "45deg",
            borderRadius: 8,
          }}
        />
      </div>
    </div>
  );
};
export const Bubble = Interactive.create({
  Component: BubbleInner,
  layout: "none",
  schema: { ...Interactive.childrenSchema },
});

/** Dark in-game UI card that pops in. */
const PanelInner: React.FC<Styled> = ({ style, children }) => {
  const p = useEntrance();
  return (
    <div
      style={{
        position: "absolute",
        left: 120,
        right: 120,
        top: 230,
        ...style,
      }}
    >
      <div
        style={{
          scale: String(0.6 + 0.4 * p),
          opacity: Math.min(1, p * 2),
          background: "rgba(16,18,26,.9)",
          border: "5px solid rgba(255,255,255,.16)",
          borderRadius: 36,
          padding: "34px 42px",
          color: "#fff",
          fontFamily: FONT,
          fontSize: 58,
          lineHeight: 1.2,
        }}
      >
        {children}
      </div>
    </div>
  );
};
export const Panel = Interactive.create({
  Component: PanelInner,
  layout: "none",
  schema: {},
});

/** White flash on a cut. */
const FlashInner: React.FC<Styled & { readonly color: string }> = ({
  color,
  style,
}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        backgroundColor: color,
        opacity: interpolate(frame, [0, 7], [0.85, 0], {
          extrapolateRight: "clamp",
        }),
        ...style,
      }}
    />
  );
};
export const Flash = Interactive.create({
  Component: FlashInner,
  layout: "none",
  schema: {
    color: { type: "color", default: "#ffffff", description: "Colour" },
  },
});

export const Vignette: React.FC<{ readonly strength: number }> = ({
  strength,
}) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse 75% 62% at 50% 45%, transparent 45%, rgba(0,0,0,${strength}))`,
    }}
  />
);
