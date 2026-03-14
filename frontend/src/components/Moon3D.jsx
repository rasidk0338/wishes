import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Torus } from '@react-three/drei';
import * as THREE from 'three';

function CrescentMoon() {
  const moonRef = useRef();
  const glowRef = useRef();
  const lightRef = useRef();

  useFrame((state) => {
    if (moonRef.current) {
      // Slow rotation
      moonRef.current.rotation.y += 0.0005;
      moonRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
    }
    
    if (lightRef.current) {
      // Subtle pulsing of the glow
      const intensity = 1.5 + Math.sin(state.clock.elapsedTime * 0.3) * 0.3;
      lightRef.current.intensity = intensity;
    }

    if (glowRef.current) {
      glowRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.05);
    }
  });

  return (
    <group>
      {/* Main crescent moon body */}
      <Sphere ref={moonRef} args={[1, 64, 64]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#ffd700"
          emissive="#ff8c00"
          emissiveIntensity={0.8}
          metalness={0.9}
          roughness={0.1}
          distort={0.15}
          speed={0.3}
        />
      </Sphere>

      {/* Create crescent shape by subtracting with another sphere */}
      <Sphere args={[0.75, 64, 64]} position={[0.35, 0, 0]} rotation={[0, 0, Math.PI / 4]}>
        <meshBasicMaterial visible={false} />
      </Sphere>

      {/* Inner glow sphere */}
      <Sphere ref={glowRef} args={[1.3, 32, 32]} position={[0, 0, 0]}>
        <meshBasicMaterial
          color="#ffd700"
          transparent
          opacity={0.15}
          side={THREE.BackSide}
        />
      </Sphere>

      {/* Inner glow */}
      <pointLight ref={lightRef} position={[0, 0, 0]} intensity={2} color="#ffd700" distance={5} />
      
      {/* Rim lighting */}
      <pointLight position={[2, 2, 2]} intensity={1} color="#ff8c00" />
      <pointLight position={[-2, -2, -2]} intensity={0.5} color="#ffd700" />
      <pointLight position={[0, 3, 0]} intensity={0.8} color="#fff8dc" />
    </group>
  );
}

function Lantern({ position, delay, scale }) {
  const lanternRef = useRef();
  
  useFrame((state) => {
    if (lanternRef.current) {
      lanternRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5 + delay) * 0.3;
      lanternRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3 + delay) * 0.1;
    }
  });

  return (
    <group ref={lanternRef} position={position} scale={[scale, scale, scale]}>
      {/* Lantern body */}
      <Sphere args={[0.15, 16, 16]} position={[0, 0, 0]}>
        <meshStandardMaterial
          color="#ff8c00"
          emissive="#ff6600"
          emissiveIntensity={0.8}
          transparent
          opacity={0.9}
        />
      </Sphere>
      {/* Lantern glow */}
      <pointLight position={[0, 0, 0]} intensity={0.5} color="#ff8c00" distance={2} />
      {/* String */}
      <cylinderGeometry args={[0.01, 0.01, 0.5, 8]} />
      <meshStandardMaterial color="#d4af37" />
    </group>
  );
}

function FloatingLanterns() {
  const lanterns = useMemo(() => [
    { position: [-3, 1, -2], delay: 0, scale: 0.8 },
    { position: [3, 1.5, -1.5], delay: 1, scale: 0.7 },
    { position: [-2.5, -0.5, -2.5], delay: 2, scale: 0.6 },
    { position: [2.5, -1, -2], delay: 1.5, scale: 0.75 },
    { position: [-1.5, 2, -3], delay: 0.5, scale: 0.5 },
    { position: [1.5, 2.5, -2.5], delay: 2.5, scale: 0.6 },
  ], []);

  return (
    <group>
      {lanterns.map((lantern, index) => (
        <Lantern
          key={index}
          position={lantern.position}
          delay={lantern.delay}
          scale={lantern.scale}
        />
      ))}
    </group>
  );
}

function Stars() {
  const starsRef = useRef();
  
  // Generate random star positions
  const positions = new Float32Array(1500 * 3);
  const colors = new Float32Array(1500 * 3);
  
  for (let i = 0; i < 1500; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 150;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 150;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 150;
    
    // Add subtle color variation
    colors[i * 3] = 1;
    colors[i * 3 + 1] = 1;
    colors[i * 3 + 2] = 0.9 + Math.random() * 0.1;
  }

  useFrame((state) => {
    if (starsRef.current) {
      starsRef.current.rotation.y += 0.00005;
    }
  });

  return (
    <points ref={starsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.15}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
}

function Clouds() {
  const clouds = useMemo(() => [
    { position: [-5, 2, -5], scale: 1 },
    { position: [4, -1, -6], scale: 1.2 },
    { position: [-3, -2, -4], scale: 0.8 },
    { position: [5, 1, -7], scale: 1.1 },
  ], []);

  return (
    <group>
      {clouds.map((cloud, index) => (
        <Cloud key={index} position={cloud.position} scale={cloud.scale} />
      ))}
    </group>
  );
}

function Cloud({ position, scale }) {
  const cloudRef = useRef();
  
  useFrame((state) => {
    if (cloudRef.current) {
      cloudRef.current.position.x = position[0] + Math.sin(state.clock.elapsedTime * 0.2) * 0.5;
      cloudRef.current.position.y = position[1] + Math.cos(state.clock.elapsedTime * 0.15) * 0.3;
    }
  });

  return (
    <group ref={cloudRef} position={position} scale={[scale, scale, scale]}>
      {[...Array(5)].map((_, i) => (
        <Sphere
          key={i}
          args={[0.3 + Math.random() * 0.2, 16, 16]}
          position={[
            (Math.random() - 0.5) * 1.5,
            (Math.random() - 0.5) * 0.5,
            (Math.random() - 0.5) * 0.5
          ]}
        >
          <meshStandardMaterial
            color="#4a5568"
            transparent
            opacity={0.15}
          />
        </Sphere>
      ))}
    </group>
  );
}

function Sparkles() {
  const sparklesRef = useRef();
  const positions = new Float32Array(200 * 3);
  
  for (let i = 0; i < 200; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 5;
  }

  useFrame((state) => {
    if (sparklesRef.current) {
      sparklesRef.current.rotation.z += 0.001;
    }
  });

  return (
    <points ref={sparklesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.2}
        color="#ffd700"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

export default function Moon3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 50 }}
      className="w-full h-full"
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={0.5} />
      
      <Stars />
      <Clouds />
      <CrescentMoon />
      <FloatingLanterns />
      <Sparkles />
    </Canvas>
  );
}
