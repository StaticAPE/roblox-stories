import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { Avatar, Box, type Look } from "../kit/Avatar";
import { useFontReady } from "../kit/font";
import {
  Boat,
  Island,
  Lighthouse,
  RedLights,
  Sea,
  SeaGiant,
} from "../kit/Ocean";
import {
  Flash,
  HookTitle,
  Panel,
  StoryCaptions,
  Vignette,
} from "../kit/Overlays";
import { Narration, Sfx } from "../kit/Sound";
import { clamp01, cues, ease, mix, useSeconds } from "../kit/timing";
import { Cam, Light, Shot, Sign, Stage, Stars } from "../kit/World";
import timing from "../timing/LighthouseRule.json";

const { at, word } = cues(timing);
const END = timing.duration;
const ME: Look = {
  skin: "#c98f63",
  shirt: "#ffc21f",
  pants: "#2c4a7a",
  hat: "beanie",
  hatColor: "#ff6a3d",
};
const KEEPERS: { look: Look; tag: string }[] = [
  {
    look: {
      skin: "#f0c8a0",
      shirt: "#3fae6a",
      pants: "#4a3b2c",
      hair: "#d8742a",
    },
    tag: "#38",
  },
  {
    look: {
      skin: "#8a5a3c",
      shirt: "#e2558f",
      pants: "#e9e6da",
      hat: "cap",
      hatColor: "#35c4c4",
    },
    tag: "#39",
  },
  {
    look: {
      skin: "#a9c7e8",
      shirt: "#f3f0e6",
      pants: "#7a4fd0",
      hair: "#22252f",
    },
    tag: "#40",
  },
];
const TOP = 1.6; // island surface
const OFF = at("click") + 0.12;
const ON = word("back", "back") + 0.1;

const Outside: React.FC<{
  readonly on: boolean;
  readonly drift?: number;
  /** Lighthouse in the distance, with a pier in front. */
  readonly far?: boolean;
}> = ({ on, drift, far }) => {
  const now = useSeconds();
  return (
    <>
      <Stars />
      <fog attach="fog" args={[on ? "#16364f" : "#07131f", 50, 170]} />
      <Light
        focus={[0, 0, -4]}
        power={on ? 1.8 : 0.9}
        sun={on ? "#ffe6b0" : "#8fb4ff"}
        sky={on ? "#a9d4ff" : "#7fa0d8"}
        ground="#1d4a5c"
        ambient={on ? 1.5 : 1.7}
        size={34}
      />
      <Sea dark={!on} drift={drift} />
      {far ? <Box s={[12, 0.6, 9]} p={[0, -0.1, 0]} c="#9a6b43" /> : null}
      <group position={far ? [6, 0, -38] : [0, 0, 0]} scale={far ? 0.54 : 1}>
        <Island />
        <Lighthouse at={[0, TOP, -12]} on={on} angle={now * 1.3 + 0.5} />
      </group>
    </>
  );
};

