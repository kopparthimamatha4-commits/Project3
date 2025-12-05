import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { CarModel } from './CarModel';
import { Group } from 'three';

const MovingCar = () => {
    const carRef = useRef<Group>(null);

    useFrame((state, delta) => {
        if (carRef.current) {
            carRef.current.position.x += 8 * delta; // Speed

            // Loop logic
            if (carRef.current.position.x > 15) {
                carRef.current.position.x = -15;
            }
        }
    });

    return (
        <group ref={carRef} position={[-15, -0.5, 0]}>
            <CarModel />
        </group>
    );
};

export const Car3DScene = () => {
    return (
        <div className="w-full h-full">
            <Canvas shadows camera={{ position: [0, 2, 10], fov: 40 }}>
                <ambientLight intensity={0.8} />
                <directionalLight
                    position={[5, 10, 5]}
                    intensity={1.5}
                    castShadow
                    shadow-mapSize-width={1024}
                    shadow-mapSize-height={1024}
                />
                <pointLight position={[-10, 5, -5]} intensity={0.5} color="#blue" />

                <MovingCar />

                {/* Ground Shadow Receiver (Invisible but receives shadow) */}
                <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
                    <planeGeometry args={[100, 10]} />
                    <shadowMaterial opacity={0.3} />
                </mesh>
            </Canvas>
        </div>
    );
};
