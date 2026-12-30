import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import React, { useLayoutEffect } from "react";
import { AbsoluteFill, random, useVideoConfig } from "remotion";
import type { PerspectiveCamera } from "three";
import { Box } from "./Avatar";
import { labelTexture, studTexture } from "./textures";
import { useSeconds } from "./timing";

type V3 = [number, number, number];

export const Stage: React.FC<{ readonly children: React.ReactNode }> = ({
  children,
}) => {
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill>
      <ThreeCanvas
        width={width}
        height={height}
        shadows="percentage"
        flat
        dpr={1}
      >
        {children}
      </ThreeCanvas>
    </AbsoluteFill>
  );
};

/** Shows its content between two times. The callback gets seconds since the shot began and 0..1 progress. */
export const Shot: React.FC<{
  readonly from: number;
  readonly to: number;
  readonly children: (t: number, p: number) => React.ReactNode;
}> = ({ from, to, children }) => {
  const t = useSeconds();
  if (t < from || t >= to) return null;
  return <>{children(t - from, (t - from) / (to - from))}</>;
};

export const Cam: React.FC<{
  readonly pos: V3;
  readonly look: V3;
  readonly fov?: number;
  readonly shake?: number;
  readonly roll?: number;
  /** Moves the picture down by this fraction of the frame, to leave room for text on top. */
  readonly down?: number;
}> = ({ pos, look, fov = 47, down = 0, shake = 0, roll = 0 }) => {
  const camera = useThree((s) => s.camera) as PerspectiveCamera;
  const t = useSeconds();
  const [px, py, pz] = pos;
  const [lx, ly, lz] = look;
  useLayoutEffect(() => {
    const n = (seed: string) =>
      (random(`${seed}${Math.round(t * 30)}`) - 0.5) * shake;
    camera.position.set(
      px + Math.sin(t * 0.9) * 0.08 + n("x"),
      py + Math.sin(t * 1.3) * 0.06 + n("y"),
      pz,
    );
    camera.lookAt(lx + n("lx"), ly + n("ly"), lz);
    camera.rotateZ(roll);
    camera.fov = fov;
    camera.near = 0.1;
    camera.far = 400;
    camera.setViewOffset(1080, 1920, 0, -down * 1920, 1080, 1920);
    camera.updateProjectionMatrix();
  }, [camera, t, px, py, pz, lx, ly, lz, fov, shake, roll, down]);
  return null;
};

export const Light: React.FC<{
  readonly focus?: V3;
  readonly sun?: string;
  readonly power?: number;
  readonly sky?: string;
  readonly ground?: string;
  readonly ambient?: number;
  readonly from?: V3;
  readonly size?: number;
}> = ({
  focus = [0, 0, 0],
  sun = "#fff1d6",
  power = 2.3,
  sky = "#cfe9ff",
  ground = "#6a8f5a",
  ambient = 1.55,
  from = [9, 18, 14],
  size = 16,
}) => (
  <>
    <hemisphereLight args={[sky, ground, ambient]} />
    <group position={focus}>
      <directionalLight
        position={from}
        color={sun}
        intensity={power}
        castShadow
        shadow-mapSize={[1536, 1536]}
        shadow-bias={-0.0006}
        shadow-normalBias={0.04}
      >
        <orthographicCamera
          attach="shadow-camera"
          args={[-size, size, size, -size, 0.5, 80]}
        />
        <object3D attach="target" position={[-from[0], -from[1], -from[2]]} />
      </directionalLight>
    </group>
  </>
);

export const Ground: React.FC<{ readonly color: string }> = ({ color }) => (
  <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
    <planeGeometry args={[400, 400]} />
    <meshStandardMaterial map={studTexture(color, 200)} roughness={0.9} />
  </mesh>
);

export const Tree: React.FC<{ readonly at: V3; readonly s?: number }> = ({
  at,
  s = 1,
}) => (
  <group position={at} scale={s}>
    <Box s={[1.2, 5, 1.2]} p={[0, 2.5, 0]} c="#8a5a35" />
    <Box s={[5, 3, 5]} p={[0, 6, 0]} c="#3fae49" />
    <Box s={[3.4, 2.4, 3.4]} p={[0, 8.6, 0]} c="#55c95d" />
  </group>
);

export const House: React.FC<{
  readonly at: V3;
  readonly wall: string;
  readonly roof: string;
  readonly turn?: number;
}> = ({ at, wall, roof, turn = 0 }) => (
  <group position={at} rotation={[0, turn, 0]}>
    <Box s={[10, 8, 8]} p={[0, 4, 0]} c={wall} />
    <Box s={[11.4, 1.2, 9.4]} p={[0, 8.6, 0]} c={roof} />
    <Box s={[8.6, 1.2, 7]} p={[0, 9.8, 0]} c={roof} />
    <Box s={[5.6, 1.2, 4.6]} p={[0, 11, 0]} c={roof} />
    <Box s={[2.2, 4.6, 0.3]} p={[0, 2.3, 4.05]} c="#7a4a2a" />
    <Box s={[2, 2, 0.3]} p={[-3.3, 4.6, 4.05]} c="#aee6ff" glow={0.3} />
    <Box s={[2, 2, 0.3]} p={[3.3, 4.6, 4.05]} c="#aee6ff" glow={0.3} />
  </group>
);

