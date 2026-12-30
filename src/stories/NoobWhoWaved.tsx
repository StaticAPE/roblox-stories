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
import { cues, dropIn, ease, hop, mix, useSeconds } from "../kit/timing";
import {
  Burst,
  Cam,
  Clouds,
  Ground,
  House,
  Light,
  Platform,
  Shot,
  Stage,
  Tree,
} from "../kit/World";
import timing from "../timing/NoobWhoWaved.json";

const { at, word } = cues(timing);
const END = timing.duration;
const NOOB: Look = { skin: "#f7d23e", shirt: "#1f6fe0", pants: "#7fbf3a" };
const OWNER: Look = { ...NOOB, hat: "crown" };
const ME: Look = {
  skin: "#e8b48a",
  shirt: "#ff7a2f",
  pants: "#3a4256",
  hair: "#2b1c14",
};
const BULLY_A: Look = {
  skin: "#d99a6c",
  shirt: "#1b1d26",
  pants: "#8a1f2d",
  hat: "cap",
  hatColor: "#d3202f",
};
const BULLY_B: Look = {
  skin: "#f0c8a0",
  shirt: "#7a35d6",
  pants: "#22252f",
  hat: "beanie",
  hatColor: "#7a35d6",
};
const NEWBIE: Look = { skin: "#c9ccd3", shirt: "#c9ccd3", pants: "#a9adb8" };

const Town: React.FC<{ readonly evening?: boolean }> = ({ evening }) => (
  <>
    <Light
      sun={evening ? "#ffb070" : "#fff1d6"}
      power={evening ? 2.1 : 2.2}
      sky={evening ? "#ffd9c0" : "#d6ecff"}
      ambient={1.6}
    />
    <Ground color={evening ? "#8a9a4a" : "#63b84e"} />
    <Clouds color={evening ? "#ffd2b0" : "#ffffff"} />
    <House at={[-15, 0, -20]} wall="#f2b84b" roof="#c4473a" turn={0.35} />
    <House at={[0, 0, -30]} wall="#e96f8c" roof="#5a4fb0" />
    <House at={[15, 0, -20]} wall="#7cc4ea" roof="#2f5fa8" turn={-0.35} />
    <Tree at={[-9, 0, -11]} />
    <Tree at={[9.5, 0, -12]} s={0.9} />
    <Tree at={[-20, 0, -7]} s={1.2} />
    <Tree at={[21, 0, -6]} s={1.1} />
    <Tree at={[6, 0, -36]} s={1.5} />
    <Platform
      at={[0, 0.3, 0]}
      size={[9, 0.6, 9]}
      color="#d8dde6"
      edge="#3fa7ff"
    />
  </>
);

const Y = 0.3; // top of the spawn pad

