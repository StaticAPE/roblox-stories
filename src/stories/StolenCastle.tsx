import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { Avatar, Box, type Look } from "../kit/Avatar";
import { ChickenCastle } from "../kit/Castle";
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
import { clamp01, cues, ease, mix, useSeconds } from "../kit/timing";
import {
  Burst,
  Cam,
  Clouds,
  Ground,
  Light,
  Platform,
  Shot,
  Sign,
  Stage,
} from "../kit/World";
import timing from "../timing/StolenCastle.json";

const { at, word } = cues(timing);
const END = timing.duration;
const ME: Look = {
  skin: "#eab68c",
  shirt: "#8a4fe0",
  pants: "#3b2f63",
  hat: "cap",
  hatColor: "#ffcf2e",
};
const TOBY: Look = {
  skin: "#b97a50",
  shirt: "#23b88a",
  pants: "#2b2f3a",
  hair: "#1c1512",
};
const JUDGE: Look = {
  skin: "#f0c8a0",
  shirt: "#20242f",
  pants: "#20242f",
  hair: "#d9dce4",
};
const MINE = "BUILT BY WAFFLEBRICK";
const HIS = "BUILT BY TURBOTOBY";
const PRESS = word("press", "pressed") + 0.12;

/** Sunny build arena: coloured plots on sand, with half-finished builds around. */
const Arena: React.FC<{ readonly size?: number }> = ({ size = 22 }) => (
  <>
    <Light
      sun="#fff0d0"
      sky="#d6f0ff"
      ground="#d8b878"
      power={2.2}
      size={size}
    />
    <Ground color="#eccb86" />
    <Clouds />
    <Platform
      at={[0, 0.3, -14]}
      size={[24, 0.6, 20]}
      color="#59b8f2"
      edge="#fff"
    />
    <Platform
      at={[-27, 0.3, -22]}
      size={[20, 0.6, 20]}
      color="#ff8f6b"
      edge="#fff"
    />
    <Platform
      at={[27, 0.3, -22]}
      size={[20, 0.6, 20]}
      color="#8fdc6a"
      edge="#fff"
    />
    {[0, 1, 2, 3].map((i) => (
      <Box
        key={i}
        s={[9 - i * 2, 3, 9 - i * 2]}
        p={[-25, 1.8 + i * 3, -24]}
        c={["#ffcf2e", "#ff5d8f", "#ffcf2e", "#ff5d8f"][i]}
      />
    ))}
    {[0, 1, 2, 3, 4].map((i) => (
      <Box
        key={i}
        s={[3, 2 + i * 2.2, 5]}
        p={[19 + i * 3.1, 1.3 + i * 1.1, -24]}
        c={i % 2 ? "#a06bff" : "#3fa7ff"}
      />
    ))}
  </>
);

const Castle: React.FC<React.ComponentProps<typeof ChickenCastle>> = (p) => (
  <group position={[0, 0.3, -14]}>
    <ChickenCastle {...p} />
  </group>
);

const Board: React.FC<{
  readonly at: [number, number, number];
  readonly text: string;
  readonly flip?: number;
}> = ({ at: pos, text, flip = 0 }) => (
  <group position={pos}>
    <Box s={[0.4, 7.4, 0.4]} p={[1.9, 0, -0.3]} c="#7a4a2a" />
    <group
      position={[0, 4.2, 0]}
      scale={[Math.max(0.03, flip ? flip : 1), 1, 1]}
    >
      <Box s={[6, 1.9, 0.3]} p={[0, 0, -0.2]} c="#7a4a2a" />
      <Sign at={[0, 0, 0]} w={5.8} text={text} bg="#20242f" />
    </group>
  </group>
);

const Button: React.FC<{ readonly down?: number }> = ({ down = 0 }) => (
  <group>
    <Box s={[1.7, 2.9, 1.7]} p={[0, 1.45, 0]} c="#aeb6c6" />
    <Box s={[2, 0.3, 2]} p={[0, 3, 0]} c="#ffcf2e" />
    <Box
      s={[1.2, 0.7, 1.2]}
      p={[0, 3.45 - down * 0.45, 0]}
      c="#ff2f3f"
      glow={0.4}
    />
  </group>
);

