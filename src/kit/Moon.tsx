import React from "react";
import { random } from "remotion";
import { Box } from "./Avatar";
import { Ground, Light, Sign, Stars } from "./World";

type V3 = [number, number, number];

/** Friendly shop robot, as tall as an avatar. glow 0 turns its face off. */
export const Robot: React.FC<{
  readonly at?: V3;
  readonly turn?: number;
  readonly headTurn?: number;
  readonly headTilt?: number;
  readonly wave?: number;
  readonly happy?: boolean;
  readonly glow?: number;
  readonly sit?: boolean;
  readonly talk?: number;
  readonly time?: number;
}> = ({
  at = [0, 0, 0],
  turn = 0,
  headTurn = 0,
  headTilt = 0,
  wave,
  happy,
  glow = 1,
  sit,
  talk,
  time = 0,
}) => {
  const lit = glow > 0.5 ? "#7df9e6" : "#1f4a4a";
  const blink = time % 2.7 > 2.58 ? 0.15 : 1;
  const mouth =
    talk === undefined ? 0.16 : 0.16 + Math.abs(Math.sin(talk * 13)) * 0.3;
  const float = Math.sin(time * 2.2) * 0.04;
  const Glow: React.FC<{ readonly s: V3; readonly p: V3; readonly r?: V3 }> = ({
    s,
    p,
    r,
  }) => (
    <mesh position={p} rotation={r}>
      <boxGeometry args={s} />
      <meshBasicMaterial color={lit} />
    </mesh>
  );
  return (
    <group position={at} rotation={[0, turn, 0]}>
      {[-0.55, 0.55].map((x) =>
        sit ? (
          <group key={x}>
            <Box s={[0.6, 0.6, 1.8]} p={[x, 1.7, 0.9]} c="#8792a6" />
            <Box s={[0.9, 1.1, 0.5]} p={[x, 1.8, 1.9]} c="#e8742f" />
          </group>
        ) : (
          <group key={x}>
            <Box s={[0.6, 1.5, 0.6]} p={[x, 1.1, 0]} c="#8792a6" />
            <Box s={[0.9, 0.5, 1.3]} p={[x, 0.25, 0.15]} c="#e8742f" />
          </group>
        ),
      )}
      <group position={[0, float, 0]}>
        <Box s={[2.3, 2.1, 1.5]} p={[0, 2.8, 0]} c="#e6ebf2" />
        <Box s={[2.4, 0.4, 1.6]} p={[0, 2.1, 0]} c="#e8742f" />
        <Glow s={[0.7, 0.34, 0.1]} p={[-0.5, 3.2, 0.78]} />
        <Box
          s={[0.34, 0.34, 0.1]}
          p={[0.6, 3.2, 0.78]}
          c="#ffcf2e"
          glow={0.4}
        />
        {[-1, 1].map((k) => (
          <group
            key={k}
            position={[k * 1.5, 3.5, 0]}
            rotation={[
              0,
              0,
              k === 1 && wave !== undefined
                ? 2.5 + Math.sin(wave * 11) * 0.35
                : k * 0.08,
            ]}
          >
            <Box s={[0.5, 1.5, 0.5]} p={[0, -0.7, 0]} c="#8792a6" />
            <Box s={[0.8, 0.7, 0.8]} p={[0, -1.7, 0]} c="#e8742f" />
          </group>
        ))}
        <group position={[0, 4.95, 0]} rotation={[0, headTurn, headTilt]}>
          <Box s={[2.5, 1.9, 1.8]} c="#e6ebf2" />
          <Box s={[2.1, 1.4, 0.1]} p={[0, 0, 0.92]} c="#14202c" />
          {[-0.5, 0.5].map((x) =>
            happy ? (
              <group key={x} position={[x, 0.22, 1]}>
                <Glow
                  s={[0.34, 0.14, 0.06]}
                  p={[-0.11, 0, 0]}
                  r={[0, 0, 0.8]}
                />
                <Glow
                  s={[0.34, 0.14, 0.06]}
                  p={[0.11, 0, 0]}
                  r={[0, 0, -0.8]}
                />
              </group>
            ) : (
              <Glow key={x} s={[0.36, 0.56 * blink, 0.06]} p={[x, 0.2, 1]} />
            ),
          )}
          <Glow s={[0.66, mouth, 0.06]} p={[0, -0.38, 1]} />
          <Glow s={[0.16, 0.16, 0.06]} p={[-0.4, -0.27, 1]} />
          <Glow s={[0.16, 0.16, 0.06]} p={[0.4, -0.27, 1]} />
          <Box s={[0.16, 0.8, 0.16]} p={[0, 1.3, 0]} c="#8792a6" />
          <Box
            s={[0.44, 0.44, 0.44]}
            p={[0, 1.8, 0]}
            c="#ff5a4a"
            glow={glow * 0.6}
          />
          <Box s={[0.3, 0.8, 0.8]} p={[-1.38, 0, 0]} c="#e8742f" />
          <Box s={[0.3, 0.8, 0.8]} p={[1.38, 0, 0]} c="#e8742f" />
        </group>
      </group>
    </group>
  );
};