const World: React.FC = () => {
  const now = useSeconds();
  const gone = word("days", "Then");
  const reveal = word("owner", "The", 1);
  return (
    <Stage>
      <Shot from={0} to={at("spawn") - 0.1}>
        {(_, p) => (
          <>
            <Cam
              pos={[mix(1.5, 0, p), 5, mix(15, 11.5, ease(p))]}
              look={[0, 2.9, 0]}
              down={0.1}
            />
            <Town />
            <Avatar
              look={NOOB}
              at={[0, Y, 1]}
              mood="sad"
              lean={0.12}
              time={now}
            />
            <Avatar
              look={BULLY_A}
              at={[-3.1, Y, -1.6]}
              turn={0.7}
              mood="laugh"
              reachL={1}
              time={now * 3}
            />
            <Avatar
              look={BULLY_B}
              at={[3.1, Y, -1.6]}
              turn={-0.7}
              mood="laugh"
              reachR={1}
              time={now * 3}
            />
          </>
        )}
      </Shot>
      <Shot from={at("spawn") - 0.1} to={at("laugh") - 0.1}>
        {(t, p) => (
          <>
            <Cam
              pos={[mix(-5, 4, p), 4.6, 13]}
              look={[0, 2.9, 0]}
              down={0.04}
            />
            <Town />
            <Avatar
              look={NOOB}
              at={[0, Y, 0]}
              wave={t}
              tag="Noob_2009"
              time={now}
            />
            <Avatar
              look={BULLY_B}
              at={[mix(-9, 8, p), 0, 6]}
              turn={Math.PI / 2}
              walk={t}
              mood="blank"
            />
            <Avatar
              look={NEWBIE}
              at={[mix(9, -9, p), 0, -6.5]}
              turn={-Math.PI / 2}
              walk={t}
              mood="blank"
            />
          </>
        )}
      </Shot>
      <Shot from={at("laugh") - 0.1} to={at("new") - 0.1}>
        {(t, p) => (
          <>
            <Cam
              pos={[mix(0.8, -0.4, p), 4.2, mix(13.5, 12, p)]}
              look={[0, 3, 0]}
              down={0.09}
            />
            <Town />
            <Avatar
              look={BULLY_A}
              at={[-2, Y + Math.abs(Math.sin(t * 9)) * 0.25, 0]}
              turn={0.15}
              mood={t > at("bully") - at("laugh") ? "smirk" : "laugh"}
              reachR={t > at("bully") - at("laugh") ? 1 : 0}
              time={t * 4}
            />
            <Avatar
              look={BULLY_B}
              at={[2, Y + Math.abs(Math.cos(t * 9)) * 0.25, -1]}
              turn={-0.2}
              mood="laugh"
              time={t * 4}
            />
          </>
        )}
      </Shot>
      <Shot from={at("new") - 0.1} to={at("gift") - 0.1}>
        {(t, p) => (
          <>
            <Cam
              pos={[mix(2, -1, p), 4.4, mix(14, 11, p)]}
              look={[0, 2.8, 0]}
              down={0.1}
            />
            <Town />
            <Avatar
              look={ME}
              at={[0, Y + dropIn(t, 0), 0]}
              mood={t > 1.2 ? "sad" : "blank"}
              headTurn={Math.sin(t * 2) * 0.35}
              time={now}
            />
            <Burst at={[0, Y, 0]} t={t - 0.45} colors={["#fff", "#3fa7ff"]} />
          </>
        )}
      </Shot>
      <Shot from={at("gift") - 0.1} to={at("quote") - 0.1}>
        {(t, p) => (
          <>
            <Cam
              pos={[mix(-1.5, 1, p), 4.6, 12.5]}
              look={[0, 2.8, 0]}
              fov={52}
            />
            <Town />
            <Avatar
              look={NOOB}
              at={[-2.3, Y, 0]}
              turn={1.15}
              reachR={ease(t * 3)}
              sword
              mood="smile"
              time={now}
            />
            <Avatar
              look={ME}
              at={[2.3, Y, 0]}
              turn={-1.15}
              mood={t > 0.7 ? "smile" : "blank"}
              reachL={ease((t - 0.9) * 3) * 0.8}
              time={now}
            />
          </>
        )}
      </Shot>
      <Shot from={at("quote") - 0.1} to={at("days") - 0.1}>
        {(_, p) => (
          <>
            <Cam
              pos={[0.8, 4.9, mix(8.6, 7.2, ease(p))]}
              look={[0, 4, 0]}
              down={0.1}
            />
            <Town />
            <Avatar look={NOOB} at={[0, Y, 0]} headTilt={0.1} time={now} />
          </>
        )}
      </Shot>
      <Shot from={at("days") - 0.1} to={gone - 0.1}>
        {(t) => (
          <>
            <Cam pos={[Math.sin(t) * 2, 3.8, 14.5]} look={[0, 2.9, 0]} />
            <Town evening={t > 1} />
            <Avatar
              look={NOOB}
              at={[-2, Y + hop(t, 0.9, 1.8, 0.6), 0]}
              walk={t}
              turn={0.15}
              mood="laugh"
            />
            <Avatar
              look={ME}
              at={[2, Y + hop(t, 1.05, 1.8, 0.6), 0]}
              walk={t + 0.2}
              turn={-0.15}
              mood="laugh"
              sword
            />
          </>
        )}
      </Shot>
      <Shot from={gone - 0.1} to={at("badge") - 0.1}>
        {(_, p) => (
          <>
            <Cam
              pos={[0, mix(5, 7, p), mix(15, 21, ease(p))]}
              look={[0, 2.2, 0]}
            />
            <Town evening />
            <Avatar
              look={ME}
              at={[2.8, Y, 1]}
              turn={-1.9}
              headTurn={-0.2}
              mood="sad"
              sword
              time={now}
            />
          </>
        )}
      </Shot>
      <Shot from={at("badge") - 0.1} to={at("me") - 0.12}>
        {(t, p) => (
          <>
            <Cam
              pos={[0, 3.6, mix(13, 11, p)]}
              look={[0, 3.1, 0]}
              down={0.14}
            />
            <Town evening />
            <Avatar
              look={ME}
              at={[0, Y, 0]}
              mood={t > 0.4 ? "shock" : "sad"}
              time={now}
            />
          </>
        )}
      </Shot>
      <Shot from={at("me") - 0.12} to={at("owner") - 0.1}>
        {(_, p) => (
          <>
            <Cam pos={[0, 4.9, mix(7, 5.4, p)]} look={[0, 4.2, 0]} />
            <Town evening />
            <Avatar look={ME} at={[0, Y, 0]} mood="shock" />
          </>
        )}
      </Shot>
      <Shot from={at("owner") - 0.1} to={reveal - 0.1}>
        {(_, p) => (
          <>
            <Cam
              pos={[1.5, 4.2, mix(12, 10.4, p)]}
              look={[0, 2.9, 0]}
              down={0.14}
            />
            <Town evening />
            <Avatar
              look={ME}
              at={[0, Y, 0]}
              mood="blank"
              reachR={0.7}
              time={now}
            />
          </>
        )}
      </Shot>
      <Shot from={reveal - 0.1} to={at("built") - 0.1}>
        {(t, p) => (
          <>
            <Cam
              pos={[mix(-3.5, 2.5, p), 2.6, mix(13.5, 11, p)]}
              look={[0, 4.4, 0]}
              down={0.08}
            />
            <Town />
            <group position={[0, 6, -7]} rotation={[0, 0, t * 0.35]}>
              {new Array(12).fill(0).map((_, i) => (
                <mesh key={i} rotation={[0, 0, (i / 12) * Math.PI * 2]}>
                  <planeGeometry args={[1.1, 60]} />
                  <meshBasicMaterial
                    color="#ffe48a"
                    transparent
                    opacity={0.32}
                  />
                </mesh>
              ))}
            </group>
            <Box s={[5, 1, 5]} p={[0, 0.8, 0]} c="#ffc62e" glow={0.25} />
            <Box s={[3.6, 0.8, 3.6]} p={[0, 1.7, 0]} c="#ffd75e" glow={0.25} />
            <Avatar
              look={OWNER}
              at={[0, 2.1 + dropIn(t, 0, 5, 0.35), 0]}
              mood="smile"
              armsUp={ease((t - 0.5) * 3) * 0.75}
              time={now}
            />
            <Burst
              at={[0, 3, 0]}
              t={t - 0.35}
              colors={["#ffd75e", "#fff", "#ff7ab6", "#4fd8ff"]}
              n={60}
              power={14}
            />
          </>
        )}
      </Shot>
      <Shot from={at("built") - 0.1} to={at("end") - 0.1}>
        {(_, p) => (
          <>
            <Cam
              pos={[mix(1, 7, p), mix(5, 17, ease(p)), mix(12, 34, ease(p))]}
              look={[0, mix(3, 2, p), mix(0, -4, p)]}
            />
            <Town />
            <Avatar
              look={OWNER}
              at={[-1.6, Y, 0]}
              turn={0.25}
              mood="smile"
              time={now}
            />
            <Avatar
              look={ME}
              at={[1.6, Y, 0]}
              turn={-0.25}
              mood="smile"
              time={now}
            />
          </>
        )}
      </Shot>
      <Shot from={at("end") - 0.1} to={END + 1}>
        {(t, p) => (
          <>
            <Cam
              pos={[mix(-2, 1.5, p), 4.4, mix(14, 11.5, p)]}
              look={[0, 2.8, 0]}
              down={0.12}
            />
            <Town />
            <Avatar look={ME} at={[0, Y, 0]} mood="smile" wave={t} time={now} />
          </>
        )}
      </Shot>
    </Stage>
  );
};

