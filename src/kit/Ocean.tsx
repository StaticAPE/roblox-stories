import React from "react";
import { AdditiveBlending, DoubleSide } from "three";
import { random } from "remotion";
import { Box } from "./Avatar";
import { useSeconds } from "./timing";

type V3 = [number, number, number];

/** Blocky sea with its surface at y. `drift` scrolls it sideways, for shots on a moving boat. */
export const Sea: React.FC<{
  readonly y?: number;
  readonly dark?: boolean;
  readonly drift?: number;
}> = ({ y = 0, dark = false, drift = 0 }) => {
  const t = useSeconds();
  return (
    <group position={[0, y, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[600, 600]} />
        <meshBasicMaterial color={dark ? "#04121c" : "#0c4a63"} />
      </mesh>
      {new Array(110).fill(0).map((_, i) => {
        const w = 2 + random(`ww${i}`) * 6;
        const x = (((random(`wx${i}`) * 140 + t * drift) % 140) + 140) % 140;
        return (
          <mesh
            key={i}
            position={[
              x - 70,
              Math.sin(t * 1.4 + i) * 0.22 - 0.1,
              36 - random(`wz${i}`) * 130,
            ]}
          >
            <boxGeometry args={[w, 0.5, 0.7]} />
            <meshBasicMaterial
              color={
                dark
                  ? i % 3
                    ? "#0a2230"
                    : "#103040"
                  : i % 3
                    ? "#1a6a86"
                    : "#3f9db5"
              }
            />
          </mesh>
        );
      })}
    </group>
  );
};

/** Lighthouse standing on `at`; the lamp is 31 studs up. */
export const Lighthouse: React.FC<{
  readonly at: V3;
  readonly on: boolean;
  readonly angle: number;
}> = ({ at, on, angle }) => (
  <group position={at}>
    {[0, 1, 2, 3, 4].map((i) => (
      <mesh key={i} position={[0, 2.75 + i * 5.5, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[4.4 - i * 0.35, 4.75 - i * 0.35, 5.5, 16]} />
        <meshStandardMaterial
          color={i % 2 ? "#f3f0e6" : "#d8402f"}
          roughness={0.7}
        />
      </mesh>
    ))}
    <Box s={[8.4, 0.8, 8.4]} p={[0, 27.9, 0]} c="#2b3242" />
    <mesh position={[0, 31, 0]}>
      <cylinderGeometry args={[2.3, 2.3, 5.4, 12]} />
      <meshBasicMaterial color={on ? "#fff2b0" : "#1b2530"} />
    </mesh>
    <mesh position={[0, 35.4, 0]}>
      <coneGeometry args={[4, 3.6, 12]} />
      <meshStandardMaterial color="#d8402f" />
    </mesh>
    <Box s={[3.6, 6.2, 0.6]} p={[0, 3.1, 4.6]} c="#6b4226" />
    <Box s={[0.5, 0.5, 0.4]} p={[1.1, 3, 5]} c="#ffc53d" glow={0.4} />
    {on ? (
      <group position={[0, 31, 0]} rotation={[0, angle, 0]}>
        {[1, -1].map((s) => (
          <mesh
            key={s}
            position={[s * 36, 0, 0]}
            rotation={[0, 0, (s * Math.PI) / 2]}
          >
            <coneGeometry args={[8, 70, 20, 1, true]} />
            <meshBasicMaterial
              color="#ffe9a0"
              transparent
              opacity={0.24}
              blending={AdditiveBlending}
              depthWrite={false}
              side={DoubleSide}
              fog={false}
            />
          </mesh>
        ))}
      </group>
    ) : null}
  </group>
);

export const Island: React.FC = () => (
  <>
    <Box s={[26, 3, 24]} p={[0, -0.2, -6]} c="#7d8794" />
    <Box s={[23, 0.6, 21]} p={[0, 1.3, -6]} c="#4f9a58" />
    <Box s={[4, 0.3, 14]} p={[0, 1.6, -1]} c="#c9b48a" />
    <Box s={[4, 3.4, 4]} p={[-12, 0.6, 3]} c="#5f6875" />
    <Box s={[5, 2.6, 3]} p={[12, 0.4, 1]} c="#6d7683" />
  </>
);

/** Pairs of red lights low on the water. open 1 = lit, 0 = blinked shut. */
export const RedLights: React.FC<{
  readonly at: V3;
  readonly open?: number;
  readonly s?: number;
  readonly shift?: number;
}> = ({ at, open = 1, s = 1, shift = 0 }) => (
  <group position={at}>
    {[-26, -15, -6, 4, 13, 23].map((x, i) =>
      [-1, 1].map((k) => (
        <mesh
          key={`${x}${k}`}
          position={[x + shift + k * 1.15 * s, (i % 3) * 0.7, -(i % 2) * 7]}
        >
          <boxGeometry args={[s, s * Math.max(0.06, open), s]} />
          <meshBasicMaterial color="#ff3340" fog={false} />
        </mesh>
      )),
    )}
  </group>
);

/** Huge blocky thing from the deep. `at` is at the waterline; about 17 studs show above it. */
export const SeaGiant: React.FC<{
  readonly at: V3;
  readonly open?: number;
  readonly turn?: number;
  readonly s?: number;
}> = ({ at, open = 1, turn = 0, s = 1 }) => (
  <group position={at} rotation={[0, turn, 0]} scale={s}>
    <Box s={[15, 24, 11]} p={[0, -1, 0]} c="#2a7484" />
    <Box s={[12, 3.4, 9]} p={[0, 12.4, 0]} c="#328596" />
    {[-4, 0, 4].map((x) => (
      <Box
        key={x}
        s={[1.6, 4, 1.6]}
        p={[x, 15.4 - Math.abs(x) * 0.2, 0]}
        r={[0, 0, -x * 0.07]}
        c="#38a0a0"
      />
    ))}
    {[-1, 1].map((k) => (
      <group key={k} position={[k * 3.5, 7.4, 5.6]}>
        <Box s={[4.4, 4.4, 0.5]} c="#0c2a33" />
        <mesh position={[0, 0, 0.3]}>
          <boxGeometry args={[3.7, 3.7 * Math.max(0.05, open), 0.5]} />
          <meshBasicMaterial color="#ff3340" fog={false} />
        </mesh>
        <mesh position={[0, 0, 0.6]}>
          <boxGeometry args={[0.9, 3 * Math.max(0.04, open), 0.4]} />
          <meshBasicMaterial color="#1a0508" fog={false} />
        </mesh>
      </group>
    ))}
    <Box s={[9.5, 0.8, 0.5]} p={[0, 2.9, 5.6]} c="#0c2a33" />
    {[-3.4, -1.1, 1.1, 3.4].map((x) => (
      <Box key={x} s={[0.9, 0.9, 0.5]} p={[x, 2.7, 5.8]} c="#e9f3e6" />
    ))}
  </group>
);

export const Boat: React.FC<{ readonly children?: React.ReactNode }> = ({
  children,
}) => {
  const t = useSeconds();
  return (
    <group
      position={[0, Math.sin(t * 2) * 0.22, 0]}
      rotation={[0, 0, Math.sin(t * 1.7) * 0.04]}
    >
      <Box s={[9, 1.8, 4.2]} p={[0, 0.4, 0]} c="#b5713a" />
      <Box s={[9.4, 0.4, 4.6]} p={[0, 1.4, 0]} c="#e8b873" />
      <Box s={[2, 1.6, 3]} p={[5.2, 0.7, 0]} c="#b5713a" />
      <Box s={[0.4, 5, 0.4]} p={[3.4, 3.8, -1]} c="#6b4226" />
      <Box s={[1, 1.2, 1]} p={[3.4, 6.4, -1]} c="#ffd36b" glow={1} />
      {children}
    </group>
  );
};
