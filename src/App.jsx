import React from 'react'
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';  //OrbitControls is used to wonder into the 3-D world!

import { EffectComposer, Bloom, Vignette, ToneMapping } from '@react-three/postprocessing';

import Scene from './Scene';


import './style.css'

const App = () => {
  return (
    <Canvas camera={{ fov: 55 }}>
      <OrbitControls />
      <ambientLight />
      <Scene />
      <EffectComposer>
        <Bloom
        mipmapBlur
          intensity={0.2} // The bloom intensity.
          // blurPass={undefined} // A blur pass.
          luminanceThreshold={0} // luminance threshold. Raise this value to mask out darker elements in the scene.
          luminanceSmoothing={0} // smoothness of the luminance threshold. Range is [0, 1]
          
        />
        <ToneMapping adaptive />
      </EffectComposer>

    </Canvas>
  )
}

export default App
