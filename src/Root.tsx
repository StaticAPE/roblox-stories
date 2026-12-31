import React from "react";
import { Composition, Folder } from "remotion";
import { ImpossibleObby } from "./stories/ImpossibleObby";
import { LighthouseRule } from "./stories/LighthouseRule";
import { NoobWhoWaved } from "./stories/NoobWhoWaved";
import { SecondPlayer } from "./stories/SecondPlayer";
import impossibleObby from "./timing/ImpossibleObby.json";
import lighthouseRule from "./timing/LighthouseRule.json";
import noobWhoWaved from "./timing/NoobWhoWaved.json";
import secondPlayer from "./timing/SecondPlayer.json";

export const RemotionRoot: React.FC = () => (
  <Folder name="Roblox-Stories">
    <Composition
      id="SecondPlayer"
      component={SecondPlayer}
      durationInFrames={Math.round(secondPlayer.duration * 30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="NoobWhoWaved"
      component={NoobWhoWaved}
      durationInFrames={Math.round(noobWhoWaved.duration * 30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ImpossibleObby"
      component={ImpossibleObby}
      durationInFrames={Math.round(impossibleObby.duration * 30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="LighthouseRule"
      component={LighthouseRule}
      durationInFrames={Math.round(lighthouseRule.duration * 30)}
      fps={30}
      width={1080}
      height={1920}
    />
  </Folder>
);
