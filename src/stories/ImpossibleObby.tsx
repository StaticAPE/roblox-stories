import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { Avatar, Box, type Look } from "../kit/Avatar";
import { useFontReady } from "../kit/font";
import {
  Bubble,
  Flash,
  HookTitle,
  Panel,
  StoryCaptions,
  Vignette,
} from "../kit/Overlays";
import { Narration, Sfx } from "../kit/Sound";
import { clamp01, cues, ease, hop, mix, useSeconds } from "../kit/timing";
import {
  Burst,
  Cam,
  Clouds,
  Lava,
  Light,
  Platform,
  Shot,
  Sign,
  Stage,
} from "../kit/World";
import timing from "../timing/ImpossibleObby.json";

const { at, word } = cues(timing);
const END = timing.duration;
const NOOB: Look = { skin: "#f7d23e", shirt: "#1f6fe0", pants: "#7fbf3a" };
const PRO: Look = {
  skin: "#e2a878",
  shirt: "#17181f",
  pants: "#17181f",
  hat: "crown",
  wings: true,
};
const CROWD: Look[] = [
  { skin: "#f0c8a0", shirt: "#e8467c", pants: "#2b2f3a", hair: "#3b2416" },
  {
    skin: "#b97a50",
    shirt: "#ff8a1f",
    pants: "#394760",
    hat: "cap",
    hatColor: "#ff8a1f",
  },
  { skin: "#c9ccd3", shirt: "#c9ccd3", pants: "#a9adb8" },
  {
    skin: "#e8b48a",
    shirt: "#35b56a",
    pants: "#22252f",
    hat: "beanie",
    hatColor: "#35b56a",
  },
  { skin: "#8d5a3b", shirt: "#8d5bff", pants: "#d8dde6", hair: "#141414" },
  { skin: "#f2c79b", shirt: "#22c3d6", pants: "#5b3a22", hair: "#d9a531" },
];
const RAINBOW = [
  "#ff5470",
  "#ff9a3c",
  "#ffd83d",
  "#4fd06b",
  "#3fa7ff",
  "#a06bff",
];

const Sky: React.FC = () => (
  <>
    <Light
      sun="#ffe2b8"
      power={2.5}
      sky="#ffe0d0"
      ground="#ff7a3a"
      ambient={1.6}
      size={18}
    />
    <Lava />
    <Clouds color="#ffe3d6" />
  </>
);

/** Course receding into the distance and climbing. */
const Course: React.FC<{ readonly first: number; readonly n?: number }> = ({
  first,
  n = 12,
}) => (
  <>
    {new Array(n).fill(0).map((_, i) => (
      <Platform
        key={i}
        at={[Math.sin(i * 1.3) * 3.4, i * 1.9, -i * 6.5]}
        size={[5, 1.2, 4.4]}
        color={RAINBOW[i % 6]}
        label={String(first + i)}
      />
    ))}
  </>
);

const Door: React.FC<{ readonly open?: number }> = ({ open = 0 }) => (
  <group position={[0, 0, -5]}>
    <Box s={[1.4, 11, 1.6]} p={[-4.2, 5.5, 0]} c="#f1c24a" />
    <Box s={[1.4, 11, 1.6]} p={[4.2, 5.5, 0]} c="#f1c24a" />
    <Box s={[9.8, 1.6, 1.8]} p={[0, 11.4, 0]} c="#ffd75e" />
    <mesh position={[0, 5.3, -0.6]}>
      <planeGeometry args={[7.2, 10.6]} />
      <meshBasicMaterial color={open > 0 ? "#fff6c8" : "#3a2412"} />
    </mesh>
    {[-1, 1].map((s) => (
      <group
        key={s}
        position={[s * 3.5, 5.3, 0]}
        rotation={[0, s * open * 1.9, 0]}
      >
        <Box s={[3.46, 10.6, 0.6]} p={[-s * 1.75, 0, 0]} c="#7a4a2a" />
        <Box s={[3.46, 0.7, 0.8]} p={[-s * 1.75, 3, 0]} c="#4c515e" />
        <Box s={[3.46, 0.7, 0.8]} p={[-s * 1.75, -3, 0]} c="#4c515e" />
      </group>
    ))}
    {open <= 0 ? (
      <group position={[0, 4.4, 0.7]}>
        <Box s={[1.7, 1.5, 0.6]} c="#ffc62e" glow={0.2} />
        <Box s={[0.3, 1, 0.3]} p={[-0.55, 1.1, 0]} c="#aab0bf" />
        <Box s={[0.3, 1, 0.3]} p={[0.55, 1.1, 0]} c="#aab0bf" />
        <Box s={[1.4, 0.3, 0.3]} p={[0, 1.6, 0]} c="#aab0bf" />
      </group>
    ) : null}
  </group>
);

