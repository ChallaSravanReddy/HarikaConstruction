"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useRef, useState, useEffect } from "react";
import * as THREE from "three";

// ─── ROOM: LIVING ROOM ─────────────────────────────────────────────────────
function LivingRoom({ wallColor }: { wallColor: string }) {
  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[10, 10]} />
        <meshLambertMaterial color="#a0785a" />
      </mesh>
      {/* Back wall */}
      <mesh position={[0, 2.5, -5]}>
        <boxGeometry args={[10, 5, 0.15]} />
        <meshLambertMaterial color={wallColor} />
      </mesh>
      {/* Left wall */}
      <mesh position={[-5, 2.5, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[10, 5, 0.15]} />
        <meshLambertMaterial color={wallColor} />
      </mesh>
      {/* Sofa base */}
      <mesh position={[0, 0.35, -3]}>
        <boxGeometry args={[3.5, 0.7, 1.2]} />
        <meshLambertMaterial color="#5b7fa6" />
      </mesh>
      {/* Sofa backrest */}
      <mesh position={[0, 0.9, -3.55]}>
        <boxGeometry args={[3.5, 1.1, 0.25]} />
        <meshLambertMaterial color="#5b7fa6" />
      </mesh>
      {/* Sofa left arm */}
      <mesh position={[-1.65, 0.6, -3]}>
        <boxGeometry args={[0.2, 1, 1.2]} />
        <meshLambertMaterial color="#4a6e95" />
      </mesh>
      {/* Sofa right arm */}
      <mesh position={[1.65, 0.6, -3]}>
        <boxGeometry args={[0.2, 1, 1.2]} />
        <meshLambertMaterial color="#4a6e95" />
      </mesh>
      {/* Coffee table */}
      <mesh position={[0, 0.3, -0.8]}>
        <boxGeometry args={[1.6, 0.1, 0.9]} />
        <meshLambertMaterial color="#222" />
      </mesh>
      {/* TV stand */}
      <mesh position={[0, 0.4, -4.8]}>
        <boxGeometry args={[2.5, 0.8, 0.4]} />
        <meshLambertMaterial color="#333" />
      </mesh>
      {/* TV screen */}
      <mesh position={[0, 1.5, -4.85]}>
        <boxGeometry args={[2.2, 1.3, 0.07]} />
        <meshLambertMaterial color="#111" />
      </mesh>
      {/* Floor lamp pole */}
      <mesh position={[-3.5, 1.2, -3.5]}>
        <cylinderGeometry args={[0.04, 0.04, 2.4, 8]} />
        <meshLambertMaterial color="#555" />
      </mesh>
      {/* Floor lamp head */}
      <mesh position={[-3.5, 2.5, -3.5]}>
        <sphereGeometry args={[0.25, 12, 12]} />
        <meshStandardMaterial color="#fff9e6" emissive="#ffcc44" emissiveIntensity={1.5} />
      </mesh>
      {/* Rug */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -1.5]}>
        <planeGeometry args={[4, 3]} />
        <meshLambertMaterial color="#c2956b" />
      </mesh>
    </group>
  );
}

// ─── ROOM: BEDROOM ─────────────────────────────────────────────────────────
function Bedroom({ wallColor }: { wallColor: string }) {
  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[10, 10]} />
        <meshLambertMaterial color="#d4c5b0" />
      </mesh>
      {/* Back wall */}
      <mesh position={[0, 2.5, -5]}>
        <boxGeometry args={[10, 5, 0.15]} />
        <meshLambertMaterial color={wallColor} />
      </mesh>
      {/* Left wall */}
      <mesh position={[-5, 2.5, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[10, 5, 0.15]} />
        <meshLambertMaterial color={wallColor} />
      </mesh>
      {/* Bed frame */}
      <mesh position={[0, 0.2, -3]}>
        <boxGeometry args={[3, 0.4, 5]} />
        <meshLambertMaterial color="#6b4226" />
      </mesh>
      {/* Mattress */}
      <mesh position={[0, 0.55, -3]}>
        <boxGeometry args={[2.9, 0.35, 4.8]} />
        <meshLambertMaterial color="#e8e0d8" />
      </mesh>
      {/* Headboard */}
      <mesh position={[0, 1.2, -5.25]}>
        <boxGeometry args={[3, 1.6, 0.18]} />
        <meshLambertMaterial color="#5a3820" />
      </mesh>
      {/* Pillow left */}
      <mesh position={[-0.7, 0.9, -4.5]}>
        <boxGeometry args={[1, 0.25, 0.65]} />
        <meshLambertMaterial color="#fff" />
      </mesh>
      {/* Pillow right */}
      <mesh position={[0.7, 0.9, -4.5]}>
        <boxGeometry args={[1, 0.25, 0.65]} />
        <meshLambertMaterial color="#fff" />
      </mesh>
      {/* Blanket */}
      <mesh position={[0, 0.78, -1.8]}>
        <boxGeometry args={[2.9, 0.15, 3]} />
        <meshLambertMaterial color="#8fa8c8" />
      </mesh>
      {/* Bedside table left */}
      <mesh position={[-2.2, 0.35, -4]}>
        <boxGeometry args={[0.75, 0.7, 0.75]} />
        <meshLambertMaterial color="#5a3820" />
      </mesh>
      {/* Bedside table right */}
      <mesh position={[2.2, 0.35, -4]}>
        <boxGeometry args={[0.75, 0.7, 0.75]} />
        <meshLambertMaterial color="#5a3820" />
      </mesh>
      {/* Ceiling light */}
      <mesh position={[0, 3.9, -2.5]}>
        <sphereGeometry args={[0.25, 12, 12]} />
        <meshStandardMaterial color="#fffbe8" emissive="#ffeecc" emissiveIntensity={2} />
      </mesh>
    </group>
  );
}