export const Clouds: React.FC<{ readonly color?: string }> = ({
  color = "#ffffff",
}) => {
  const t = useSeconds();
  return (
    <>
      {new Array(12).fill(0).map((_, i) => {
        const x = ((random(`cx${i}`) * 160 + t * 1.2) % 160) - 80;
        const at: V3 = [
          x,
          26 + random(`cy${i}`) * 22,
          -40 - random(`cz${i}`) * 50,
        ];
        return (
          <group key={i} position={at}>
            <Cloudlet s={[14, 3, 6]} p={[0, 0, 0]} c={color} />
            <Cloudlet s={[7, 3, 5]} p={[-1.5, 2.6, 0]} c={color} />
          </group>
        );
      })}
    </>
  );
};
const Cloudlet: React.FC<{
  readonly s: V3;
  readonly p: V3;
  readonly c: string;
}> = ({ s, p, c }) => (
  <mesh position={p}>
    <boxGeometry args={s} />
    <meshBasicMaterial color={c} fog={false} transparent opacity={0.92} />
  </mesh>
);

/** Obby platform. `at` is the centre of the TOP surface, so avatars can use the same position. */
export const Platform: React.FC<{
  readonly at: V3;
  readonly size?: V3;
  readonly color: string;
  readonly edge?: string;
  readonly label?: string;
}> = ({ at, size = [6, 1, 5], color, edge, label }) => (
  <group position={at}>
    <mesh position={[0, -size[1] / 2, 0]} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.6} />
    </mesh>
    {edge ? (
      <mesh position={[0, -size[1] / 2, 0]}>
        <boxGeometry args={[size[0] + 0.24, 0.26, size[2] + 0.24]} />
        <meshBasicMaterial color={edge} />
      </mesh>
    ) : null}
    {label ? (
      <mesh position={[0, -size[1] / 2, size[2] / 2 + 0.14]}>
        <planeGeometry args={[size[1] * 3.2, size[1] * 0.8]} />
        <meshBasicMaterial
          map={labelTexture(label, "#fff", null)}
          transparent
        />
      </mesh>
    ) : null}
  </group>
);

export const Sign: React.FC<{
  readonly at: V3;
  readonly w: number;
  readonly text: string;
  readonly color?: string;
  readonly bg?: string;
}> = ({ at, w, text, color = "#fff", bg = "#d92b3a" }) => (
  <mesh position={at}>
    <planeGeometry args={[w, w / 4]} />
    <meshBasicMaterial map={labelTexture(text, color, bg)} transparent />
  </mesh>
);

export const Lava: React.FC<{ readonly y?: number }> = ({ y = -9 }) => {
  const t = useSeconds();
  return (
    <group position={[0, y, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[400, 400]} />
        <meshBasicMaterial color="#ff5a14" />
      </mesh>
      {new Array(70).fill(0).map((_, i) => {
        const s = 2 + random(`ls${i}`) * 5;
        return (
          <mesh
            key={i}
            position={[
              (random(`lx${i}`) - 0.5) * 90,
              Math.sin(t * 1.5 + i) * 0.35,
              (random(`lz${i}`) - 0.7) * 110,
            ]}
          >
            <boxGeometry args={[s, 0.5, s]} />
            <meshBasicMaterial color={i % 3 ? "#ff8a1f" : "#ffc83a"} />
          </mesh>
        );
      })}
    </group>
  );
};

export const Stars: React.FC = () => (
  <>
    {new Array(110).fill(0).map((_, i) => {
      const s = 0.2 + random(`ss${i}`) * 0.35;
      return (
        <mesh
          key={i}
          position={[
            (random(`sx${i}`) - 0.5) * 150,
            random(`sy${i}`) * 110 - 30,
            -100 - random(`sz${i}`) * 30,
          ]}
        >
          <boxGeometry args={[s, s, s]} />
          <meshBasicMaterial color="#d9d4ff" fog={false} />
        </mesh>
      );
    })}
  </>
);

/** Blocky particles bursting out from a point at time 0. */
export const Burst: React.FC<{
  readonly at: V3;
  readonly t: number;
  readonly colors: string[];
  readonly n?: number;
  readonly power?: number;
}> = ({ at, t, colors, n = 36, power = 9 }) => {
  if (t < 0 || t > 2.4) return null;
  return (
    <group position={at}>
      {new Array(n).fill(0).map((_, i) => {
        const a = random(`ba${i}`) * Math.PI * 2;
        const v = (0.35 + random(`bv${i}`) * 0.65) * power;
        const s = 0.32 * Math.max(0, 1 - t / 2.4);
        return (
          <mesh
            key={i}
            position={[
              Math.cos(a) * v * 0.6 * t,
              v * 1.3 * t - 9 * t * t,
              Math.sin(a) * v * 0.6 * t,
            ]}
            rotation={[t * 5 + i, t * 4, 0]}
          >
            <boxGeometry args={[s, s, s]} />
            <meshBasicMaterial color={colors[i % colors.length]} />
          </mesh>
        );
      })}
    </group>
  );
};