/** The room at the top, with an open window onto the sea. */
const LampRoom: React.FC<{
  readonly on: boolean;
  readonly lever?: number;
  readonly lamp?: boolean;
  readonly eyes?: number;
}> = ({ on, lever = 0, lamp = true, eyes = 1 }) => (
  <>
    <Stars />
    <Light
      power={on ? 2 : 1.3}
      sun={on ? "#ffe2a0" : "#8fb4ff"}
      sky={on ? "#fff0cc" : "#7a9ae0"}
      ground={on ? "#8a6a4a" : "#2a3a5a"}
      ambient={on ? 1.6 : 1.9}
    />
    <Sea y={-6} dark={!on} />
    <RedLights at={[0, -4.5, -62]} open={eyes} s={1.25} />
    <Box s={[26, 0.6, 20]} p={[0, -0.3, 2]} c="#9a6b43" />
    {[-6, -3, 0, 3, 6].map((x) => (
      <Box key={x} s={[0.12, 0.04, 20]} p={[x, 0.02, 2]} c="#6f4a2c" />
    ))}
    <Box s={[26, 1.7, 0.7]} p={[0, 0.85, -7]} c="#d8402f" />
    <Box s={[26, 0.35, 1.2]} p={[0, 1.8, -7]} c="#f3f0e6" />
    {[-8.4, 8.4].map((x) => (
      <Box key={x} s={[0.7, 12, 0.7]} p={[x, 6, -7]} c="#f3f0e6" />
    ))}
    {lamp ? (
      <group position={[0, 0, -4.6]}>
        <Box s={[4, 1.6, 2.6]} p={[0, 0.8, 0]} c="#3b4456" />
        <mesh position={[0, 4.9, 0]}>
          <cylinderGeometry args={[1.9, 1.9, 6.6, 14]} />
          <meshBasicMaterial color={on ? "#fff0a8" : "#24303f"} />
        </mesh>
        {[2.6, 4.9, 7.2].map((y) => (
          <mesh key={y} position={[0, y, 0]}>
            <cylinderGeometry args={[2.05, 2.05, 0.24, 14]} />
            <meshStandardMaterial color="#c08a2e" />
          </mesh>
        ))}
        <Box s={[4, 0.9, 2.6]} p={[0, 8.6, 0]} c="#3b4456" />
      </group>
    ) : null}
    <Switch lever={lever} />
  </>
);

/** Pedestal with a big red lever: lever 0 = up (on), 1 = down (off). */
const Switch: React.FC<{ readonly lever: number }> = ({ lever }) => (
  <group position={[2.4, 0, 0]}>
    <Box s={[1.5, 2.6, 1.3]} p={[0, 1.3, 0]} c="#4b566b" />
    <Box s={[1.9, 0.4, 1.7]} p={[0, 2.7, 0]} c="#ffc53d" />
    <group position={[0, 2.9, 0]} rotation={[0, 0, mix(0.35, -1.1, lever)]}>
      <Box s={[0.32, 1.7, 0.32]} p={[0, 0.8, 0]} c="#d5dbe6" />
      <Box s={[0.9, 0.9, 0.9]} p={[0, 1.9, 0]} c="#ff2f3f" glow={0.4} />
    </group>
  </group>
);

