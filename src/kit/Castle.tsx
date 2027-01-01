import React from "react";
import { Box } from "./Avatar";
import { clamp01, mix } from "./timing";

type V3 = [number, number, number];
const WALL = "#f4ead2";
const TRIM = "#d9c9a3";
const ROOF = "#e2483d";

const Roof: React.FC<{
  readonly at: V3;
  readonly r: number;
  readonly h: number;
  readonly s?: number;
}> = ({ at, r, h, s = 1 }) => (
  <mesh position={at} rotation={[0, Math.PI / 4, 0]} scale={s} castShadow>
    <coneGeometry args={[r, h, 4]} />
    <meshStandardMaterial color={ROOF} roughness={0.6} />
  </mesh>
);

const Crenels: React.FC<{
  readonly y: number;
  readonly w: number;
  readonly z: number;
}> = ({ y, w, z }) => (
  <>
    {[-2, -1, 0, 1, 2].map((i) => (
      <Box key={i} s={[w / 8, 1, 1]} p={[(i * w) / 4.6, y, z]} c={TRIM} />
    ))}
  </>
);

/**
 * A castle that can turn into a giant chicken.
 * built 0..1 drops the parts in one by one, morph 0..1 unfolds it, flap is the wing swing in radians.
 */
export const ChickenCastle: React.FC<{
  readonly built?: number;
  readonly morph?: number;
  readonly flap?: number;
}> = ({ built = 1, morph = 0, flap = 0 }) => {
  const lift = clamp01(morph * 2) * 7.5; // legs first
  const open = clamp01(morph * 2 - 0.6); // then the wings
  const face = clamp01(morph * 3 - 2); // and the face last
  const part = (i: number) => {
    const p = clamp01(built * 5 - i);
    return { visible: p > 0, y: 16 * (1 - p) * (1 - p) };
  };
  const keep = part(0);
  const towers = [part(1), part(2)];
  const head = part(3);
  const roofs = part(4);
  return (
    <group>
      {lift > 0.01
        ? [-2.6, 2.6].map((x) => (
            <group key={x} position={[x, 0, 0]}>
              <Box s={[1.3, lift, 1.3]} p={[0, lift / 2, 0]} c="#ff9d2e" />
              <Box s={[3, 0.8, 4.4]} p={[0, 0.4, 1]} c="#ff9d2e" />
            </group>
          ))
        : null}
      <group position={[0, lift, 0]}>
        {keep.visible ? (
          <group position={[0, keep.y, 0]}>
            <Box s={[11, 8, 8]} p={[0, 4, 0]} c={WALL} />
            <Crenels y={8.5} w={11} z={3.5} />
            <Box
              s={[3.4, 4.6 * (1 - open) + 0.01, 0.4]}
              p={[0, 2.3 * (1 - open), 4.1]}
              c="#7a4a2a"
            />
            {[-4, 4].map((x) => (
              <Box key={x} s={[1, 1.8, 0.3]} p={[x, 5, 4.1]} c="#5fb4e8" />
            ))}
          </group>
        ) : null}
        {[-1, 1].map((k, i) =>
          towers[i].visible ? (
            <group
              key={k}
              position={[k * 5.8, mix(0, 6.5, open) + towers[i].y, 1]}
              rotation={[0, 0, -k * open * (1.15 + flap)]}
            >
              <group position={[k * mix(1.2, 0, open), mix(0, 0, open), 0]}>
                <Box s={[3.2, 11, 3.2]} p={[0, 5.5, 0]} c={WALL} />
                <Box s={[3.8, 0.9, 3.8]} p={[0, 11, 0]} c={TRIM} />
                <Box s={[1, 1.8, 0.3]} p={[0, 7.6, 1.65]} c="#5fb4e8" />
                {roofs.visible ? (
                  <Roof at={[0, 13.6 + roofs.y, 0]} r={2.9} h={4.4} />
                ) : null}
              </group>
            </group>
          ) : null,
        )}
        {head.visible ? (
          <group position={[0, 8 + head.y, 1.6]}>
            <Box s={[5.4, 7.4, 5]} p={[0, 3.7, 0]} c={WALL} />
            <Box s={[6, 0.9, 5.6]} p={[0, 7.4, 0]} c={TRIM} />
            {roofs.visible && face < 1 ? (
              <Roof
                at={[0, 10.2 + roofs.y, 0]}
                r={4.2}
                h={5}
                s={1 - face * 0.99}
              />
            ) : null}
            {face > 0 ? (
              <group>
                {[-1.5, 0, 1.5].map((z) => (
                  <Box
                    key={z}
                    s={[1.1, 2.6 * face, 1.5]}
                    p={[0, 7.8 + 1.3 * face, z]}
                    c="#ff3b3b"
                  />
                ))}
                {[-1.4, 1.4].map((x) => (
                  <group key={x} position={[x, 5, 2.55]} scale={face}>
                    <Box s={[1.7, 1.9, 0.3]} c="#ffffff" glow={0.2} />
                    <Box
                      s={[0.8, 1, 0.3]}
                      p={[-x * 0.15, -0.1, 0.15]}
                      c="#16181d"
                    />
                  </group>
                ))}
                <Box
                  s={[2.2, 1.3, 2.6 * face]}
                  p={[0, 3.1, 2.5 + 1.3 * face]}
                  c="#ff9d2e"
                />
                <Box s={[1, 1.5 * face, 0.7]} p={[0, 1.8, 2.8]} c="#ff3b3b" />
              </group>
            ) : null}
          </group>
        ) : null}
      </group>
    </group>
  );
};
