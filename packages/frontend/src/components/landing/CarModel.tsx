import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh, Group } from 'three';

export const CarModel = () => {
    const group = useRef<Group>(null);
    const frontWheelL = useRef<Mesh>(null);
    const frontWheelR = useRef<Mesh>(null);
    const backWheelL = useRef<Mesh>(null);
    const backWheelR = useRef<Mesh>(null);

    useFrame((state, delta) => {
        // Rotate wheels
        const speed = 10;
        if (frontWheelL.current) frontWheelL.current.rotation.x -= speed * delta;
        if (frontWheelR.current) frontWheelR.current.rotation.x -= speed * delta;
        if (backWheelL.current) backWheelL.current.rotation.x -= speed * delta;
        if (backWheelR.current) backWheelR.current.rotation.x -= speed * delta;
    });

    const bodyColor = "#115DF7"; // Brand Blue
    const wheelColor = "#1e293b";
    const rimColor = "#22c55e"; // Green accent

    return (
        <group ref={group}>
            {/* Car Body (Chassis) */}
            <mesh position={[0, 0.6, 0]} castShadow receiveShadow>
                <boxGeometry args={[4.2, 0.7, 1.8]} />
                <meshStandardMaterial color={bodyColor} metalness={0.6} roughness={0.4} />
            </mesh>

            {/* Cabin (Top) */}
            <mesh position={[-0.2, 1.3, 0]} castShadow receiveShadow>
                <boxGeometry args={[2.5, 0.8, 1.6]} />
                <meshStandardMaterial color="#bfdbfe" metalness={0.9} roughness={0.1} transparent opacity={0.9} />
            </mesh>

            {/* Headlights */}
            <mesh position={[2.11, 0.6, 0.6]}>
                <boxGeometry args={[0.1, 0.3, 0.4]} />
                <meshStandardMaterial color="#fef08a" emissive="#fef08a" emissiveIntensity={2} />
            </mesh>
            <mesh position={[2.11, 0.6, -0.6]}>
                <boxGeometry args={[0.1, 0.3, 0.4]} />
                <meshStandardMaterial color="#fef08a" emissive="#fef08a" emissiveIntensity={2} />
            </mesh>

            {/* Taillights */}
            <mesh position={[-2.11, 0.6, 0.6]}>
                <boxGeometry args={[0.1, 0.3, 0.4]} />
                <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={2} />
            </mesh>
            <mesh position={[-2.11, 0.6, -0.6]}>
                <boxGeometry args={[0.1, 0.3, 0.4]} />
                <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={2} />
            </mesh>

            {/* Wheels */}
            <group position={[1.4, 0.35, 0.9]}>
                <mesh ref={frontWheelL} rotation={[0, 0, Math.PI / 2]}>
                    <cylinderGeometry args={[0.35, 0.35, 0.4, 32]} />
                    <meshStandardMaterial color={wheelColor} />
                </mesh>
                <mesh rotation={[0, 0, Math.PI / 2]} position={[0.01, 0, 0]}>
                    <cylinderGeometry args={[0.2, 0.2, 0.41, 16]} />
                    <meshStandardMaterial color={rimColor} metalness={0.8} />
                </mesh>
            </group>

            <group position={[1.4, 0.35, -0.9]}>
                <mesh ref={frontWheelR} rotation={[0, 0, Math.PI / 2]}>
                    <cylinderGeometry args={[0.35, 0.35, 0.4, 32]} />
                    <meshStandardMaterial color={wheelColor} />
                </mesh>
                <mesh rotation={[0, 0, Math.PI / 2]} position={[0.01, 0, 0]}>
                    <cylinderGeometry args={[0.2, 0.2, 0.41, 16]} />
                    <meshStandardMaterial color={rimColor} metalness={0.8} />
                </mesh>
            </group>

            <group position={[-1.4, 0.35, 0.9]}>
                <mesh ref={backWheelL} rotation={[0, 0, Math.PI / 2]}>
                    <cylinderGeometry args={[0.35, 0.35, 0.4, 32]} />
                    <meshStandardMaterial color={wheelColor} />
                </mesh>
                <mesh rotation={[0, 0, Math.PI / 2]} position={[0.01, 0, 0]}>
                    <cylinderGeometry args={[0.2, 0.2, 0.41, 16]} />
                    <meshStandardMaterial color={rimColor} metalness={0.8} />
                </mesh>
            </group>

            <group position={[-1.4, 0.35, -0.9]}>
                <mesh ref={backWheelR} rotation={[0, 0, Math.PI / 2]}>
                    <cylinderGeometry args={[0.35, 0.35, 0.4, 32]} />
                    <meshStandardMaterial color={wheelColor} />
                </mesh>
                <mesh rotation={[0, 0, Math.PI / 2]} position={[0.01, 0, 0]}>
                    <cylinderGeometry args={[0.2, 0.2, 0.41, 16]} />
                    <meshStandardMaterial color={rimColor} metalness={0.8} />
                </mesh>
            </group>
        </group>
    );
};
