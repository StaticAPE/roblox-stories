import { Audio } from "@remotion/media";
import React from "react";
import { staticFile, useVideoConfig } from "remotion";

/** One-shot sound effect at a time in seconds. */
export const Sfx: React.FC<{
  readonly file: string;
  readonly at: number;
  readonly volume?: number;
}> = ({ file, at, volume = 0.5 }) => {
  const { fps } = useVideoConfig();
  return (
    <Audio
      name={file}
      src={staticFile(`audio/${file}.wav`)}
      from={Math.round(at * fps)}
      volume={volume}
    />
  );
};

export const Narration: React.FC<{
  readonly story: string;
  readonly music: string;
  readonly musicVolume?: number;
}> = ({ story, music, musicVolume = 0.13 }) => (
  <>
    <Audio name="Narration" src={staticFile(`audio/${story}.wav`)} />
    <Audio
      name="Music"
      src={staticFile(`audio/${music}.wav`)}
      volume={musicVolume}
    />
  </>
);