// ─── ROOM: KITCHEN ─────────────────────────────────────────────────────────
function Kitchen({ wallColor }: { wallColor: string }) {
  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[10, 10]} />
        <meshLambertMaterial color="#e0e0e0" />
      </mesh>
      {/* Back wall */}
      <mesh position={[0, 2.5, -5]}>
        <boxGeometry args={[10, 5, 0.15]} />
        <meshLambertMaterial color={wallColor} />
      </mesh>
      {/* Left wall */}
      <mesh position={[-5, 2.5, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[10, 5, 0.15]} />
        <meshLambertMaterial color={wallColor} />
      </mesh>
      {/* Counter base */}
      <mesh position={[-1.5, 0.5, -4.5]}>
        <boxGeometry args={[7, 1, 1]} />
        <meshLambertMaterial color="#fff" />
      </mesh>
      {/* Counter top */}
      <mesh position={[-1.5, 1.06, -4.5]}>
        <boxGeometry args={[7, 0.1, 1.05]} />
        <meshLambertMaterial color="#222" />
      </mesh>
      {/* Overhead cabinets */}
      <mesh position={[-1.5, 2.9, -4.6]}>
        <boxGeometry args={[7, 1.2, 0.65]} />
        <meshLambertMaterial color="#f0f0f0" />
      </mesh>
      {/* Sink */}
      <mesh position={[1, 1.15, -4.5]}>
        <boxGeometry args={[1.2, 0.25, 0.8]} />
        <meshLambertMaterial color="#bbb" />
      </mesh>
      {/* Fridge */}
      <mesh position={[3.8, 1.5, -4.5]}>
        <boxGeometry args={[1, 3, 1]} />
        <meshLambertMaterial color="#ddd" />
      </mesh>
      {/* Kitchen island */}
      <mesh position={[0, 0.55, 0.5]}>
        <boxGeometry args={[2.4, 1.1, 1.2]} />
        <meshLambertMaterial color="#e8e8e8" />
      </mesh>
      {/* Island top */}
      <mesh position={[0, 1.12, 0.5]}>
        <boxGeometry args={[2.45, 0.1, 1.25]} />
        <meshLambertMaterial color="#111" />
      </mesh>
      {/* Pendant lamp 1 */}
      <mesh position={[-0.6, 2.8, 0.5]}>
        <sphereGeometry args={[0.15, 10, 10]} />
        <meshStandardMaterial color="#fff8e6" emissive="#ffcc44" emissiveIntensity={2} />
      </mesh>
      {/* Pendant lamp 2 */}
      <mesh position={[0.6, 2.8, 0.5]}>
        <sphereGeometry args={[0.15, 10, 10]} />
        <meshStandardMaterial color="#fff8e6" emissive="#ffcc44" emissiveIntensity={2} />
      </mesh>
    </group>
  );
}

// ─── SCENE CONTROLLER ──────────────────────────────────────────────────────
// Drives BOTH camera position and OrbitControls target in one useFrame loop.
// This avoids the conflict where OrbitControls overrides direct camera.lookAt calls.
function SceneController({
  target,
  controlsRef,
}: {
  target: [number, number, number];
  controlsRef: React.RefObject<any>;
}) {
  const { camera } = useThree();
  const destPos = useRef(new THREE.Vector3(target[0], target[1] + 3, target[2] + 8));
  const destLookAt = useRef(new THREE.Vector3(target[0], target[1] + 1, target[2]));

  useEffect(() => {
    destPos.current.set(target[0], target[1] + 3, target[2] + 8);
    destLookAt.current.set(target[0], target[1] + 1, target[2]);
  }, [target]);

  useFrame(() => {
    camera.position.lerp(destPos.current, 0.05);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(destLookAt.current, 0.05);
      controlsRef.current.update();
    }
  });

  return null;
}

