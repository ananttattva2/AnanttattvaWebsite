import React, {useEffect, useRef} from 'react';
import * as THREE from 'three';

export default function ClientPartnershipScene() {
  const host = useRef(null);
  useEffect(() => {
    const element = host.current;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({alpha: true, antialias: true, powerPreference: 'low-power'}); }
    catch { element.classList.add('cp-scene-fallback'); return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
    renderer.setClearColor(0xffffff, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    renderer.domElement.setAttribute('aria-hidden', 'true');
    element.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, .1, 30);
    camera.position.set(0, .6, 7.3); camera.lookAt(0, 0, 0);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x788c62, 3));
    const key = new THREE.DirectionalLight(0xfff7df, 5); key.position.set(-3, 5, 4); scene.add(key);
    const rim = new THREE.DirectionalLight(0xd0f5df, 4); rim.position.set(4, 2, -2); scene.add(rim);
    const sculpture = new THREE.Group(); scene.add(sculpture);
    const ringMaterials = ['#174e38', '#8cba62', '#e5d9b5'].map(color => new THREE.MeshStandardMaterial({color, metalness: .4, roughness: .24}));
    const rings = ringMaterials.map((material, index) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.13, .115, 20, 120), material);
      ring.rotation.set(.4 + index * .9, index * 1.05, index * .35);
      sculpture.add(ring); return ring;
    });
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(.7, 4), new THREE.MeshPhysicalMaterial({color: '#d9edbd', metalness: .05, roughness: .16, clearcoat: 1, transparent: true, opacity: .7}));
    sculpture.add(core);
    const stemMaterial = new THREE.MeshStandardMaterial({color: '#3b703b', roughness: .4});
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(.025,.04,.7,16), stemMaterial);
    stem.position.y = .05; sculpture.add(stem);
    const leafShape = new THREE.Shape();
    leafShape.moveTo(0, 0); leafShape.bezierCurveTo(-.5, .13, -.45, .65, 0, .86); leafShape.bezierCurveTo(.42, .52, .38, .16, 0, 0);
    const leafGeometry = new THREE.ExtrudeGeometry(leafShape, {depth:.035,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:3,steps:1});
    [-1,1].forEach((side,index) => {
      const leaf = new THREE.Mesh(leafGeometry, new THREE.MeshStandardMaterial({color:index?'#639f3c':'#2c713c',roughness:.32,metalness:.1,side:THREE.DoubleSide}));
      leaf.position.set(0,.14,.2); leaf.rotation.set(-.12,side*.4,side*-.65); leaf.scale.setScalar(.62); sculpture.add(leaf);
    });
    const platform = new THREE.Mesh(new THREE.CylinderGeometry(1.38,1.45,.16,80), new THREE.MeshStandardMaterial({color:'#e8e9da',metalness:.15,roughness:.35}));
    platform.position.y=-1.62;scene.add(platform);
    const platformTrim = new THREE.Mesh(new THREE.TorusGeometry(1.42,.018,10,100),ringMaterials[2]);
    platformTrim.rotation.x=Math.PI/2;platformTrim.position.y=-1.66;scene.add(platformTrim);
    const satellites = new THREE.Group(); scene.add(satellites);
    for(let i=0;i<12;i++) {
      const a=i*Math.PI/6;
      const node=new THREE.Mesh(new THREE.SphereGeometry(i%3===0?.065:.035,16,12),ringMaterials[i%3]);
      node.position.set(Math.cos(a)*1.75,Math.sin(a)*1.5,Math.sin(a*2)*.4);satellites.add(node);
    }
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    let reduced=motion.matches, frame, visible=false, pageVisible=!document.hidden, last=0, elapsed=0;
    const pointer=new THREE.Vector2(), easedPointer=new THREE.Vector2();
    const resize=()=>{const {width,height}=element.getBoundingClientRect();renderer.setSize(width,height);camera.aspect=width/Math.max(height,1);camera.updateProjectionMatrix();};
    const observer=new ResizeObserver(resize);observer.observe(element);resize();
    const intersection=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;});intersection.observe(element);
    const move=event=>{const rect=element.getBoundingClientRect();pointer.set((event.clientX-rect.left)/rect.width-.5,(event.clientY-rect.top)/rect.height-.5);};
    const leave=()=>pointer.set(0,0);
    const change=()=>{reduced=motion.matches;};
    const visibility=()=>{pageVisible=!document.hidden;};
    element.addEventListener('pointermove',move);element.addEventListener('pointerleave',leave);motion.addEventListener('change',change);document.addEventListener('visibilitychange',visibility);
    const draw=time=>{
      frame=requestAnimationFrame(draw);const delta=Math.min((time-last)/1000||0,.05);last=time;
      if(!visible||!pageVisible)return;
      if(!reduced){
        elapsed+=delta;easedPointer.lerp(pointer,1-Math.exp(-4*delta));
        sculpture.rotation.y=elapsed*.12+easedPointer.x*.45;
        sculpture.rotation.x=easedPointer.y*.2;
        sculpture.position.y=Math.sin(elapsed*.8)*.055;
        rings.forEach((ring,index)=>{ring.rotation.z+=delta*(index%2?-.07:.06);});
        satellites.rotation.z=elapsed*.035;
      }
      renderer.render(scene,camera);
    };frame=requestAnimationFrame(draw);
    return()=>{cancelAnimationFrame(frame);observer.disconnect();intersection.disconnect();element.removeEventListener('pointermove',move);element.removeEventListener('pointerleave',leave);motion.removeEventListener('change',change);document.removeEventListener('visibilitychange',visibility);const materials=new Set();scene.traverse(object=>{object.geometry?.dispose();if(object.material)materials.add(object.material);});materials.forEach(material=>material.dispose());renderer.dispose();renderer.domElement.remove();};
  },[]);
  return <div className="cp-partnership-scene" ref={host} aria-hidden="true"><div className="cp-sculpture-shadow"/></div>;
}
