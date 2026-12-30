import { useEffect, useState } from "react";
import { staticFile, useDelayRender } from "remotion";

export const FONT = "LilitaStory";

let loading: Promise<void> | null = null;
const load = () => {
  loading ??= new FontFace(
    FONT,
    `url('${staticFile("fonts/LilitaOne.woff2")}') format('woff2')`,
  )
    .load()
    .then((f) => {
      document.fonts.add(f);
    });
  return loading;
};

/** True once the font is usable (3D name tags are drawn to a canvas, so they need it first). */
export const useFontReady = () => {
  const { delayRender, continueRender, cancelRender } = useDelayRender();
  const [handle] = useState(() => delayRender("Loading font"));
  const [ready, setReady] = useState(false);
  useEffect(() => {
    load()
      .then(() => setReady(true))
      .catch(cancelRender);
  }, [cancelRender]);
  useEffect(() => {
    if (ready) continueRender(handle);
  }, [ready, continueRender, handle]);
  return ready;
};
