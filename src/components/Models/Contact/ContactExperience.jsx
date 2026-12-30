import React, { Suspense } from 'react'
import { Computer } from '../TechLogos/Computer-optimized'
import { OrbitControls } from '@react-three/drei'
import SceneCanvas from '../../SceneCanvas'

const ContactExperience = () => {
  return (
    <SceneCanvas camera={{position:[0,3,7], fov:45}} shadows>
        <ambientLight intensity={0.5} color="#fff4e6"/>
        <directionalLight position={[5,5,3]} intensity={2.5} color="#ffd9b3"/>
        <directionalLight position={[5,9,1] } castShadow shadow-bias={-0.002} shadow-normalBias={0.02} intensity={2.5} color="#ffd9b3"/>

        <OrbitControls
            enableZoom={false}
            minPolarAngle={Math.PI/5}
            maxPolarAngle={Math.PI/2}
        />

        <group scale={0.03} position={[0,-1.5,-2]} castShadow>
            <Suspense fallback={null}>
                <Computer/>
            </Suspense>
        </group>
        <group scale={[1,1,1]}>
            <mesh  receiveShadow position={[0,-1.5,0]} rotation={[-Math.PI/2, 0,0]}>
                <planeGeometry args={[30,30]}/>
                <meshStandardMaterial color="#a46b2d"/>
            </mesh>
        </group>
    </SceneCanvas>
  )
}

export default ContactExperience
