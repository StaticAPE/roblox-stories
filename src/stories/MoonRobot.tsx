import React from "react";
import {
  AbsoluteFill,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Avatar, Box, type Look } from "../kit/Avatar";
import { FONT, useFontReady } from "../kit/font";
import { MoonBase, Robot, Rocket } from "../kit/Moon";
import {
  Bubble,
  Flash,
  HookTitle,
  Panel,
  StoryCaptions,
  Vignette,
} from "../kit/Overlays";
import { Narration, Sfx } from "../kit/Sound";
import { cues, ease, mix, useSeconds } from "../kit/timing";
import {
  Burst,
  Cam,
  Clouds,
  Ground,
  Light,
  Shot,
  Sign,
  Stage,
  Tree,
} from "../kit/World";
import timing from "../timing/MoonRobot.json";

const { at, word } = cues(timing);
const END = timing.duration;
const PIP: Look = {
  skin: "#eebb95",
  shirt: "#f3f4f8",
  pants: "#3c6fe0",
  hair: "#c4472f",
};
const OLDER: Look = { ...PIP, shirt: "#ffcf2e", pants: "#37415c" };
const PASSER: Look = {
  skin: "#8a5a3c",
  shirt: "#d94f8a",
  pants: "#40345e",
  hat: "cap",
  hatColor: "#35c4c4",
};
const DAYS = ["DAY 1", "DAY 58", "DAY 300"];
const LATER = at("year") - 0.1;

/** The brand new game a year later: sunny park with a big gate. */
const Park: React.FC<{ readonly sign?: boolean }> = ({ sign = true }) => (
  <>
    <Light sun="#fff1d6" sky="#dff3ff" ground="#8fd08a" power={2.2} size={20} />
    <Ground color="#7bd36a" />
    <Clouds />
    <Box s={[7, 0.1, 60]} p={[0, 0.05, 0]} c="#f6e3b0" />
    {[-5.2, 5.2].map((x) => (
      <group key={x}>
        <Box s={[2.2, 12, 2.2]} p={[x, 6, -6]} c="#ff7fa8" />
        <Box s={[2.8, 1, 2.8]} p={[x, 12.2, -6]} c="#ffe27a" />
      </group>
    ))}
    <Box s={[12, 2.8, 1.6]} p={[0, 11, -6]} c="#7a5cf0" />
    {sign ? (
      <Sign
        at={[0, 11, -5.1]}
        w={9}
        text="NEW WORLD"
        color="#fff"
        bg="#7a5cf0"
      />
    ) : null}
    <Tree at={[-11, 0, -14]} />
    <Tree at={[12, 0, -16]} s={1.2} />
    <Rocket at={[-9, 0, -34]} color="#ff7fa8" s={1.5} />
    <Rocket at={[9, 0, -38]} color="#3fa7ff" s={1.8} />
  </>
);

const Bench: React.FC = () => (
  <group>
    <Box s={[9, 0.5, 2.2]} p={[0, 1.05, 0]} c="#e8742f" />
    {[-3.6, 3.6].map((x) => (
      <Box key={x} s={[0.6, 0.9, 1.8]} p={[x, 0.4, 0]} c="#8792a6" />
    ))}
  </group>
);