const World: React.FC = () => {
  const now = useSeconds();
  const hookOff = word("hook", "off");
  const blink = word("dark", "blinked") - at("dark");
  const list = word("back", "And");
  const ask = word("end", "So", 1);
  return (
    <Stage>
      <Shot from={0} to={at("island") - 0.1}>
        {(t, p) => {
          const on = t < hookOff || t > hookOff + 0.75;
          return (
            <>
              <Cam
                pos={[mix(1, 0, p), 5, mix(15, 13, ease(p))]}
                look={[0, 4, 0]}
                fov={52}
                down={0.1}
              />
              <Outside on={on} far />
              <Avatar
                look={ME}
                at={[-1.5, 0.2, 0]}
                mood={t > hookOff ? "shock" : "blank"}
                time={now}
              />
              <RedLights at={[0, 1.6, -44]} s={on ? 0.7 : 1.6} />
            </>
          );
        }}
      </Shot>
      <Shot from={at("island") - 0.1} to={at("boat") - 0.1}>
        {(_, p) => (
          <>
            <Cam
              pos={[mix(-30, 14, p), mix(20, 13, p), 50]}
              look={[0, 15, -8]}
              fov={50}
            />
            <Outside on />
            <RedLights at={[0, 1, -60]} s={0.8} />
          </>
        )}
      </Shot>
      <Shot from={at("boat") - 0.1} to={at("door") - 0.1}>
        {(t, p) => {
          const look = t > word("boat", "past") - at("boat");
          return (
            <>
              <Cam
                pos={[mix(-2, 2, p), 5.2, 16]}
                look={[0, 4.1, 0]}
                fov={50}
                down={0.04}
              />
              <Stars />
              <fog attach="fog" args={["#16364f", 50, 170]} />
              <Light sun="#ffe6b0" sky="#a9d4ff" ground="#1d4a5c" power={1.8} />
              <Sea drift={-7} />
              <RedLights at={[0, 1.2, -26]} s={0.8} shift={mix(9, -7, p)} />
              <Boat>
                <Avatar
                  look={ME}
                  at={[-0.6, 1.5, 0]}
                  turn={look ? 0.15 : 0.7}
                  headTurn={look ? -0.55 : 0}
                  mood={look ? "smirk" : "smile"}
                  time={now}
                />
              </Boat>
            </>
          );
        }}
      </Shot>
      <Shot from={at("door") - 0.1} to={at("switch") - 0.1}>
        {(_, p) => (
          <>
            <Cam
              pos={[mix(0.6, -0.4, p), 5.6, mix(11.5, 10, p)]}
              look={[-0.6, 5, -6]}
              fov={50}
            />
            <Outside on />
            <Sign
              at={[0, TOP + 8.2, -6.7]}
              w={7}
              text="KEEP IT ON"
              bg="#1c222e"
              color="#ffd83d"
            />
            <Avatar
              look={ME}
              at={[-2.9, TOP, -4.6]}
              turn={0.5}
              headTurn={0.3}
              mood="blank"
              time={now}
            />
          </>
        )}
      </Shot>
      <Shot from={at("switch") - 0.1} to={at("names") - 0.1}>
        {(t, p) => (
          <>
            <Cam
              pos={[mix(1.4, 0.2, p), 4.8, 14]}
              look={[0.1, 3.2, 0]}
              fov={50}
              down={0.13}
            />
            <LampRoom on />
            <Avatar
              look={ME}
              at={[-2.1, 0, 0]}
              turn={0.5}
              mood={t > 1.2 ? "blank" : "smile"}
              time={now}
            />
          </>
        )}
      </Shot>
      <Shot from={at("names") - 0.1} to={at("lamp") - 0.1}>
        {(t, p) => {
          const k = KEEPERS[Math.min(2, Math.floor(p * 3))];
          return (
            <>
              <Cam
                pos={[mix(-1, 1, p), 4.6, 14]}
                look={[0.1, 3.4, 0]}
                fov={50}
                down={0.05}
              />
              <LampRoom on />
              <Avatar
                look={k.look}
                at={[-2, 0, 0]}
                turn={0.2}
                mood="blank"
                tag={k.tag}
                tagColor="#ffd83d"
                time={t}
              />
            </>
          );
        }}
      </Shot>
      <Shot from={at("lamp") - 0.1} to={at("click") - 0.1}>
        {(_, p) => (
          <>
            <Cam
              pos={[0.4, 4.8, mix(13, 11.5, p)]}
              look={[0, 3.6, 0]}
              fov={50}
            />
            <LampRoom on />
            <Avatar
              look={ME}
              at={[-1.5, 0, 0]}
              turn={0.2}
              mood="smirk"
              headTilt={0.12}
              reachL={0}
              armsUp={0.18 * Math.sin(p * Math.PI)}
              time={now}
            />
          </>
        )}
      </Shot>
      <Shot from={at("click") - 0.1} to={at("dark") - 0.1}>
        {(t) => {
          const off = t + at("click") - 0.1 > OFF;
          return (
            <>
              <Cam
                pos={[1.2, 5, 9.5]}
                look={[1, 3.6, 0]}
                fov={50}
                shake={off && t < 0.7 ? 0.1 : 0}
              />
              <LampRoom on={!off} lever={ease((t - 0.08) * 7)} />
              <Avatar
                look={ME}
                at={[-0.6, 0, -0.2]}
                turn={0.45}
                reachR={0.95}
                mood={off ? "blank" : "smirk"}
              />
            </>
          );
        }}
      </Shot>
      <Shot from={at("dark") - 0.1} to={at("eyes") - 0.1}>
        {(t, p) => (
          <>
            <Cam
              pos={[1.2, 5.6, mix(13, 10, ease(p))]}
              look={[0.6, mix(3.4, 3, p), -7]}
              fov={50}
            />
            <LampRoom
              on={false}
              lever={1}
              lamp={false}
              eyes={
                t > blink ? Math.abs(1 - clamp01((t - blink) / 0.36) * 2) : 1
              }
            />
            <Avatar look={ME} at={[-1.5, 0, -3.5]} turn={Math.PI} time={now} />
          </>
        )}
      </Shot>
      <Shot from={at("eyes") - 0.1} to={at("twist") - 0.1}>
        {(t, p) => {
          const up = ease((t - (word("eyes", "They", 1) - at("eyes"))) * 1.6);
          return (
            <>
              <Cam
                pos={[0, 5, mix(24, 20, p)]}
                look={[0, 6, -12]}
                fov={52}
                shake={0.05 + up * 0.14}
              />
              <Stars />
              <Light
                sun="#8fb4ff"
                sky="#8fb0e8"
                ground="#1d4a5c"
                power={1.2}
                ambient={1.3}
                size={30}
              />
              <Sea dark />
              <SeaGiant
                at={[0, mix(-1.5, 3, up), -12]}
                open={t > 0.35 && t < 0.5 ? 0 : 1}
              />
              <SeaGiant at={[-15, mix(-4, 2, up), -34]} turn={0.25} />
              <SeaGiant at={[15, mix(-4, 2, up), -34]} turn={-0.25} />
            </>
          );
        }}
      </Shot>
      <Shot from={at("twist") - 0.1} to={at("back") - 0.1}>
        {(_, p) => (
          <>
            <Cam
              pos={[mix(-8, 5, p), 11, mix(54, 47, p)]}
              look={[0, 15, -10]}
              fov={52}
              shake={0.08}
            />
            <Outside on={false} />
            <SeaGiant at={[-17, 7, mix(-46, -30, p)]} turn={0.3} s={1.5} />
            <SeaGiant at={[17, 7, mix(-46, -30, p)]} turn={-0.3} s={1.5} />
          </>
        )}
      </Shot>
      <Shot from={at("back") - 0.1} to={list - 0.1}>
        {(t) => {
          const on = t + at("back") - 0.1 > ON;
          return (
            <>
              <Cam
                pos={[1, 4.8, 10.5]}
                look={[0.7, 3.6, 0]}
                fov={50}
                shake={0.12}
              />
              <LampRoom
                on={on}
                lever={1 - ease((t + at("back") + 0.05 - ON) * 7)}
              />
              <Avatar
                look={ME}
                at={[-0.8, 0, -0.2]}
                turn={0.4}
                reachR={1}
                mood="shock"
              />
            </>
          );
        }}
      </Shot>
      <Shot from={list - 0.1} to={at("end") - 0.1}>
        {(t, p) => (
          <>
            <Cam
              pos={[0, 4.6, mix(13.5, 12, p)]}
              look={[0, 3.4, 0]}
              fov={50}
              down={0.15}
            />
            <LampRoom on />
            <Avatar
              look={ME}
              at={[-1.2, 0, 0]}
              turn={0.1}
              mood={t > word("back", "Mine") - list ? "shock" : "blank"}
              time={now}
            />
          </>
        )}
      </Shot>
      <Shot from={at("end") - 0.1} to={ask - 0.1}>
        {(_, p) => (
          <>
            <Cam
              pos={[mix(-2, 1, p), 4.8, mix(12, 14, p)]}
              look={[0, 3.2, 0]}
              fov={50}
            />
            <LampRoom on />
            <Avatar
              look={ME}
              at={[-1.2, 0, 0.5]}
              mood="sad"
              tag="#41"
              tagColor="#ffd83d"
              time={now}
            />
          </>
        )}
      </Shot>
      <Shot from={ask - 0.1} to={END + 1}>
        {(t, p) => (
          <>
            <Cam
              pos={[-0.3, 5, mix(10.5, 8.5, ease(p))]}
              look={[-0.3, 4, 0]}
              fov={50}
              down={0.12}
            />
            <LampRoom on />
            <Avatar look={ME} at={[-0.3, 0, 0]} mood="smile" wave={t} />
          </>
        )}
      </Shot>
    </Stage>
  );
};

