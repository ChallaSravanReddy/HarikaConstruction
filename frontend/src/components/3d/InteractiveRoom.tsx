import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function InteractiveRoom({ wallColor, sofaColor }: { wallColor: string, sofaColor: string }) {
    const roomRef = useRef<THREE.Group>(null);

    // Simple procedural geometry to represent a modern apartment living room structure

    return (
        <group ref={roomRef}>
            {/* Floor */}
            <mesh receiveShadow position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[10, 10]} />
                <meshStandardMaterial color="#8B5A2B" roughness={0.8} /> {/* Wooden finish base */}
            </mesh>

            {/* Back Wall */}
            <mesh castShadow receiveShadow position={[0, 2, -5]}>
                <boxGeometry args={[10, 4, 0.2]} />
                <meshStandardMaterial color={wallColor} roughness={0.9} />
            </mesh>

            {/* Left Wall */}
            <mesh castShadow receiveShadow position={[-5, 2, 0]} rotation={[0, Math.PI / 2, 0]}>
                <boxGeometry args={[10, 4, 0.2]} />
                <meshStandardMaterial color={wallColor} roughness={0.9} />
            </mesh>

            {/* Right Wall with large Window Cutout representation */}
            <mesh castShadow receiveShadow position={[5, 2, 0]} rotation={[0, -Math.PI / 2, 0]}>
                <boxGeometry args={[10, 4, 0.2]} />
                <meshStandardMaterial color={wallColor} transparent opacity={0.3} roughness={0.1} /> {/* Glass wall */}
            </mesh>

            {/* Mock Sofa Entity */}
            <group position={[0, 0.5, -2]}>
                {/* Base */}
                <mesh castShadow receiveShadow position={[0, 0, 0]}>
                    <boxGeometry args={[3, 0.5, 1]} />
                    <meshStandardMaterial color={sofaColor} roughness={0.7} />
                </mesh>
                {/* Backrest */}
                <mesh castShadow receiveShadow position={[0, 0.5, -0.4]}>
                    <boxGeometry args={[3, 1, 0.2]} />
                    <meshStandardMaterial color={sofaColor} roughness={0.7} />
                </mesh>
                {/* Armrests */}
                <mesh castShadow receiveShadow position={[-1.4, 0.25, 0]}>
                    <boxGeometry args={[0.2, 0.8, 1]} />
                    <meshStandardMaterial color={sofaColor} roughness={0.7} />
                </mesh>
                <mesh castShadow receiveShadow position={[1.4, 0.25, 0]}>
                    <boxGeometry args={[0.2, 0.8, 1]} />
                    <meshStandardMaterial color={sofaColor} roughness={0.7} />
                </mesh>
            </group>

            {/* Mock Coffee Table */}
            <group position={[0, 0.4, 0]}>
                <mesh castShadow receiveShadow position={[0, 0, 0]}>
                    <boxGeometry args={[1.5, 0.1, 1]} />
                    <meshStandardMaterial color="#333333" metalness={0.8} roughness={0.2} />
                </mesh>
                <mesh castShadow receiveShadow position={[-0.7, -0.2, -0.4]}>
                    <cylinderGeometry args={[0.05, 0.05, 0.4]} />
                    <meshStandardMaterial color="#c0c0c0" metalness={1} roughness={0.2} />
                </mesh>
                <mesh castShadow receiveShadow position={[0.7, -0.2, -0.4]}>
                    <cylinderGeometry args={[0.05, 0.05, 0.4]} />
                    <meshStandardMaterial color="#c0c0c0" metalness={1} roughness={0.2} />
                </mesh>
                <mesh castShadow receiveShadow position={[-0.7, -0.2, 0.4]}>
                    <cylinderGeometry args={[0.05, 0.05, 0.4]} />
                    <meshStandardMaterial color="#c0c0c0" metalness={1} roughness={0.2} />
                </mesh>
                <mesh castShadow receiveShadow position={[0.7, -0.2, 0.4]}>
                    <cylinderGeometry args={[0.05, 0.05, 0.4]} />
                    <meshStandardMaterial color="#c0c0c0" metalness={1} roughness={0.2} />
                </mesh>
            </group>

            {/* Modern Floor Lamp */}
            <group position={[-3, 1.5, -3]}>
                <mesh castShadow position={[0, -0.5, 0]}>
                    <cylinderGeometry args={[0.05, 0.05, 2]} />
                    <meshStandardMaterial color="#000000" metalness={0.8} />
                </mesh>
                <mesh position={[0, 0.5, 0]}>
                    <sphereGeometry args={[0.3]} />
                    <meshStandardMaterial color="#ffeedd" emissive="#ffddaa" emissiveIntensity={0.5} />
                </mesh>
                <pointLight position={[0, 0.5, 0]} intensity={2} distance={10} color="#ffddaa" castShadow />
            </group>

        </group>
    );
}