const World: React.FC = () => {
  const now = useSeconds();
  const last = word("hook", "Until") - at("hook");
  const sat = word("stay", "I");
  const knew = word("gate", "And");
  const darkAt = word("dark", "dark");
  return (
    <Stage>
      <Shot from={0} to={at("shop") - 0.1}>
        {(t, p) => (
          <>
            <Cam
              pos={[mix(1.4, 0, p), 4.9, mix(11.5, 9.6, ease(p))]}
              look={[0, 4.1, 0]}
              down={0.12}
            />
            <MoonBase sign={false} />
            <Robot
              wave={t < last ? t : undefined}
              headTilt={t > last ? 0.16 : 0}
              talk={t < last ? t : undefined}
              time={now}
            />
          </>
        )}
      </Shot>
      <Shot from={at("shop") - 0.1} to={at("line") - 0.1}>
        {(t, p) => (
          <>
            <Cam
              pos={[mix(-8, 5, p), mix(8, 6, p), mix(28, 23, p)]}
              look={[0, 5, -6]}
              fov={50}
            />
            <MoonBase size={26} />
            <Robot at={[0, 0, -2.5]} wave={t} time={now} />
            <Avatar
              look={PASSER}
              at={[mix(-9, 9, p), 0, 2]}
              turn={Math.PI / 2}
              walk={t}
              mood="blank"
            />
            <Rocket at={[-13, 0, -18]} color="#ff5a4a" s={1.2} />
            <Rocket at={[13, 0, -20]} color="#ffcf2e" s={1.2} />
          </>
        )}
      </Shot>
      <Shot from={at("line") - 0.1} to={at("back") - 0.1}>
        {(t, p) => (
          <>
            <Cam
              pos={[-0.8, 5, mix(10, 9, p)]}
              look={[0, 4.2, 0]}
              down={0.12}
            />
            <MoonBase sign={false} />
            <Robot wave={t} talk={t} happy time={now} />
          </>
        )}
      </Shot>
      <Shot from={at("back") - 0.1} to={at("warn") - 0.1}>
        {(t, p) => {
          const i = Math.min(2, Math.floor(p * 3));
          return (
            <>
              <Cam
                pos={[mix(-1, 1, p), 4.8, 15]}
                look={[0, 3.3, 0]}
                fov={50}
                down={0.1}
              />
              <MoonBase />
              <Avatar
                look={{
                  ...PIP,
                  shirt: ["#f3f4f8", "#ff8a3c", "#8a5cf0"][i],
                }}
                at={[-2.1, 0, 0]}
                turn={0.35}
                wave={t}
                mood={i === 1 ? "laugh" : "smile"}
                time={now}
              />
              <Robot at={[2.1, 0, 0]} turn={-0.35} happy time={now} />
            </>
          );
        }}
      </Shot>
      <Shot from={at("warn") - 0.1} to={at("stay") - 0.1}>
        {(_, p) => (
          <>
            <Cam
              pos={[mix(1, -1, p), 4.6, mix(16, 14.5, p)]}
              look={[0, 3.6, 0]}
              fov={50}
              down={0.15}
            />
            <MoonBase power={0.85} />
            <pointLight position={[0, 9, 5]} color="#ff4a4a" intensity={90} />
            <Avatar
              look={PIP}
              at={[-2.1, 0, 0]}
              turn={0.15}
              headTilt={0.1}
              mood="shock"
              time={now}
            />
            <Robot at={[2.1, 0, 0]} turn={-0.15} headTilt={-0.1} time={now} />
          </>
        )}
      </Shot>
      <Shot from={at("stay") - 0.1} to={sat - 0.1}>
        {(t) => (
          <>
            <Cam pos={[0, 5, 30]} look={[0, 11, -10]} fov={52} shake={0.12} />
            <MoonBase power={0.85} size={28} />
            {[-11, -4, 5, 12].map((x, i) => (
              <Rocket
                key={x}
                at={[x, Math.max(0, t - i * 0.12) ** 2 * 11, -18 - (i % 2) * 8]}
                color={["#ff5a4a", "#ffcf2e", "#8a5cf0", "#35c4a8"][i]}
                fire={0.8 + Math.sin(now * 40 + i) * 0.2}
                s={1.1}
              />
            ))}
            <Avatar look={PIP} at={[-2.6, 0, 6]} turn={Math.PI} time={now} />
          </>
        )}
      </Shot>
      <Shot from={sat - 0.1} to={at("new") - 0.1}>
        {(_, p) => (
          <>
            <Cam pos={[mix(-2, 1, p), 4.6, 15.5]} look={[0, 3.2, 0]} fov={50} />
            <MoonBase power={0.75} />
            <Bench />
            <Avatar
              look={PIP}
              at={[-2.1, 0, 0]}
              sit
              headTurn={0.5}
              mood="smile"
              time={now}
            />
            <Robot at={[2.1, 0, 0]} sit headTurn={-0.3} time={now} />
          </>
        )}
      </Shot>
      <Shot from={at("new") - 0.1} to={at("thanks") - 0.1}>
        {(_, p) => (
          <>
            <Cam
              pos={[mix(0, 0.5, ease(p)), 4.9, mix(15, 13.5, ease(p))]}
              look={[mix(0, 0.3, ease(p)), 3.6, 0]}
              fov={50}
            />
            <MoonBase power={0.65} />
            <Bench />
            <Avatar
              look={PIP}
              at={[-2.1, 0, 0]}
              sit
              headTurn={0.6}
              mood="blank"
              time={now}
            />
            <Robot
              at={[2.1, 0, 0]}
              sit
              headTurn={-0.75 * ease(p * 1.6)}
              time={now}
            />
          </>
        )}
      </Shot>
      <Shot from={at("thanks") - 0.1} to={at("dark") - 0.1}>
        {(t, p) => (
          <>
            <Cam
              pos={[0.6, 5.2, mix(8.4, 7.4, p)]}
              look={[1.7, 4.3, 0]}
              down={0.1}
            />
            <MoonBase sign={false} power={0.65} />
            <Bench />
            <Robot
              at={[1.9, 0, 0]}
              sit
              headTurn={-0.25}
              headTilt={0.12}
              happy
              talk={t < 0.9 ? t : undefined}
              time={now}
            />
          </>
        )}
      </Shot>
      <Shot from={at("dark") - 0.1} to={LATER}>
        {(t, p) => {
          const off = ease((t + at("dark") - 0.1 - darkAt + 0.15) * 4);
          return (
            <>
              <Cam
                pos={[0, mix(5, 6.5, p), mix(17, 24, ease(p))]}
                look={[0, 3.6, 0]}
                fov={50}
              />
              <MoonBase power={mix(0.65, 0.04, off)} />
              <Bench />
              <Avatar
                look={PIP}
                at={[-2.1, 0, 0]}
                sit
                headTurn={0.5}
                mood="sad"
              />
              <Robot
                at={[2.1, 0, 0]}
                sit
                headTurn={-0.3}
                happy
                glow={t + at("dark") > darkAt + 0.75 ? 0 : 1}
              />
            </>
          );
        }}
      </Shot>
      <Shot from={LATER} to={at("gate") - 0.1}>
        {(t, p) => (
          <>
            <Cam
              pos={[mix(5, -3, p), mix(7, 5.4, p), mix(23, 19, p)]}
              look={[0, 5.6, -3]}
              fov={50}
            />
            <Park />
            <Avatar
              look={OLDER}
              at={[0, 0, mix(-1, 6, p)]}
              walk={p < 0.9 ? t * 0.8 : undefined}
              headTurn={Math.sin(t * 2.2) * 0.5}
              mood="smile"
              time={now}
            />
          </>
        )}
      </Shot>
      <Shot from={at("gate") - 0.1} to={knew - 0.1}>
        {(t, p) => (
          <>
            <Cam
              pos={[mix(-1, 1, p), 4.9, mix(17, 15, p)]}
              look={[0, 3.8, 0]}
              fov={50}
            />
            <Park />
            <Avatar
              look={OLDER}
              at={[-2.2, 0, 1]}
              turn={0.9}
              mood={t > 0.9 ? "shock" : "blank"}
              time={now}
            />
            <Robot at={[2.2, 0, -0.5]} turn={-0.5} time={now} />
          </>
        )}
      </Shot>
      <Shot from={knew - 0.1} to={at("pip") - 0.1}>
        {(_, p) => (
          <>
            <Cam pos={[0.3, 5, mix(9, 7.6, ease(p))]} look={[0, 4.4, 0]} />
            <Park />
            <Avatar look={OLDER} mood="shock" time={now} />
          </>
        )}
      </Shot>
      <Shot from={at("pip") - 0.1} to={at("end") - 0.1}>
        {(t, p) => (
          <>
            <Cam
              pos={[-0.6, 5, mix(10, 8.8, p)]}
              look={[0, 4.2, 0]}
              down={0.12}
            />
            <Park />
            <Robot wave={t} talk={t < 1.5 ? t : undefined} happy time={now} />
            <Burst
              at={[0, 3, -2]}
              t={t - word("pip", "Pip") + at("pip")}
              colors={["#ffe27a", "#ff7fa8", "#7df9e6", "#fff"]}
              n={60}
              power={13}
            />
          </>
        )}
      </Shot>
      <Shot from={at("end") - 0.1} to={END + 1}>
        {(t, p) => (
          <>
            <Cam
              pos={[mix(1, -0.5, p), 4.8, mix(16, 14.5, p)]}
              look={[0, 3.6, 0]}
              fov={50}
              down={0.13}
            />
            <Park sign={false} />
            <Avatar
              look={OLDER}
              at={[-2.1, 0, 0]}
              turn={0.15}
              wave={t}
              mood="laugh"
              time={now}
            />
            <Robot at={[2.1, 0, 0]} turn={-0.15} wave={t} happy time={now} />
          </>
        )}
      </Shot>
    </Stage>
  );
};