const Summit: React.FC<{
  readonly open?: number;
  readonly sign?: boolean;
}> = ({ open, sign }) => (
  <>
    <Platform
      at={[0, 0, 0]}
      size={[14, 1.6, 16]}
      color="#e9edf5"
      edge="#ffd83d"
    />
    <Door open={open} />
    {!sign ? null : <Sign at={[0, 9, -4]} w={8} text="2 PLAYERS REQUIRED" />}
  </>
);

const World: React.FC = () => {
  const now = useSeconds();
  const push = word("push", "pushed") - at("push") + 0.1;
  return (
    <Stage>
      <Shot from={0} to={at("pro") - 0.1}>
        {(t, p) => (
          <>
            <Cam
              pos={[
                mix(7, -3, ease(p)),
                mix(5.5, 12, ease(p)),
                mix(15, 9, ease(p)),
              ]}
              look={[0, mix(3, 9, ease(p)), -13]}
              fov={50}
            />
            <Sky />
            <Course first={1} />
            <Avatar
              look={NOOB}
              at={[0, 0, 0]}
              turn={2.6}
              time={now}
              mood="shock"
            />
            <Avatar
              look={CROWD[0]}
              at={[3.3 + t * 0.6, 1.9 + 2 - t * t * 5, -6.5]}
              spin={[t * 4, 0, t * 2]}
              mood="shock"
              armsUp={0.8}
            />
          </>
        )}
      </Shot>
      <Shot from={at("pro") - 0.1} to={at("push") - 0.1}>
        {(_, p) => (
          <>
            <Cam
              pos={[mix(-4.5, 4, ease(p)), 2.3, mix(13, 10.5, p)]}
              look={[0, 3.2, 0]}
              fov={44}
            />
            <Sky />
            <Course first={12} n={7} />
            <Avatar look={PRO} mood="smirk" time={now} />
          </>
        )}
      </Shot>
      <Shot from={at("push") - 0.1} to={at("slow1") - 0.1}>
        {(t) => {
          const f = Math.max(0, t - push);
          return (
            <>
              <Cam
                pos={[1.4, 4.2, 15.5]}
                look={[0.4, 1.8 - ease(f * 1.2) * 1.5, 0]}
                fov={44}
                shake={f > 0 && f < 0.3 ? 0.25 : 0}
              />
              <Sky />
              <Platform
                at={[-1.6, 0, 0]}
                size={[6.4, 1.2, 5]}
                color="#3fa7ff"
              />
              <Avatar
                look={PRO}
                at={[-2.7 + ease((t - push + 0.25) * 4) * 0.9, 0, 0]}
                turn={Math.PI / 2 - 0.5}
                reachL={ease((t - push + 0.2) * 7)}
                reachR={ease((t - push + 0.2) * 7)}
                mood="smirk"
                time={now}
              />
              <Avatar
                look={NOOB}
                at={[0.7 + Math.min(2.4, f * 5), 2 * f - 11 * f * f, 0]}
                turn={f > 0 ? 0 : Math.PI / 2 - 0.9}
                spin={[0, 0, -f * 3.4]}
                armsUp={f > 0 ? 0.8 : 0}
                mood={f > 0 ? "shock" : "smile"}
                time={now}
              />
              <Burst
                at={[3.1, -8.5, 0]}
                t={f - 0.95}
                colors={["#ffc83a", "#ff5a14"]}
                n={60}
                power={15}
              />
            </>
          );
        }}
      </Shot>
      <Shot from={at("slow1") - 0.1} to={at("help") - 0.1}>
        {(_, p) => (
          <>
            <Cam
              pos={[-0.8, 4.4, mix(8.8, 7.6, p)]}
              look={[0, 3.8, 0]}
              down={0.1}
            />
            <Sky />
            <Course first={37} n={7} />
            <Avatar look={PRO} mood="laugh" headTilt={0.12} time={now * 2} />
          </>
        )}
      </Shot>
      <Shot from={at("help") - 0.1} to={at("climb") - 0.1}>
        {(t, p) => (
          <>
            <Cam pos={[mix(3, -1, p), 5, 15]} look={[0, 2.5, 0]} fov={52} />
            <Sky />
            <Platform
              at={[0, 0, 0]}
              size={[8.4, 1.2, 6]}
              color="#4fd06b"
              label="CHECKPOINT"
            />
            <Avatar
              look={NOOB}
              at={[0, 0, 0.6]}
              mood="smile"
              reachR={0.9}
              reachL={0.9}
              turn={Math.sin(t * 2.4) * 0.5}
              time={now}
            />
            {[0, 1, 2].map((i) => {
              const q = clamp01((t - 0.7 - i * 0.85) / 0.7);
              const x = [2.9, -2.9, 1.6][i];
              return (
                <Avatar
                  key={i}
                  look={CROWD[i]}
                  at={[
                    x * (1 + (1 - q) * 0.9),
                    -9 * (1 - q) + hop(q, 0, 3, 1),
                    i === 2 ? -1.8 : -0.6,
                  ]}
                  mood={q >= 1 ? "laugh" : "shock"}
                  armsUp={q >= 1 ? 0.2 + Math.abs(Math.sin(t * 7)) * 0.6 : 0.9}
                />
              );
            })}
          </>
        )}
      </Shot>
      <Shot from={at("climb") - 0.1} to={at("locked") - 0.1}>
        {(t) => {
          const n = [
            0,
            word("climb", "99") - at("climb"),
            word("climb", "100") - at("climb"),
          ];
          const i = t > n[2] ? 2 : t > n[1] ? 1 : 0;
          const px = (k: number) => [-2.2, 2.2, 0, 0][k];
          const q = i < 2 ? ease((t - n[i + 1] + 0.45) / 0.45) : 0;
          const x = mix(px(i), px(i + 1), q);
          const y =
            mix(i, i + 1, q) * 3 + (q > 0 && q < 1 ? 4 * 2 * q * (1 - q) : 0);
          const z = -mix(i, i + 1, q) * 7;
          const won = t > n[2] + 0.1;
          return (
            <>
              <Cam
                pos={[2.5, y + 5, z + 14]}
                look={[0, y + 2.4, z]}
                fov={52}
                down={0.13}
              />
              <Sky />
              {[0, 1, 2].map((k) => (
                <Platform
                  key={k}
                  at={[px(k), k * 3, -k * 7]}
                  size={k === 2 ? [9, 1.4, 6] : [4.6, 1.4, 4.4]}
                  color={k === 2 ? "#ffd83d" : RAINBOW[k * 2]}
                  label={String(98 + k)}
                />
              ))}
              <Avatar
                look={PRO}
                at={[x, y, z]}
                mood={won ? "laugh" : "smirk"}
                armsUp={won ? 0.8 : q > 0 ? 0.4 : 0}
                time={now}
              />
              <Burst
                at={[0, 9, -13]}
                t={t - n[2] - 0.1}
                colors={RAINBOW}
                n={70}
                power={14}
              />
            </>
          );
        }}
      </Shot>
      <Shot from={at("locked") - 0.1} to={at("alone") - 0.1}>
        {(t, p) => (
          <>
            <Cam
              pos={[mix(4, 1, ease(p)), mix(4, 6, p), mix(16, 14.5, p)]}
              look={[0, 5.4, -4]}
              fov={46}
            />
            <Sky />
            <Summit sign />
            <Avatar
              look={PRO}
              at={[
                0,
                0,
                mix(2, -2.4, ease(t * 1.5)) +
                  (t > 0.7 && t < 1.8 ? Math.abs(Math.sin(t * 12)) * 0.4 : 0),
              ]}
              turn={Math.PI}
              walk={t < 0.6 ? t : undefined}
              reachL={t > 0.6 ? 0.9 : 0}
              reachR={t > 0.6 ? 0.9 : 0}
              time={now}
            />
          </>
        )}
      </Shot>
      <Shot from={at("alone") - 0.1} to={at("later") - 0.1}>
        {(t, p) => (
          <>
            <Cam
              pos={[mix(1, 3, p), mix(4.6, 13, ease(p)), mix(9, 30, ease(p))]}
              look={[0, 2.6, 0]}
            />
            <Sky />
            <Summit sign />
            <Avatar
              look={PRO}
              at={[0, 0, 2]}
              mood={t > 1.1 ? "sad" : "blank"}
              headTurn={Math.sin(t * 2.6) * 0.8}
              time={now}
            />
          </>
        )}
      </Shot>
      <Shot from={at("later") - 0.1} to={at("please") - 0.1}>
        {(t, p) => (
          <>
            <Cam
              pos={[mix(-2, 1, p), mix(3, 4.4, p), 14]}
              look={[0, 3, 0]}
              fov={48}
              down={0.04}
            />
            <Sky />
            <Platform
              at={[0, 0, -6]}
              size={[18, 1.6, 26]}
              color="#e9edf5"
              edge="#ffd83d"
            />
            <Avatar
              look={NOOB}
              at={[0, 0, mix(-10, 1.5, ease(p * 1.2))]}
              walk={p < 0.8 ? t : undefined}
              mood="smile"
              time={now}
            />
            {CROWD.map((c, i) => (
              <Avatar
                key={i}
                look={c}
                at={[
                  [-2.6, 2.6, -1.3, 1.4, -3.9, 3.9][i],
                  hop((t + i * 0.13) % 0.8, 0, 0.5, 0.5),
                  mix(-13, -1.4, ease(p * 1.2)) - [0, 0, 3, 3, 4, 4][i],
                ]}
                walk={t + i * 0.21}
                mood={i % 2 ? "laugh" : "smile"}
              />
            ))}
          </>
        )}
      </Shot>
      <Shot from={at("please") - 0.1} to={at("smile") - 0.1}>
        {(t) => (
          <>
            <Cam pos={[-1, 4.6, 13.5]} look={[0, 2.7, 0]} down={0.08} />
            <Sky />
            <Summit />
            <Avatar
              look={PRO}
              at={[-2.2, Math.abs(Math.sin(t * 8)) * 0.25, 1]}
              turn={0.95}
              reachL={0.9}
              reachR={0.9}
              lean={0.2}
              mood="sad"
            />
            <Avatar
              look={NOOB}
              at={[2.4, 0, 1]}
              turn={-0.7}
              mood="blank"
              time={now}
            />
          </>
        )}
      </Shot>
      <Shot from={at("smile") - 0.1} to={at("slow2") - 0.12}>
        {(_, p) => (
          <>
            <Cam pos={[0.5, 4.8, mix(9, 6, ease(p))]} look={[0, 4, 0]} />
            <Sky />
            <Summit />
            <Avatar
              look={NOOB}
              mood={p > 0.3 ? "smile" : "blank"}
              headTilt={ease(p) * 0.16}
              time={now}
            />
          </>
        )}
      </Shot>
      <Shot from={at("slow2") - 0.12} to={at("end") - 0.1}>
        {(t, p) => (
          <>
            <Cam
              pos={[mix(3, 1, p), 5, 16]}
              look={[0, 4.4, -3]}
              fov={52}
              down={0.05}
            />
            <Sky />
            <Summit open={ease(t * 1.4)} />
            <Avatar
              look={NOOB}
              at={[1.3, 0, mix(1, -4.5, p)]}
              turn={Math.PI + (t < 0.9 ? 2.6 : 0)}
              walk={t}
              mood="smile"
            />
            <Avatar
              look={CROWD[0]}
              at={[-1.4, 0, mix(0, -5, p)]}
              turn={Math.PI}
              walk={t + 0.2}
            />
            <Avatar
              look={PRO}
              at={[-3.9, 0, 0.5]}
              turn={0.5}
              headTurn={0.3}
              mood="shock"
              time={now}
            />
            <Burst
              at={[0, 5, -4]}
              t={t - 0.4}
              colors={RAINBOW}
              n={50}
              power={12}
            />
          </>
        )}
      </Shot>
      <Shot from={at("end") - 0.1} to={END + 1}>
        {(_, p) => (
          <>
            <Cam
              pos={[0, 4.4, mix(10.5, 12.5, p)]}
              look={[0, 2.8, 0]}
              down={0.14}
            />
            <Sky />
            <Summit />
            <Avatar
              look={PRO}
              mood="sad"
              lean={0.14}
              at={[0, 0, 1]}
              time={now}
            />
          </>
        )}
      </Shot>
    </Stage>
  );
};

