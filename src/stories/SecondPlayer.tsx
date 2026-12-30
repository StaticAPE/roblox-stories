import React from "react";
import { AbsoluteFill, Interactive, useVideoConfig } from "remotion";
import { Avatar, type Look } from "../kit/Avatar";
import { FONT, useFontReady } from "../kit/font";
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
import { Burst, Cam, Light, Platform, Shot, Stage, Stars } from "../kit/World";
import timing from "../timing/SecondPlayer.json";

const { at, word } = cues(timing);
const END = timing.duration;
const FAR = -34;
const NAME = "BloxKid_07";
const ME: Look = {
  skin: "#f2c79b",
  shirt: "#2f7df6",
  pants: "#2b2f3a",
  hair: "#6b3d1e",
};
const COLORS = ["#4b2a86", "#2f3f9c", "#7a2a7e", "#24508f"];

const Map: React.FC<{ readonly danger?: number }> = ({ danger = 0 }) => (
  <>
    <Stars />
    <fog attach="fog" args={["#150b2e", 26, 90]} />
    <Light
      focus={[0, 0, -8]}
      power={1.9}
      sun="#ffe9dc"
      sky="#b9b2ff"
      ground="#3a1a5c"
      ambient={1.5}
      size={26}
    />
    <Platform
      at={[0, 0, 0]}
      size={[9, 1.4, 8]}
      color="#39407c"
      edge="#4fd8ff"
    />
    {[-8.5, -14.5, -20.5, -26.5].map((z, i) => (
      <Platform
        key={z}
        at={[0, 0, z]}
        size={[4.6, 1.2, 4]}
        color={COLORS[i]}
        edge="#ff4fd0"
      />
    ))}
    <Platform
      at={[0, 0, FAR]}
      size={[10, 1.4, 8]}
      color="#4a1730"
      edge="#ff2440"
    />
    <pointLight
      position={[0, 7, FAR + 5]}
      color="#ff2440"
      intensity={120 + danger * 200}
      distance={26}
    />
  </>
);