/** Night sky until the story jumps a year ahead, then a sunny one. */
const Sky: React.FC = () => (
  <AbsoluteFill
    style={{
      background:
        useSeconds() < LATER
          ? "linear-gradient(#070818, #1a1c46 55%, #4a3f78)"
          : "linear-gradient(#4aa8f5, #b6e4ff 55%, #fff0f6)",
    }}
  />
);

const DayCount: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <div style={{ textAlign: "center", fontSize: 92, color: "#ffcf2e" }}>
      {DAYS[Math.min(2, Math.floor((frame / durationInFrames) * 3))]}
    </div>
  );
};

const Countdown: React.FC = () => {
  const s = 300 - Math.floor(useSeconds());
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ color: "#ff6a5e" }}>THIS GAME IS CLOSING</div>
      <div style={{ fontSize: 128, lineHeight: 1.1 }}>
        {Math.floor(s / 60)}:{String(s % 60).padStart(2, "0")}
      </div>
    </div>
  );
};

const FadeBlack: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000",
        opacity: interpolate(frame, [0, 12], [0, 1], {
          extrapolateRight: "clamp",
        }),
      }}
    />
  );
};

export const MoonRobot: React.FC = () => {
  const { fps } = useVideoConfig();
  const ready = useFontReady();
  const f = (s: number) => Math.round(s * fps);
  if (!ready) return null;
  const alarm = at("warn") + 0.3;
  const black = word("dark", "dark") + 0.55;
  return (
    <AbsoluteFill>
      <Sky />
      <World />
      <Vignette strength={0.26} />

      <HookTitle
        name="Hook title"
        durationInFrames={f(at("shop") - 0.1)}
        accent="#7df9e6"
      >
        {"THE ROBOT\nREMEMBERED"}
      </HookTitle>
      <Bubble
        name="Robot line"
        from={f(at("line") - 0.05)}
        durationInFrames={f(at("back") - 0.1) - f(at("line") - 0.05)}
      >
        Nice day to fly!
      </Bubble>
      <Panel
        name="Day counter"
        from={f(at("back") - 0.1)}
        durationInFrames={f(at("warn") - 0.1) - f(at("back") - 0.1)}
        style={{ left: 290, right: 290 }}
      >
        <DayCount />
      </Panel>
      <Panel
        name="Closing warning"
        from={f(alarm)}
        durationInFrames={f(at("stay") - 0.1) - f(alarm)}
      >
        <Countdown />
      </Panel>
      <Bubble
        name="You stayed"
        from={f(at("thanks") - 0.05)}
        durationInFrames={f(at("dark") - 0.1) - f(at("thanks") - 0.05)}
      >
        You stayed.
      </Bubble>
      <AbsoluteFill from={f(black)} durationInFrames={f(LATER) - f(black)}>
        <FadeBlack />
      </AbsoluteFill>
      <Flash
        name="New game"
        from={f(LATER)}
        durationInFrames={8}
        color="#ffffff"
      />
      <Interactive.Div
        name="One year later"
        from={f(LATER)}
        durationInFrames={f(word("year", "a")) - f(LATER)}
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          top: 250,
          textAlign: "center",
          fontFamily: FONT,
          fontSize: 104,
          color: "#fff",
          WebkitTextStroke: "22px #0b0d12",
          paintOrder: "stroke fill",
        }}
      >
        1 YEAR LATER
      </Interactive.Div>
      <Bubble
        name="Robot remembers"
        from={f(at("pip") - 0.05)}
        durationInFrames={f(at("end") - 0.1) - f(at("pip") - 0.05)}
      >
        Nice day to fly, Pip.
      </Bubble>
      <HookTitle
        name="Ending title"
        from={f(at("end"))}
        durationInFrames={f(END + 0.6) - f(at("end"))}
        accent="#ffe14d"
      >
        {"WHO WAS\nYOURS?"}
      </HookTitle>
      <StoryCaptions timing={timing} accent="#ffe14d" quoteColor="#7df9e6" />

      <Narration story="MoonRobot" music="music-warm" musicVolume={0.2} />
      <Sfx file="whoosh" at={at("shop") - 0.1} volume={0.3} />
      <Sfx file="pop" at={at("line") - 0.05} />
      {[0, 1, 2].map((i) => (
        <Sfx
          key={i}
          file="pop"
          at={mix(at("back") - 0.1, at("warn") - 0.1, i / 3)}
          volume={0.3}
        />
      ))}
      <Sfx file="error" at={alarm} volume={0.4} />
      <Sfx file="error" at={alarm + 0.6} volume={0.3} />
      <Sfx file="lava" at={at("stay") - 0.1} volume={0.5} />
      <Sfx file="whoosh" at={at("stay") + 0.4} volume={0.45} />
      <Sfx file="pop" at={at("thanks") - 0.05} volume={0.4} />
      <Sfx file="boom" at={word("dark", "dark")} volume={0.45} />
      <Sfx file="win" at={LATER} volume={0.35} />
      <Sfx file="pop" at={at("pip") - 0.05} />
      <Sfx file="badge" at={word("pip", "Pip")} volume={0.5} />
      <Sfx file="pop" at={at("end")} volume={0.4} />
    </AbsoluteFill>
  );
};
