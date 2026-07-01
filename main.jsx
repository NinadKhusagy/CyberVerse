import React from 'react';
import ReactDOM from 'react-dom/client';
import {Canvas} from '@react-three/fiber';
import {OrbitControls} from '@react-three/drei';
import './index.css';
function App(){return <Canvas camera={{position:[0,3,6]}}>
<ambientLight intensity={1}/>
<directionalLight position={[5,5,5]}/>
<mesh rotation={[-Math.PI/2,0,0]}><planeGeometry args={[50,50]}/><meshStandardMaterial color="#222"/></mesh>
<mesh position={[0,0.5,0]}><boxGeometry/><meshStandardMaterial color="cyan"/></mesh>
<OrbitControls/></Canvas>}
ReactDOM.createRoot(document.getElementById('root')).render(<App/>)