export const NoobWhoWaved: React.FC = () => {
  const { fps } = useVideoConfig();
  const ready = useFontReady();
  const f = (s: number) => Math.round(s * fps);
  if (!ready) return null;
  const reveal = word("owner", "The", 1);
  return (
    <AbsoluteFill
      style={{ background: "linear-gradient(#3d9bf0, #a9dcff 55%, #e3f5ff)" }}
    >
      <World />
      <Vignette strength={0.16} />

      <HookTitle
        name="Hook title"
        durationInFrames={f(at("spawn") - 0.1)}
        accent="#ffd83d"
      >
        {"HE WASN'T\nA NOOB"}
      </HookTitle>
      <Bubble
        name="Bully line"
        from={f(at("bully") - 0.05)}
        durationInFrames={f(at("new") - 0.1) - f(at("bully") - 0.05)}
      >
        Get a real avatar!
      </Bubble>
      <Panel
        name="Zero stats"
        from={f(word("new", "I", 1))}
        durationInFrames={f(at("gift") - 0.1) - f(word("new", "I", 1))}
        style={{ top: 260 }}
      >
        <Stat label="COINS" color="#ffd83d" />
        <Stat label="FRIENDS" color="#6fd3ff" />
      </Panel>
      <Bubble
        name="Noob line"
        from={f(at("quote") - 0.05)}
        durationInFrames={f(at("days") - 0.1) - f(at("quote") - 0.05)}
      >
        Everyone starts somewhere.
      </Bubble>
      <Flash
        name="Gone cut"
        from={f(word("days", "Then") - 0.1)}
        durationInFrames={8}
        color="#ffffff"
      />
      <Panel
        name="Badge"
        from={f(at("badge"))}
        durationInFrames={f(at("me") - 0.12) - f(at("badge"))}
      >
        <Badge
          top="BADGE UNLOCKED"
          title="First Friend"
          note="Earned by 1 player"
        />
      </Panel>
      <Panel
        name="Badge creator"
        from={f(at("owner"))}
        durationInFrames={f(reveal - 0.1) - f(at("owner"))}
      >
        <Badge top="FIRST FRIEND" title="Noob_2009" note="Badge creator" />
      </Panel>
      <Flash
        name="Owner reveal"
        from={f(reveal - 0.1)}
        durationInFrames={8}
        color="#ffe48a"
      />
      <HookTitle
        name="Owner title"
        from={f(word("owner", "owner"))}
        durationInFrames={f(at("built") - 0.1) - f(word("owner", "owner"))}
        accent="#ffd83d"
      >
        GAME OWNER
      </HookTitle>
      <HookTitle
        name="Ending title"
        from={f(word("end", "And"))}
        durationInFrames={f(END + 0.6) - f(word("end", "And"))}
        accent="#ffffff"
      >
        {"SEE A NOOB?\nWAVE BACK"}
      </HookTitle>
      <StoryCaptions timing={timing} accent="#ffd83d" quoteColor="#c9ecff" />

      <Narration story="NoobWhoWaved" music="music-warm" musicVolume={0.2} />
      <Sfx file="laugh" at={0.5} volume={0.25} />
      <Sfx file="laugh" at={word("laugh", "laughed")} volume={0.35} />
      <Sfx file="pop" at={at("bully") - 0.05} />
      <Sfx file="pop" at={at("new") + 0.35} />
      <Sfx file="whoosh" at={at("gift") - 0.1} volume={0.35} />
      <Sfx file="pop" at={at("quote") - 0.05} />
      <Sfx file="jump" at={at("days") + 0.8} volume={0.3} />
      <Sfx file="whoosh" at={word("days", "Then") - 0.2} volume={0.45} />
      <Sfx file="badge" at={at("badge")} volume={0.5} />
      <Sfx file="boom" at={at("me") - 0.12} volume={0.6} />
      <Sfx file="riser" at={reveal - 2.3} volume={0.25} />
      <Sfx file="win" at={reveal - 0.1} volume={0.6} />
      <Sfx file="whoosh" at={at("built") - 0.1} volume={0.35} />
      <Sfx file="pop" at={word("end", "And")} />
    </AbsoluteFill>
  );
};

const Stat: React.FC<{ readonly label: string; readonly color: string }> = ({
  label,
  color,
}) => (
  <div style={{ display: "flex", justifyContent: "space-between", color }}>
    <span>{label}</span>
    <span>0</span>
  </div>
);

const Badge: React.FC<{
  readonly top: string;
  readonly title: string;
  readonly note: string;
}> = ({ top, title, note }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
    <svg
      width={190}
      height={190}
      viewBox="0 0 100 100"
      style={{ flexShrink: 0 }}
    >
      <circle cx={50} cy={50} r={48} fill="#ffc62e" />
      <circle cx={50} cy={50} r={39} fill="#ff9d1f" />
      <path
        d="M50 76 C18 54 22 28 38 28 C45 28 49 33 50 38 C51 33 55 28 62 28 C78 28 82 54 50 76Z"
        fill="#fff"
      />
    </svg>
    <div>
      <div style={{ fontSize: 46, color: "#ffd83d" }}>{top}</div>
      <div style={{ fontSize: 82, lineHeight: 1.05 }}>{title}</div>
      <div style={{ fontSize: 46, opacity: 0.8 }}>{note}</div>
    </div>
  </div>
);