export const Rocket: React.FC<{
  readonly at: V3;
  readonly color: string;
  readonly fire?: number;
  readonly s?: number;
}> = ({ at, color, fire = 0, s = 1 }) => (
  <group position={at} scale={s}>
    <mesh position={[0, 5, 0]} castShadow>
      <cylinderGeometry args={[1.6, 1.9, 7, 12]} />
      <meshStandardMaterial color="#f1f3f7" roughness={0.5} />
    </mesh>
    <mesh position={[0, 10, 0]} castShadow>
      <coneGeometry args={[1.6, 3, 12]} />
      <meshStandardMaterial color={color} />
    </mesh>
    <mesh position={[0, 6.6, 1.45]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.8, 0.8, 0.5, 14]} />
      <meshBasicMaterial color="#8fe3ff" />
    </mesh>
    {[0, 1, 2, 3].map((i) => (
      <group key={i} rotation={[0, (i * Math.PI) / 2 + 0.78, 0]}>
        <Box s={[0.4, 3, 2]} p={[0, 1.7, 2.2]} c={color} />
      </group>
    ))}
    {fire > 0
      ? [
          [1.5, 5, "#ff8a1f"],
          [0.9, 3.4, "#ffe27a"],
        ].map(([r, h, c]) => (
          <mesh
            key={String(c)}
            position={[0, 1.4 - (Number(h) * fire) / 2, 0]}
            rotation={[Math.PI, 0, 0]}
          >
            <coneGeometry args={[Number(r), Number(h) * fire, 10]} />
            <meshBasicMaterial color={String(c)} />
          </mesh>
        ))
      : null}
  </group>
);

/** Moon surface with craters, hills, a blue planet in the sky and the fuel shop behind z = -5. */
export const MoonBase: React.FC<{
  readonly power?: number;
  readonly shop?: boolean;
  /** Turn off when a title or bubble sits on top of it. */
  readonly sign?: boolean;
  readonly size?: number;
}> = ({ power = 1, shop = true, sign = true, size = 20 }) => (
  <>
    <Stars />
    <Light
      sun="#fff6e6"
      sky="#c9cfff"
      ground="#8d86a8"
      power={2.3 * power}
      ambient={0.15 + 1.25 * power}
      size={size}
    />
    <Ground color="#b4b5c9" />
    <mesh position={[-15, 30, -95]}>
      <sphereGeometry args={[12, 20, 14]} />
      <meshBasicMaterial color={power > 0.5 ? "#3f9df0" : "#16324f"} />
    </mesh>
    {[
      [-19, 33, 7, 4],
      [-11, 27, 9, 4],
      [-14, 37, 5, 3],
    ].map(([x, y, w, h]) => (
      <mesh key={x} position={[x, y, -83.6]}>
        <boxGeometry args={[w, h, 2]} />
        <meshBasicMaterial color={power > 0.5 ? "#6fd07a" : "#1f3f30"} />
      </mesh>
    ))}
    {new Array(9).fill(0).map((_, i) => {
      const s = 6 + random(`hs${i}`) * 9;
      return (
        <Box
          key={i}
          s={[s * 1.7, s, 8]}
          p={[(i - 4) * 14, s / 2 - 1.5, -52 - random(`hz${i}`) * 12]}
          c={i % 2 ? "#9a98b5" : "#8683a3"}
        />
      );
    })}
    {[
      [-9, -3, 2.2],
      [10, 2, 1.8],
      [-13, 6, 3],
      [13, -14, 3.4],
      [5, 9, 1.4],
    ].map(([x, z, r]) => (
      <group key={x} position={[x, 0, z]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.08, 0]}>
          <torusGeometry args={[r, 0.35, 6, 14]} />
          <meshStandardMaterial color="#c9cadb" />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.06, 0]}>
          <circleGeometry args={[r, 14]} />
          <meshStandardMaterial color="#85839f" />
        </mesh>
      </group>
    ))}
    {shop ? (
      <group position={[0, 0, -9]}>
        <Box s={[10, 6.4, 6]} p={[0, 3.2, 0]} c="#e9e4f2" />
        <Box s={[11, 0.9, 7]} p={[0, 6.8, 0]} c="#e8742f" />
        <Box s={[5.6, 2.8, 0.3]} p={[0, 3.6, 3.05]} c="#2b3350" />
        <Box s={[6.4, 0.5, 1.4]} p={[0, 2, 3.5]} c="#ffcf2e" />
        {sign ? (
          <>
            <Box s={[7.4, 2.2, 0.4]} p={[0, 8.5, 2.4]} c="#2b3350" />
            <Sign
              at={[0, 8.5, 2.65]}
              w={7}
              text="MOON FUEL"
              color="#7df9e6"
              bg="#2b3350"
            />
          </>
        ) : null}
        {[-6.8, 6.8].map((x) => (
          <group key={x} position={[x, 0, 0.6]}>
            <mesh position={[0, 2.4, 0]} castShadow>
              <cylinderGeometry args={[1.3, 1.3, 4.8, 14]} />
              <meshStandardMaterial color="#35c4a8" />
            </mesh>
            <Box s={[2.8, 0.5, 2.8]} p={[0, 4.9, 0]} c="#8792a6" />
          </group>
        ))}
      </group>
    ) : null}
  </>
);
