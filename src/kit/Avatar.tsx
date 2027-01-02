import React from "react";
import { DoubleSide, LatheGeometry, Vector2 } from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { faceTexture, labelTexture, type Mood } from "./textures";

export type Look = {
  skin: string;
  shirt: string;
  pants: string;
  hair?: string;
  hat?: "crown" | "cap" | "beanie";
  hatColor?: string;
  wings?: boolean;
};
type V3 = [number, number, number];

export type AvatarProps = {
  readonly look: Look;
  readonly mood?: Mood;
  readonly at?: V3;
  /** Facing direction in radians. 0 = towards +z. */
  readonly turn?: number;
  readonly headTurn?: number;
  readonly headTilt?: number;
  /** Walk-cycle phase in seconds; omit to stand still. */
  readonly walk?: number;
  /** Seconds; raises and waves the right arm. */
  readonly wave?: number;
  /** 0..1 raise arms forward. */
  readonly reachL?: number;
  readonly reachR?: number;
  readonly armsUp?: number;
  readonly lean?: number;
  readonly spin?: V3;
  readonly tag?: string;
  readonly tagColor?: string;
  readonly sword?: boolean;
  /** Legs straight out; put the seat top at 1.3 above `at`. */
  readonly sit?: boolean;
  readonly time?: number;
};

const limb = new RoundedBoxGeometry(0.96, 1.96, 0.96, 3, 0.1);
const torso = new RoundedBoxGeometry(2, 2, 1, 3, 0.1);
const head = (() => {
  const pts = [new Vector2(0, -0.62)];
  for (let i = 0; i <= 6; i++) {
    const a = (i / 6) * (Math.PI / 2);
    pts.push(new Vector2(0.48 + 0.2 * Math.sin(a), -0.42 - 0.2 * Math.cos(a)));
  }
  for (let i = 0; i <= 6; i++) {
    const a = (i / 6) * (Math.PI / 2);
    pts.push(new Vector2(0.48 + 0.2 * Math.cos(a), 0.42 + 0.2 * Math.sin(a)));
  }
  pts.push(new Vector2(0, 0.62));
  return new LatheGeometry(pts, 28);
})();

const Box: React.FC<{
  readonly s: V3;
  readonly p?: V3;
  readonly c: string;
  readonly r?: V3;
  readonly glow?: number;
}> = ({ s, p, c, r, glow = 0 }) => (
  <mesh position={p} rotation={r} castShadow receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial
      color={c}
      roughness={0.55}
      emissive={c}
      emissiveIntensity={glow}
    />
  </mesh>
);

export const Sword: React.FC = () => (
  <group>
    <Box s={[0.24, 0.9, 0.24]} c="#5b3a22" />
    <Box s={[1.1, 0.22, 0.34]} p={[0, 0.5, 0]} c="#ffc53d" />
    <Box s={[0.36, 2.7, 0.14]} p={[0, 1.95, 0]} c="#cfe6ff" glow={0.25} />
  </group>
);

const Limb: React.FC<{
  readonly at: V3;
  readonly rot: V3;
  readonly color: string;
  readonly hand?: string;
  readonly children?: React.ReactNode;
}> = ({ at, rot, color, hand, children }) => (
  <group position={at} rotation={rot}>
    <mesh geometry={limb} position={[0, -0.8, 0]} castShadow receiveShadow>
      <meshStandardMaterial color={hand ?? color} roughness={0.55} />
    </mesh>
    {hand ? <Box s={[1, 0.95, 1]} p={[0, -0.3, 0]} c={color} /> : null}
    {children}
  </group>
);