// ─── DATA ──────────────────────────────────────────────────────────────────
const ROOMS = [
  { id: "living",  label: "Living Room", component: LivingRoom, cameraTarget: [0, 0, -1] as [number,number,number] },
  { id: "bedroom", label: "Bedroom",     component: Bedroom,    cameraTarget: [0, 0, -2] as [number,number,number] },
  { id: "kitchen", label: "Kitchen",     component: Kitchen,    cameraTarget: [0, 0,  0] as [number,number,number] },
];

const WALL_COLORS: Record<string, { label: string; hex: string }[]> = {
  living:  [{ label:"Cream",    hex:"#f0ebe2" }, { label:"Sage",      hex:"#c8dfc8" }, { label:"Blush",  hex:"#e8d0c8" }, { label:"Periwinkle", hex:"#c8d0e8" }],
  bedroom: [{ label:"Lavender", hex:"#e0d8f0" }, { label:"Rose",      hex:"#f0e0e0" }, { label:"Mint",   hex:"#d4ede4" }, { label:"Butter",     hex:"#f0f0d8" }],
  kitchen: [{ label:"Warm",     hex:"#f2efec" }, { label:"Teal",      hex:"#daeaea" }, { label:"Linen",  hex:"#ede8e0" }, { label:"Slate",      hex:"#e4e4f0" }],
};

// ─── MAIN COMPONENT ────────────────────────────────────────────────────────
export default function ThreeDViewer() {
  const [activeRoom, setActiveRoom] = useState(0);
  const [colorIdx, setColorIdx] = useState(0);
  const controlsRef = useRef<any>(null);

  const room = ROOMS[activeRoom];
  const RoomComponent = room.component;
  const wallColor = WALL_COLORS[room.id][colorIdx].hex;
  const colorLabel = WALL_COLORS[room.id][colorIdx].label;

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", overflow: "hidden" }}>

      {/* ── Tab bar ── */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "12px 16px", background: "#fff", borderBottom: "1px solid #e2e8f0", flexShrink: 0 }}>
        {ROOMS.map((r, i) => (
          <button
            key={r.id}
            onClick={() => { setActiveRoom(i); setColorIdx(0); }}
            style={{
              padding: "8px 18px",
              borderRadius: 999,
              border: "none",
              cursor: "pointer",
              fontWeight: 600,
              fontSize: 13,
              background: activeRoom === i ? "#d4af37" : "transparent",
              color: activeRoom === i ? "#fff" : "#475569",
              transition: "all 0.2s",
            }}
          >
            {r.label}
          </button>
        ))}

        {/* Wall colour picker */}
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 11, color: "#94a3b8", fontWeight: 600 }}>WALL</span>
          {WALL_COLORS[room.id].map((c, i) => (
            <button
              key={i}
              title={c.label}
              onClick={() => setColorIdx(i)}
              style={{
                width: 22,
                height: 22,
                borderRadius: "50%",
                border: colorIdx === i ? "2.5px solid #d4af37" : "2px solid #cbd5e1",
                background: c.hex,
                cursor: "pointer",
                transform: colorIdx === i ? "scale(1.15)" : "scale(1)",
                transition: "all 0.15s",
              }}
            />
          ))}
        </div>
      </div>

      {/* ── 3D Canvas ── */}
      <div style={{ flex: 1, minHeight: 0, background: "#e8edf2" }}>
        <Canvas
          camera={{ position: [0, 4, 9], fov: 50 }}
          style={{ width: "100%", height: "100%", display: "block" }}
          shadows
        >
          {/* Lights only — no network-dependent Environment preset */}
          <color attach="background" args={["#e8edf2"]} />
          <ambientLight intensity={0.8} />
          <directionalLight position={[5, 10, 5]} intensity={1.5} castShadow />
          <directionalLight position={[-5, 8, -3]} intensity={0.4} color="#ffe0bb" />
          <pointLight position={[0, 5, 0]} intensity={0.5} />

          <RoomComponent wallColor={wallColor} />

          <SceneController target={room.cameraTarget} controlsRef={controlsRef} />
          <OrbitControls
            ref={controlsRef}
            enablePan={false}
            minDistance={4}
            maxDistance={14}
            minPolarAngle={0.1}
            maxPolarAngle={Math.PI / 2.05}
          />
        </Canvas>
      </div>

      {/* ── Hint bar ── */}
      <div style={{ background: "#fff", borderTop: "1px solid #e2e8f0", padding: "6px 16px", display: "flex", justifyContent: "space-between", fontSize: 11, color: "#94a3b8", flexShrink: 0 }}>
        <span>🖱 Drag to rotate · Scroll to zoom</span>
        <span style={{ fontWeight: 600, color: "#64748b" }}>{room.label} — {colorLabel}</span>
      </div>
    </div>
  );
}