const World: React.FC = () => {
  const now = useSeconds();
  const named = word("swap", "name") - at("swap");
  const stood = word("chicken", "giant") - at("chicken");
  return (
    <Stage>
      <Shot from={0} to={at("build") - 0.1}>
        {(t, p) => (
          <>
            <Cam
              pos={[mix(1.2, 0, p), 4.8, mix(17, 15, ease(p))]}
              look={[0, 4.4, 0]}
              fov={50}
              down={0.12}
            />
            <Arena />
            <group position={[0, 0, -16]}>
              <Castle />
            </group>
            <Box s={[4, 1, 3.4]} p={[1.9, 0.5, 0]} c="#ffcf2e" glow={0.2} />
            <Avatar
              look={{ ...TOBY, hat: "crown", hair: undefined }}
              at={[1.9, 1, 0]}
              armsUp={0.55 + Math.sin(t * 9) * 0.12}
              mood="laugh"
              time={now}
            />
            <Avatar
              look={ME}
              at={[-2.1, 0, 0.3]}
              turn={0.35}
              headTurn={0.35}
              mood="shock"
              time={now}
            />
          </>
        )}
      </Shot>
      <Shot from={at("build") - 0.1} to={at("box") - 0.1}>
        {(t, p) => (
          <>
            <Cam
              pos={[mix(-9, 7, p), mix(8, 10, p), 27]}
              look={[0, 7.4, -8]}
              fov={50}
            />
            <Arena size={28} />
            <Castle built={clamp01(p * 1.25)} />
            <Avatar
              look={ME}
              at={[-3, 0, 3]}
              turn={Math.PI - 0.5}
              reachR={0.9 + Math.sin(t * 14) * 0.35}
              reachL={0.9 - Math.sin(t * 14) * 0.35}
              time={now}
            />
          </>
        )}
      </Shot>
      <Shot from={at("box") - 0.1} to={at("copy") - 0.1}>
        {(_, p) => (
          <>
            <Cam
              pos={[mix(-1.5, 1, p), 4.6, mix(15, 13.5, p)]}
              look={[0.1, 3.4, 0]}
              fov={50}
            />
            <Arena />
            <Box s={[3.2, 3.2, 3.2]} p={[1.9, 1.6, -0.6]} c="#a8713f" />
            <Box s={[0.9, 1.6, 0.1]} p={[1.9, 0.8, 1.05]} c="#5b3a22" />
            <Avatar
              look={TOBY}
              at={[-1.7, 0, 0]}
              turn={0.25}
              mood="smirk"
              armsUp={0.15}
              time={now}
            />
          </>
        )}
      </Shot>
      <Shot from={at("copy") - 0.1} to={at("swap") - 0.1}>
        {(t, p) => {
          const given = ease((t - (word("copy", "Just") - at("copy"))) * 2.2);
          return (
            <>
              <Cam
                pos={[mix(1, -1, p), 4.8, 14.5]}
                look={[0, 3.3, 0]}
                fov={50}
              />
              <Arena />
              <Avatar
                look={ME}
                at={[-2.2, 0, 0]}
                turn={0.95}
                reachR={0.9}
                reachL={0.9}
                mood="smile"
                time={now}
              />
              <Avatar
                look={TOBY}
                at={[2.2, 0, 0]}
                turn={-0.95}
                reachR={0.9}
                reachL={0.9}
                mood={given > 0.5 ? "smirk" : "smile"}
                time={now}
              />
              <group
                position={[
                  mix(-0.6, 0.6, given),
                  2.3 + given * (1 - given),
                  1.2,
                ]}
                scale={0.1}
              >
                <ChickenCastle />
              </group>
            </>
          );
        }}
      </Shot>
      <Shot from={at("swap") - 0.1} to={at("score") - 0.1}>
        {(t, p) => (
          <>
            <Cam
              pos={[mix(-0.8, 0.8, p), 4.8, mix(15, 13, p)]}
              look={[0, 4, 0]}
              fov={50}
              down={0.08}
            />
            <Arena />
            <Castle />
            <Board
              at={[0.2, 3.5, -1.6]}
              text={t > named ? HIS : MINE}
              flip={Math.max(0.03, Math.min(1, Math.abs(t - named) * 5))}
            />
            <Avatar
              look={TOBY}
              at={[-1.9, 0, 0.6]}
              turn={0.5}
              headTurn={Math.sin(t * 5) * 0.5}
              reachR={t > named - 0.3 ? 1 : 0.2}
              mood="smirk"
              time={now}
            />
          </>
        )}
      </Shot>
      <Shot from={at("score") - 0.1} to={at("point") - 0.1}>
        {(t, p) => (
          <>
            <Cam
              pos={[mix(-0.6, 0.6, p), 4.8, 15]}
              look={[0, 3.5, 0]}
              fov={50}
              down={0.14}
            />
            <Arena />
            <Castle />
            <Avatar
              look={JUDGE}
              at={[-2, 0, 0]}
              turn={0.2}
              mood="smile"
              armsUp={0.3 + Math.abs(Math.sin(t * 7)) * 0.3}
              time={now}
            />
            <Avatar
              look={TOBY}
              at={[2.1, 0, 0]}
              turn={-0.2}
              mood="laugh"
              time={now * 3}
            />
          </>
        )}
      </Shot>
      <Shot from={at("point") - 0.1} to={at("ask") - 0.1}>
        {(t, p) => (
          <>
            <Cam
              pos={[mix(2, 1.2, p), 4.8, mix(13.5, 11, ease(p))]}
              look={[0.2, 3.7, 0]}
              fov={50}
            />
            <Arena />
            <Castle />
            <group position={[1.9, 0, 0.3]}>
              <Button />
            </group>
            <Avatar
              look={JUDGE}
              at={[-1.5, 0, 0]}
              turn={0.75}
              headTilt={-0.1}
              reachR={ease((t - 0.5) * 3) * 0.85}
              mood="blank"
              time={now}
            />
          </>
        )}
      </Shot>
      <Shot from={at("ask") - 0.1} to={at("press") - 0.1}>
        {(_, p) => (
          <>
            <Cam pos={[0.4, 4.9, mix(10, 9, p)]} look={[0, 4, 0]} down={0.1} />
            <Arena />
            <Castle />
            <Avatar
              look={JUDGE}
              turn={0.2}
              headTilt={0.16}
              mood="blank"
              time={now}
            />
          </>
        )}
      </Shot>
      <Shot from={at("press") - 0.1} to={at("shake") - 0.1}>
        {(t, p) => {
          const now2 = t + at("press") - 0.1;
          const down = ease((now2 - PRESS) * 9);
          return (
            <>
              <Cam
                pos={[mix(0.6, 1.2, p), 4.8, mix(13, 11, p)]}
                look={[0.2, 3.7, 0]}
                fov={50}
                shake={down > 0.5 ? 0.1 : 0}
              />
              <Arena />
              <Castle />
              <group position={[1.9, 0, 0.3]}>
                <Button down={down} />
              </group>
              <Avatar
                look={TOBY}
                at={[-1.5, 0, 0]}
                turn={0.55}
                reachR={ease((now2 - PRESS + 0.35) * 4) * 0.85}
                armsUp={now2 < word("press", "So") ? 0.16 : 0}
                mood={down > 0.5 ? "shock" : "blank"}
                time={now}
              />
            </>
          );
        }}
      </Shot>
      <Shot from={at("shake") - 0.1} to={at("chicken") - 0.1}>
        {(t, p) => (
          <>
            <Cam
              pos={[mix(-7, -3, p), 6, mix(23, 27, p)]}
              look={[0, 9, -12]}
              fov={52}
              shake={0.3}
            />
            <Arena size={30} />
            <group position={[Math.sin(t * 50) * 0.15, 0, 0]}>
              <Castle
                morph={
                  ease((t - (word("shake", "The", 1) - at("shake"))) / 1.3) *
                  0.62
                }
              />
            </group>
            <Burst
              at={[0, 1, -6]}
              t={t}
              colors={["#f4ead2", "#d9c9a3", "#fff"]}
              n={60}
              power={14}
            />
            <Avatar
              look={TOBY}
              at={[1.5, 0, 5]}
              turn={Math.PI - 0.3}
              armsUp={0.5}
              time={now * 3}
            />
          </>
        )}
      </Shot>
      <Shot from={at("chicken") - 0.1} to={at("sign") - 0.1}>
        {(t, p) => {
          const face = ease((t - stood + 0.35) * 3);
          return (
            <>
              <Cam
                pos={[mix(4, -3, p), 5, mix(33, 30, p)]}
                look={[0, 11.5, -12]}
                fov={52}
                shake={t > stood && t < stood + 0.4 ? 0.3 : 0.05}
              />
              <Arena size={30} />
              <Castle
                morph={mix(0.62, 1, face)}
                flap={face * Math.sin(t * 13) * 0.3}
              />
              <Burst
                at={[0, 22, -8]}
                t={t - stood}
                colors={["#fff", "#ffcf2e", "#ff5d8f"]}
                n={70}
                power={17}
              />
              <Avatar
                look={TOBY}
                at={[-3, 0, 8]}
                turn={Math.PI}
                armsUp={0.7}
                time={now * 3}
              />
            </>
          );
        }}
      </Shot>
      <Shot from={at("sign") - 0.1} to={at("end") - 0.1}>
        {(t, p) => (
          <>
            <Cam
              pos={[0, mix(11, 12, p), mix(22, 14, ease(p))]}
              look={[0, 13.5, -10]}
              fov={50}
            />
            <Arena size={30} />
            <Castle morph={1} flap={Math.sin(t * 13) * 0.3} />
            <Sign
              at={[0, 12.4, -9.6]}
              w={10.4}
              text={MINE}
              bg="#8a4fe0"
              color="#ffe14d"
            />
          </>
        )}
      </Shot>
      <Shot from={at("end") - 0.1} to={END + 1}>
        {(t, p) => (
          <>
            <Cam
              pos={[mix(-1, 0.6, p), 4.8, mix(16, 14.5, p)]}
              look={[0, 4.2, 0]}
              fov={50}
              down={0.12}
            />
            <Arena />
            <group position={[0, 0, -36]}>
              <Castle morph={1} flap={Math.sin(t * 9) * 0.25} />
            </group>
            <Avatar
              look={ME}
              at={[-2.1, 0, 0]}
              turn={0.15}
              headTurn={t > word("end", "Would") - at("end") ? 0 : 0.5}
              mood="smirk"
              time={now}
            />
            <Avatar
              look={TOBY}
              at={[2.1, 0, 0]}
              turn={-0.6}
              reachL={0.8}
              reachR={0.8}
              mood="sad"
              time={now}
            />
          </>
        )}
      </Shot>
    </Stage>
  );
};