export const Avatar: React.FC<AvatarProps> = ({
  look,
  mood = "smile",
  at = [0, 0, 0],
  turn = 0,
  headTurn = 0,
  headTilt = 0,
  walk,
  wave,
  reachL = 0,
  reachR = 0,
  armsUp = 0,
  lean = 0,
  spin = [0, 0, 0],
  tag,
  tagColor = "#ffffff",
  sword,
  sit,
  time = 0,
}) => {
  const swing = walk === undefined ? 0 : Math.sin(walk * 11) * 0.75;
  const bob = walk === undefined ? 0 : Math.abs(Math.cos(walk * 11)) * 0.14;
  const breathe = Math.sin(time * 2.4) * 0.03;
  const armR: V3 =
    wave === undefined
      ? [-swing - reachR * 1.55, 0, 0.03 + breathe + armsUp * 2.7]
      : [0, 0, 2.55 + Math.sin(wave * 12) * 0.38];
  const armL: V3 = [swing - reachL * 1.55, 0, -0.03 - breathe - armsUp * 2.7];
  return (
    <group position={at} rotation={[0, turn, 0]}>
      <group position={[0, 2 + bob, 0]} rotation={spin}>
        <Limb
          at={[-0.5, -0.2, 0]}
          rot={[sit ? -1.5 : swing, 0, 0]}
          color={look.pants}
        />
        <Limb
          at={[0.5, -0.2, 0]}
          rot={[sit ? -1.5 : -swing, 0, 0]}
          color={look.pants}
        />
        <group rotation={[lean, 0, 0]}>
          <mesh geometry={torso} position={[0, 1, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={look.shirt} roughness={0.55} />
          </mesh>
          <Limb
            at={[1.5, 1.8, 0]}
            rot={armR}
            color={look.shirt}
            hand={look.skin}
          >
            {sword ? (
              <group position={[0, -1.6, 0.3]} rotation={[1.5, 0, 0]}>
                <Sword />
              </group>
            ) : null}
          </Limb>
          <Limb
            at={[-1.5, 1.8, 0]}
            rot={armL}
            color={look.shirt}
            hand={look.skin}
          />
          {look.wings
            ? [-1, 1].map((s) => (
                <group
                  key={s}
                  position={[s * 0.4, 1.5, -0.6]}
                  rotation={[0, s * (0.35 + Math.sin(time * 5) * 0.2), 0]}
                >
                  {[0, 1, 2, 3].map((i) => (
                    <Box
                      key={i}
                      s={[2.8 - i * 0.5, 0.5, 0.16]}
                      p={[s * (1.5 - i * 0.2), 0.9 - i * 0.55, 0]}
                      r={[0, 0, s * (0.5 - i * 0.2)]}
                      c="#ffc62e"
                      glow={0.35}
                    />
                  ))}
                </group>
              ))
            : null}
          <group position={[0, 2.62, 0]} rotation={[0, headTurn, headTilt]}>
            <mesh geometry={head} castShadow receiveShadow>
              <meshStandardMaterial
                color={look.skin}
                roughness={0.5}
                side={DoubleSide}
              />
            </mesh>
            <mesh>
              <cylinderGeometry
                args={[0.69, 0.69, 1.1, 20, 1, true, -0.78, 1.56]}
              />
              <meshBasicMaterial
                map={faceTexture(mood)}
                transparent
                depthWrite={false}
              />
            </mesh>
            {look.hair ? (
              <group>
                <Box s={[1.5, 0.42, 1.5]} p={[0, 0.62, -0.04]} c={look.hair} />
                <Box s={[1.5, 0.9, 0.5]} p={[0, 0.25, -0.56]} c={look.hair} />
                <Box
                  s={[0.5, 0.34, 0.34]}
                  p={[-0.38, 0.42, 0.62]}
                  r={[0, 0, 0.25]}
                  c={look.hair}
                />
                <Box
                  s={[0.62, 0.3, 0.34]}
                  p={[0.24, 0.46, 0.62]}
                  r={[0, 0, -0.2]}
                  c={look.hair}
                />
              </group>
            ) : null}
            {look.hat === "crown" ? (
              <group position={[0, 0.72, 0]}>
                <Box s={[1.36, 0.36, 1.36]} c="#ffc62e" glow={0.35} />
                {[-0.52, 0, 0.52].map((x) => (
                  <Box
                    key={x}
                    s={[0.3, 0.5, 0.3]}
                    p={[x, 0.36, 0.52]}
                    c="#ffd75e"
                    glow={0.35}
                  />
                ))}
                {[-0.52, 0.52].map((x) => (
                  <Box
                    key={x}
                    s={[0.3, 0.5, 0.3]}
                    p={[x, 0.36, -0.52]}
                    c="#ffd75e"
                    glow={0.35}
                  />
                ))}
              </group>
            ) : null}
            {look.hat === "cap" ? (
              <group position={[0, 0.6, 0]}>
                <Box s={[1.46, 0.5, 1.46]} c={look.hatColor ?? "#e23"} />
                <Box
                  s={[1.3, 0.14, 0.8]}
                  p={[0, -0.16, 1]}
                  c={look.hatColor ?? "#e23"}
                />
              </group>
            ) : null}
            {look.hat === "beanie" ? (
              <group position={[0, 0.6, 0]}>
                <Box s={[1.5, 0.36, 1.5]} c="#f4f4f4" />
                <Box
                  s={[1.32, 0.5, 1.32]}
                  p={[0, 0.36, 0]}
                  c={look.hatColor ?? "#e23"}
                />
              </group>
            ) : null}
          </group>
        </group>
      </group>
      {tag ? (
        <sprite position={[0, 6.6 + bob, 0]} scale={[4, 1, 1]}>
          <spriteMaterial
            map={labelTexture(tag, tagColor, null)}
            transparent
            depthWrite={false}
            fog={false}
          />
        </sprite>
      ) : null}
    </group>
  );
};

export { Box };