const Keeper: React.FC<{
  readonly n: number;
  readonly name: string;
  readonly you?: boolean;
}> = ({ n, name, you }) => (
  <div
    style={{
      display: "flex",
      gap: 28,
      background: you ? "#ffd83d" : "rgba(255,255,255,.09)",
      color: you ? "#14161c" : "#fff",
      borderRadius: 18,
      padding: "10px 26px",
      marginTop: 14,
    }}
  >
    <span style={{ opacity: 0.6 }}>{n}</span>
    <span>{name}</span>
  </div>
);

export const LighthouseRule: React.FC = () => {
  const { fps } = useVideoConfig();
  const ready = useFontReady();
  const f = (s: number) => Math.round(s * fps);
  if (!ready) return null;
  const list = word("switch", "And");
  const added = word("back", "And");
  const ask = word("end", "So", 1);
  return (
    <AbsoluteFill
      style={{ background: "linear-gradient(#050d1e, #0f2c4a 45%, #1d5a72)" }}
    >
      <World />
      <Vignette strength={0.5} />

      <HookTitle
        name="Hook title"
        durationInFrames={f(at("island") - 0.1)}
        accent="#ffd83d"
      >
        {"DON'T TURN\nIT OFF"}
      </HookTitle>
      <Panel
        name="Keeper list"
        from={f(list)}
        durationInFrames={f(at("names") - 0.1) - f(list)}
        style={{ top: 190 }}
      >
        <div style={{ color: "#ffd83d" }}>LIGHT KEEPERS</div>
        <Keeper n={38} name="MossyKite22" />
        <Keeper n={39} name="TinCanTuba" />
        <Keeper n={40} name="OwlOnToast" />
      </Panel>
      <Flash
        name="Eyes cut"
        from={f(at("eyes") - 0.1)}
        durationInFrames={8}
        color="#ff3340"
      />
      <Flash
        name="Light returns"
        from={f(ON)}
        durationInFrames={8}
        color="#fff2b0"
      />
      <Panel
        name="New keeper"
        from={f(added)}
        durationInFrames={f(at("end") - 0.1) - f(added)}
        style={{ top: 190 }}
      >
        <div style={{ color: "#ffd83d" }}>LIGHT KEEPERS</div>
        <Keeper n={39} name="TinCanTuba" />
        <Keeper n={40} name="OwlOnToast" />
        <NewKeeper after={word("back", "name") - added} />
      </Panel>
      <HookTitle
        name="Ending title"
        from={f(ask)}
        durationInFrames={f(END + 0.6) - f(ask)}
        accent="#ffd83d"
      >
        {"KEEPER #42\nIS... YOU?"}
      </HookTitle>
      <StoryCaptions timing={timing} accent="#ffd83d" />

      <Narration
        story="LighthouseRule"
        music="music-horror"
        musicVolume={0.3}
      />
      <Sfx file="click" at={word("hook", "off")} />
      <Sfx file="whoosh" at={at("island") - 0.1} volume={0.35} />
      <Sfx file="whoosh" at={at("boat") - 0.1} volume={0.3} />
      <Sfx file="pop" at={list} />
      <Sfx file="pop" at={at("names")} volume={0.3} />
      <Sfx file="riser" at={at("click") - 2.2} volume={0.25} />
      <Sfx file="click" at={OFF} volume={0.8} />
      <Sfx file="boom" at={OFF + 0.05} volume={0.5} />
      <Sfx file="glitch" at={word("dark", "blinked")} volume={0.2} />
      <Sfx file="boom" at={word("eyes", "They", 1)} volume={0.85} />
      <Sfx file="riser" at={ON - 2.2} volume={0.3} />
      <Sfx file="click" at={ON} volume={0.8} />
      <Sfx file="pop" at={added} />
      <Sfx file="badge" at={word("back", "name")} volume={0.4} />
      <Sfx file="pop" at={ask} />
    </AbsoluteFill>
  );
};

const NewKeeper: React.FC<{ readonly after: number }> = ({ after }) =>
  useSeconds() >= after ? <Keeper n={41} name="YOU" you /> : null;
