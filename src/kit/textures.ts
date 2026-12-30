import {
  CanvasTexture,
  NearestMipmapLinearFilter,
  RepeatWrapping,
  SRGBColorSpace,
} from "three";
import { FONT } from "./font";

export type Mood =
  | "smile"
  | "smirk"
  | "sad"
  | "shock"
  | "laugh"
  | "creepy"
  | "blank";

const cache = new Map<string, CanvasTexture>();
const draw = (
  key: string,
  w: number,
  h: number,
  paint: (c: CanvasRenderingContext2D) => void,
) => {
  const hit = cache.get(key);
  if (hit) return hit;
  const el = document.createElement("canvas");
  el.width = w;
  el.height = h;
  const c = el.getContext("2d");
  if (!c) throw new Error("No 2D canvas");
  paint(c);
  const tex = new CanvasTexture(el);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 8;
  cache.set(key, tex);
  return tex;
};

export const faceTexture = (mood: Mood) =>
  draw(`face-${mood}`, 256, 256, (c) => {
    const red = mood === "creepy";
    c.fillStyle = c.strokeStyle = red ? "#ff1f3d" : "#16181d";
    c.lineWidth = 13;
    c.lineCap = c.lineJoin = "round";
    const eye = (x: number, rx: number, ry: number) => {
      c.beginPath();
      c.ellipse(x, 100, rx, ry, 0, 0, Math.PI * 2);
      c.fill();
    };
    const line = (...p: number[]) => {
      c.beginPath();
      c.moveTo(p[0], p[1]);
      for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
      c.stroke();
    };
    const mouth = (y: number, r: number, up: boolean) => {
      c.beginPath();
      if (up) c.arc(128, y, r, 0.15 * Math.PI, 0.85 * Math.PI);
      else c.arc(128, y, r, 1.18 * Math.PI, 1.82 * Math.PI);
      c.stroke();
    };
    if (mood === "laugh") {
      line(66, 108, 86, 86, 106, 108);
      line(150, 108, 170, 86, 190, 108);
      c.beginPath();
      c.arc(128, 146, 50, 0, Math.PI);
      c.closePath();
      c.fill();
      c.fillStyle = "#ff5d6c";
      c.beginPath();
      c.ellipse(128, 184, 26, 12, 0, 0, Math.PI * 2);
      c.fill();
      return;
    }
    if (mood === "shock") {
      eye(86, 17, 25);
      eye(170, 17, 25);
      c.fillStyle = "#fff";
      c.beginPath();
      c.arc(91, 90, 7, 0, 7);
      c.arc(175, 90, 7, 0, 7);
      c.fill();
      c.fillStyle = "#16181d";
      c.beginPath();
      c.ellipse(128, 176, 21, 28, 0, 0, Math.PI * 2);
      c.fill();
      return;
    }
    eye(86, red ? 17 : 13, red ? 17 : 21);
    eye(170, red ? 17 : 13, red ? 17 : 21);
    if (mood === "smile") mouth(130, 56, true);
    if (mood === "sad") {
      mouth(216, 44, false);
      line(64, 72, 98, 58);
      line(192, 72, 158, 58);
    }
    if (mood === "blank") line(96, 176, 160, 176);
    if (mood === "smirk") {
      line(62, 58, 104, 74);
      line(194, 58, 152, 74);
      line(90, 172, 138, 178, 178, 154);
    }
    if (mood === "creepy") {
      c.beginPath();
      c.arc(128, 112, 88, 0.12 * Math.PI, 0.88 * Math.PI);
      c.stroke();
      c.lineWidth = 7;
      for (let i = -3; i <= 3; i++) {
        const x = 128 + i * 21;
        const y = 112 + Math.sqrt(88 * 88 - (x - 128) ** 2);
        line(x, y - 14, x, y + 12);
      }
    }
  });

export const labelTexture = (text: string, color: string, bg: string | null) =>
  draw(`label-${text}-${color}-${bg}`, 1024, 256, (c) => {
    if (bg) {
      c.fillStyle = bg;
      c.beginPath();
      c.roundRect(8, 8, 1008, 240, 40);
      c.fill();
    }
    let size = 150;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = `${size}px ${FONT}`;
    while (c.measureText(text).width > 940) c.font = `${--size}px ${FONT}`;
    c.lineWidth = 22;
    c.lineJoin = "round";
    c.strokeStyle = "rgba(0,0,0,.85)";
    if (!bg) c.strokeText(text, 512, 134);
    c.fillStyle = color;
    c.fillText(text, 512, 134);
  });

export const studTexture = (base: string, repeat: number) => {
  const tex = draw(`stud-${base}-${repeat}`, 128, 128, (c) => {
    c.fillStyle = base;
    c.fillRect(0, 0, 128, 128);
    c.strokeStyle = "rgba(0,0,0,.13)";
    c.lineWidth = 4;
    c.strokeRect(0, 0, 128, 128);
    c.fillStyle = "rgba(0,0,0,.16)";
    c.beginPath();
    c.arc(66, 69, 34, 0, 7);
    c.fill();
    c.fillStyle = base;
    c.beginPath();
    c.arc(64, 64, 34, 0, 7);
    c.fill();
    c.fillStyle = "rgba(255,255,255,.16)";
    c.fill();
  });
  tex.wrapS = tex.wrapT = RepeatWrapping;
  tex.minFilter = NearestMipmapLinearFilter;
  tex.repeat.set(repeat, repeat);
  return tex;
};