export const ImpossibleObby: React.FC = () => {
  const { fps } = useVideoConfig();
  const ready = useFontReady();
  const f = (s: number) => Math.round(s * fps);
  if (!ready) return null;
  return (
    <AbsoluteFill
      style={{ background: "linear-gradient(#5a4bd6, #ff8f7a 48%, #ffc46b)" }}
    >
      <World />
      <Vignette strength={0.2} />

      <HookTitle
        name="Hook title"
        durationInFrames={f(at("pro") - 0.1)}
        accent="#ffd83d"
      >
        {"0% WIN RATE\nOBBY"}
      </HookTitle>
      <Bubble
        name="Too slow (pro)"
        from={f(at("slow1") - 0.05)}
        durationInFrames={f(at("help") - 0.1) - f(at("slow1") - 0.05)}
      >
        Too slow!
      </Bubble>
      <StageCounter
        from={f(at("climb") - 0.1)}
        durationInFrames={f(at("locked") - 0.1) - f(at("climb") - 0.1)}
      />
      <HookTitle
        name="3 hours later"
        from={f(at("later") - 0.1)}
        durationInFrames={f(word("later", "the")) - f(at("later") - 0.1)}
        accent="#ffffff"
      >
        {"3 HOURS\nLATER"}
      </HookTitle>
      <Bubble
        name="Pro begs"
        from={f(at("please") - 0.05)}
        durationInFrames={f(at("smile") - 0.1) - f(at("please") - 0.05)}
      >
        Let me in with you!
      </Bubble>
      <Flash
        name="Door flash"
        from={f(at("slow2") - 0.12)}
        durationInFrames={8}
        color="#fff6c8"
      />
      <Bubble
        name="Too slow (noob)"
        from={f(at("slow2") - 0.02)}
        durationInFrames={f(at("end") - 0.1) - f(at("slow2") - 0.02)}
        style={{ top: 230 }}
      >
        Too slow.
      </Bubble>
      <HookTitle
        name="Question"
        from={f(at("end") - 0.1)}
        durationInFrames={f(END + 0.6) - f(at("end") - 0.1)}
        accent="#ffd83d"
      >
        {"YES OR NO?\nCOMMENT IT"}
      </HookTitle>
      <StoryCaptions timing={timing} accent="#ffd83d" quoteColor="#ffe6d1" />

      <Narration story="ImpossibleObby" music="music-hype" musicVolume={0.16} />
      <Sfx file="whoosh" at={0.1} volume={0.35} />
      <Sfx file="whoosh" at={at("pro") - 0.15} volume={0.35} />
      <Sfx file="boom" at={word("push", "pushed") + 0.05} volume={0.5} />
      <Sfx file="lava" at={word("push", "pushed") + 1.05} volume={0.5} />
      <Sfx file="pop" at={at("slow1") - 0.05} />
      <Sfx file="jump" at={at("help") + 0.6} volume={0.25} />
      <Sfx file="jump" at={at("help") + 1.45} volume={0.25} />
      <Sfx file="jump" at={at("help") + 2.3} volume={0.25} />
      <Sfx file="jump" at={word("climb", "99") - 0.45} volume={0.3} />
      <Sfx file="jump" at={word("climb", "100") - 0.45} volume={0.3} />
      <Sfx file="win" at={word("climb", "100")} volume={0.45} />
      <Sfx file="error" at={word("locked", "locked")} volume={0.45} />
      <Sfx file="whoosh" at={at("alone") - 0.1} volume={0.35} />
      <Sfx file="badge" at={at("later") - 0.1} volume={0.3} />
      <Sfx file="pop" at={at("please") - 0.05} />
      <Sfx file="riser" at={at("slow2") - 2.3} volume={0.25} />
      <Sfx file="win" at={at("slow2")} volume={0.45} />
      <Sfx file="pop" at={at("end") - 0.1} />
    </AbsoluteFill>
  );
};

const StageCounter: React.FC<{
  readonly from: number;
  readonly durationInFrames: number;
}> = ({ from, durationInFrames }) => (
  <Panel
    name="Stage counter"
    from={from}
    durationInFrames={durationInFrames}
    style={{ left: 260, right: 260 }}
  >
    <StageNumber />
  </Panel>
);

const StageNumber: React.FC = () => {
  const t = useSeconds() + at("climb") - 0.1;
  const n = t > word("climb", "100") ? 100 : t > word("climb", "99") ? 99 : 98;
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontSize: 56, opacity: 0.8 }}>STAGE</div>
      <div
        style={{
          fontSize: 170,
          lineHeight: 1,
          color: n === 100 ? "#ffd83d" : "#fff",
        }}
      >
        {n}
      </div>
    </div>
  );
};