const World: React.FC = () => {
  const now = useSeconds();
  const jumpA = word("jump", "jumped") - at("jump");
  const both = word("hook", "both") - at("hook");
  const joined = word("end", "you");
  return (
    <Stage>
      <Shot from={0} to={at("join") - 0.12}>
        {(t, p) => (
          <>
            <Cam
              pos={[0, 4.4, mix(17, 14, ease(p))]}
              look={[0, 3, 0]}
              shake={t > both ? 0.09 : 0}
              down={0.1}
            />
            <Map danger={t > both ? 1 : 0} />
            <Avatar
              look={ME}
              at={[-2.15, 0, 0]}
              mood={t > both ? "shock" : "smile"}
              headTurn={ease((t - both) * 4) * 0.7}
              time={now}
            />
            <Avatar
              look={ME}
              at={[2.15, 0, 0]}
              mood={t > both ? "creepy" : "smile"}
              headTurn={-ease((t - both) * 3) * 0.5}
              headTilt={ease((t - both) * 3) * 0.35}
              time={now}
            />
          </>
        )}
      </Shot>
      <Shot from={at("join") - 0.12} to={at("far")}>
        {(t, p) => (
          <>
            <Cam pos={[mix(-3, 3, p), 4, 15]} look={[0, 2.6, 0]} down={0.12} />
            <Map />
            <Avatar
              look={ME}
              at={[0, dropIn(t, 0.1), 0]}
              mood="smile"
              headTurn={Math.sin(t * 1.6) * 0.4}
              time={now}
            />
            <Burst at={[0, 0.2, 0]} t={t - 0.55} colors={["#4fd8ff", "#fff"]} />
          </>
        )}
      </Shot>
      <Shot from={at("far")} to={at("wave") - 0.1}>
        {(_, p) => (
          <>
            <Cam
              pos={[
                mix(2.6, 1, ease(p)),
                mix(6.4, 5.4, p),
                mix(10, -10, ease(p)),
              ]}
              look={[0, 2.4, FAR]}
              fov={mix(42, 26, ease(p))}
            />
            <Map />
            <Avatar look={ME} at={[0, 0, 0]} turn={Math.PI} time={now} />
            <Avatar
              look={ME}
              at={[0, 0, FAR]}
              tag={NAME}
              tagColor="#ff5a6e"
              mood="blank"
            />
          </>
        )}
      </Shot>
      <Shot from={at("wave") - 0.1} to={word("wave", "It") - 0.05}>
        {(t) => (
          <>
            <Cam pos={[0.8, 4, 11]} look={[0, 2.7, 0]} />
            <Map />
            <Avatar look={ME} wave={t} mood="smile" time={now} />
          </>
        )}
      </Shot>
      <Shot from={word("wave", "It") - 0.05} to={at("jump") - 0.1}>
        {(t, p) => (
          <>
            <Cam
              pos={[0.4, 4, FAR + mix(17, 11, ease(p))]}
              look={[0, 2.7, FAR]}
            />
            <Map />
            <Avatar look={ME} at={[0, 0, FAR]} wave={t} mood="blank" />
          </>
        )}
      </Shot>
      <Shot from={at("jump") - 0.1} to={at("stop") - 0.1}>
        {(t) => (
          <>
            <Cam pos={[5, 5.4, 9.5]} look={[-0.7, 3, -3]} fov={52} />
            <Map />
            <Avatar
              look={ME}
              at={[0, hop(t, jumpA, 2.6, 0.7), 0]}
              armsUp={hop(t, jumpA, 1, 0.7)}
              turn={Math.PI}
              time={now}
            />
            <Avatar
              look={ME}
              at={[-0.6, hop(t, jumpA + 1, 2.6, 0.7), -14.5]}
              armsUp={hop(t, jumpA + 1, 1, 0.7)}
              mood="blank"
            />
          </>
        )}
      </Shot>
      <Shot from={at("stop") - 0.1} to={at("didnt") - 0.12}>
        {(t, p) => (
          <>
            <Cam pos={[-1.6, 5, mix(9.5, 7, ease(p))]} look={[0, 3.6, 0]} />
            <Map />
            <Avatar
              look={ME}
              mood={t > 1.4 ? "blank" : "smile"}
              headTurn={ease((t - 1.6) * 2) * 0.5}
              time={now}
            />
            <Avatar look={ME} at={[3, 0, -20.5]} mood="blank" />
          </>
        )}
      </Shot>
      <Shot from={at("didnt") - 0.12} to={at("walk") - 0.1}>
        {(t, p) => (
          <>
            <Cam
              pos={[0, 5, FAR + mix(8, 5.6, p)]}
              look={[0, 4.2, FAR]}
              shake={0.12}
              roll={0.08}
            />
            <Map danger={1} />
            <Avatar
              look={ME}
              at={[0, 0, FAR]}
              mood="creepy"
              headTilt={0.2 + p * 0.45}
              wave={t * 0.7}
            />
          </>
        )}
      </Shot>
      <Shot from={at("walk") - 0.1} to={at("leave") - 0.1}>
        {(t, p) => (
          <>
            <Cam pos={[0, 2.4, 6]} look={[0, 3, -8]} shake={0.08} fov={44} />
            <Map danger={1} />
            <Avatar
              look={ME}
              at={[0, 0, mix(-22, -4.6, p)]}
              walk={t * 0.8}
              mood="creepy"
              headTilt={0.25}
            />
          </>
        )}
      </Shot>
      <Shot from={at("leave") - 0.1} to={at("chat") - 0.1}>
        {(_, p) => (
          <>
            <Cam
              pos={[0, 4.4, mix(10, 8.4, p)]}
              look={[0, 3.1, 0]}
              shake={0.05}
              down={0.1}
            />
            <Map danger={1} />
            <Avatar look={ME} mood="shock" armsUp={0.28} time={now * 3} />
            <Avatar
              look={ME}
              at={[1.9, 0, mix(-11, -5, p)]}
              walk={now * 0.8}
              mood="creepy"
            />
          </>
        )}
      </Shot>
      <Shot from={at("chat") - 0.1} to={at("black") - 0.1}>
        {(_, p) => (
          <>
            <Cam
              pos={[0, 4.9, mix(8.5, 6, ease(p))]}
              look={[0, 4, 0]}
              shake={0.04 + p * 0.1}
              roll={-0.05}
              down={0.09}
            />
            <Map danger={1} />
            <pointLight position={[0, 1.4, 4]} color="#ff2440" intensity={50} />
            <Avatar look={ME} mood="creepy" headTilt={0.3 * p} />
          </>
        )}
      </Shot>
      <Shot from={at("end") - 0.1} to={joined - 0.35}>
        {(_, p) => (
          <>
            <Cam
              pos={[0, mix(4, 5, p), FAR + mix(9, 21, ease(p))]}
              look={[0, 2.8, FAR]}
            />
            <Map danger={1} />
            <Avatar look={ME} at={[0, 0, FAR]} mood="sad" time={now} />
          </>
        )}
      </Shot>
      <Shot from={joined - 0.35} to={END + 1}>
        {(t) => (
          <>
            <Cam
              pos={[0, 4.9, FAR + mix(8.5, 5, ease(t / 1.4))]}
              look={[0, 4, FAR]}
              shake={t > 0.35 ? 0.09 : 0}
            />
            <Map danger={1} />
            <Avatar
              look={ME}
              at={[0, 0, FAR]}
              mood={t > 0.35 ? "creepy" : "blank"}
              headTilt={ease((t - 0.3) * 4) * 0.35}
            />
          </>
        )}
      </Shot>
    </Stage>
  );
};

const Row: React.FC<{
  readonly name: string;
  readonly note: string;
  readonly color: string;
}> = ({ name, note, color }) => (
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      background: "rgba(255,255,255,.09)",
      borderRadius: 18,
      padding: "14px 26px",
      marginTop: 16,
      color,
    }}
  >
    <span>{name}</span>
    <span style={{ opacity: 0.75 }}>{note}</span>
  </div>
);