const Scores: React.FC = () => {
  const t = useSeconds();
  const first = word("score", "Ten");
  return (
    <div style={{ display: "flex", justifyContent: "center", gap: 30 }}>
      {[0, 1, 2].map((i) => {
        const p = ease((t - (word("score", "Ten", i) - first)) * 8);
        return (
          <div
            key={i}
            style={{
              width: 210,
              padding: "26px 0",
              textAlign: "center",
              borderRadius: 26,
              background: "#ffcf2e",
              color: "#14161c",
              fontSize: 130,
              lineHeight: 1,
              scale: String(p),
            }}
          >
            10
          </div>
        );
      })}
    </div>
  );
};

export const StolenCastle: React.FC = () => {
  const { fps } = useVideoConfig();
  const ready = useFontReady();
  const f = (s: number) => Math.round(s * fps);
  if (!ready) return null;
  const ten = word("score", "Ten");
  const giant = word("chicken", "giant");
  const would = word("end", "Would");
  return (
    <AbsoluteFill
      style={{ background: "linear-gradient(#2f8fe8, #9fdcff 55%, #fff2d0)" }}
    >
      <World />
      <Vignette strength={0.14} />

      <HookTitle
        name="Hook title"
        durationInFrames={f(at("build") - 0.1)}
        accent="#ffcf2e"
      >
        {"HE STOLE\nMY CASTLE"}
      </HookTitle>
      <Panel
        name="Scores"
        from={f(ten)}
        durationInFrames={f(at("point") - 0.1) - f(ten)}
      >
        <Scores />
      </Panel>
      <Bubble
        name="Judge line"
        from={f(at("ask") - 0.05)}
        durationInFrames={f(at("press") - 0.1) - f(at("ask") - 0.05)}
      >
        What does this do?
      </Bubble>
      <Flash
        name="Chicken reveal"
        from={f(giant)}
        durationInFrames={8}
        color="#ffffff"
      />
      <HookTitle
        name="Ending title"
        from={f(would)}
        durationInFrames={f(END + 0.6) - f(would)}
        accent="#ffcf2e"
      >
        {"FORGIVE\nHIM?"}
      </HookTitle>
      <StoryCaptions timing={timing} accent="#ffcf2e" quoteColor="#ffd6ea" />

      <Narration story="StolenCastle" music="music-hype" musicVolume={0.16} />
      <Sfx file="whoosh" at={at("build") - 0.1} volume={0.35} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Sfx
          key={i}
          file="pop"
          at={at("build") + 0.5 + i * 0.68}
          volume={0.3}
        />
      ))}
      <Sfx file="error" at={word("box", "box")} volume={0.3} />
      <Sfx file="pop" at={word("copy", "Just")} volume={0.4} />
      <Sfx file="whoosh" at={word("swap", "name") - 0.15} volume={0.4} />
      {[0, 1, 2].map((i) => (
        <Sfx key={i} file="badge" at={word("score", "Ten", i)} volume={0.3} />
      ))}
      <Sfx file="pop" at={at("ask") - 0.05} />
      <Sfx file="click" at={PRESS} volume={0.9} />
      <Sfx file="boom" at={at("shake") - 0.1} volume={0.6} />
      <Sfx file="riser" at={giant - 2.2} volume={0.3} />
      <Sfx file="win" at={giant} volume={0.5} />
      <Sfx file="laugh" at={at("sign") + 0.2} volume={0.35} />
      <Sfx file="pop" at={would} />
    </AbsoluteFill>
  );
};