export const SecondPlayer: React.FC = () => {
  const { fps } = useVideoConfig();
  const ready = useFontReady();
  const f = (s: number) => Math.round(s * fps);
  if (!ready) return null;
  const second = word("join", "and");
  const loggedOff = word("black", "logged");
  const alone = word("black", "without");
  return (
    <AbsoluteFill
      style={{ background: "linear-gradient(#0a0620, #2a1050 60%, #57123f)" }}
    >
      <World />
      <Vignette strength={0.72} />

      <HookTitle
        name="Hook title"
        durationInFrames={f(at("join") - 0.12)}
        accent="#ff3b52"
      >
        {"DON'T JOIN\nTHIS SERVER"}
      </HookTitle>
      <Panel
        name="Player list"
        from={f(word("join", "player"))}
        durationInFrames={f(at("far")) - f(word("join", "player"))}
      >
        <div>PLAYERS: 2</div>
        <Row name={NAME} note="you" color="#fff" />
        <PlayerTwo at={second - word("join", "player")} />
      </Panel>
      <Flash
        name="It didn't flash"
        from={f(at("didnt") - 0.12)}
        durationInFrames={8}
        color="#ff2440"
      />
      <Panel
        name="Leave menu"
        from={f(at("leave"))}
        durationInFrames={f(at("chat") - 0.1) - f(at("leave"))}
        style={{ top: 240 }}
      >
        <LeaveButton failAt={word("leave", "Nothing") - at("leave")} />
      </Panel>
      <Bubble
        name="My turn"
        from={f(at("turn") - 0.1)}
        durationInFrames={f(at("black") - 0.1) - f(at("turn") - 0.1)}
      >
        My turn to play.
      </Bubble>
      <AbsoluteFill
        style={{ backgroundColor: "#000" }}
        from={f(at("black") - 0.1)}
        durationInFrames={f(at("end") - 0.1) - f(at("black") - 0.1)}
      />
      <Interactive.Div
        name="Left the game"
        from={f(loggedOff)}
        durationInFrames={f(at("end") - 0.1) - f(loggedOff)}
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          top: 640,
          textAlign: "center",
          fontFamily: FONT,
          fontSize: 72,
          color: "#c9ced9",
        }}
      >
        BloxKid_07 left the game.
      </Interactive.Div>
      <Interactive.Div
        name="Still here"
        from={f(alone)}
        durationInFrames={f(at("end") - 0.1) - f(alone)}
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          top: 760,
          textAlign: "center",
          fontFamily: FONT,
          fontSize: 72,
          color: "#ff3b52",
        }}
      >
        You did not.
      </Interactive.Div>
      <StoryCaptions timing={timing} accent="#ff4a60" quoteColor="#ffb3bd" />

      <Narration story="SecondPlayer" music="music-horror" musicVolume={0.3} />
      <Sfx file="boom" at={word("hook", "both") - 0.05} volume={0.55} />
      <Sfx file="pop" at={0.62 + at("join") - 0.12} />
      <Sfx file="error" at={second} volume={0.4} />
      <Sfx file="whoosh" at={at("far")} volume={0.35} />
      <Sfx file="jump" at={word("jump", "jumped")} volume={0.35} />
      <Sfx file="jump" at={word("jump", "jumped") + 1} volume={0.2} />
      <Sfx file="boom" at={at("didnt") - 0.12} volume={0.8} />
      <Sfx file="riser" at={at("leave") - 2.2} volume={0.3} />
      <Sfx file="click" at={at("leave") + 0.55} />
      <Sfx file="error" at={word("leave", "Nothing")} volume={0.4} />
      <Sfx file="pop" at={at("turn") - 0.1} />
      <Sfx file="glitch" at={at("black") - 0.35} volume={0.4} />
      <Sfx file="boom" at={word("end", "you")} volume={0.8} />
    </AbsoluteFill>
  );
};

const PlayerTwo: React.FC<{ readonly at: number }> = ({ at: when }) =>
  useSeconds() >= when ? (
    <Row name={NAME} note="you" color="#ff5a6e" />
  ) : (
    <Row name="???" note="" color="#777d8c" />
  );

const LeaveButton: React.FC<{ readonly failAt: number }> = ({ failAt }) => {
  const t = useSeconds();
  const failed = t > failAt;
  const down = t > 0.55 && t < 0.72;
  return (
    <div
      style={{
        background: failed ? "#4a4f5c" : "#e5343f",
        borderRadius: 22,
        padding: "30px 0",
        textAlign: "center",
        fontSize: 84,
        scale: down ? "0.93" : "1",
        translate: failed
          ? `${Math.sin(t * 60) * 14 * Math.max(0, 1 - (t - failAt) * 3)}px 0`
          : "0 0",
      }}
    >
      {failed ? "UNABLE TO LEAVE" : "LEAVE GAME"}
    </div>
  );
};
