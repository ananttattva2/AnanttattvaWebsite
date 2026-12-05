import React, {useEffect, useRef, useState} from 'react';
import * as THREE from 'three';
import {feature, mesh} from 'topojson-client';
import landAtlas from 'world-atlas/land-110m.json';
import countryAtlas from 'world-atlas/countries-110m.json';
import {Pause, Play, RotateCcw} from 'lucide-react';
import './office-globe.css';

const locations = [{city: 'Mumbai', lat: 19.1172, lon: 72.8677}, {city: 'Ahmedabad', lat: 23.012, lon: 72.51}];
const landData = feature(landAtlas, landAtlas.objects.land);
const land = landData.type === 'FeatureCollection' ? landData.features[0] : landData;
const polygons = land.geometry.type === 'MultiPolygon' ? land.geometry.coordinates : [land.geometry.coordinates];
const landRegions = polygons.map(polygon => ({polygon, bounds: polygon[0].reduce((bounds, [x,y]) => [Math.min(bounds[0],x), Math.min(bounds[1],y), Math.max(bounds[2],x), Math.max(bounds[3],y)], [180,90,-180,-90])}));
function insideRing(lon, lat, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [x, y] = ring[i], [prevX, prevY] = ring[j];
    if ((y > lat) !== (prevY > lat) && lon < (prevX - x) * (lat - y) / (prevY - y) + x) inside = !inside;
  }
  return inside;
}
function onLand(lon, lat) {
  return landRegions.some(({polygon,bounds}) => lon >= bounds[0] && lon <= bounds[2] && lat >= bounds[1] && lat <= bounds[3] && insideRing(lon, lat, polygon[0]) && !polygon.slice(1).some(ring => insideRing(lon, lat, ring)));
}
function position(lat, lon, radius = 1) {
  const a = THREE.MathUtils.degToRad(lat), b = THREE.MathUtils.degToRad(lon);
  return new THREE.Vector3(radius * Math.cos(a) * Math.sin(b), radius * Math.sin(a), radius * Math.cos(a) * Math.cos(b));
}

export default function OfficeGlobe({office, onSelect, assemblyAtDock = null, travelProgress, showOffices = true}) {
  const host = useRef(null), labels = useRef([]), controls = useRef({office, paused: false, reset: 0, assemblyAtDock});
  const [paused, setPaused] = useState(false), [unavailable, setUnavailable] = useState(false);
  useEffect(() => { controls.current.office = office; }, [office]);
  useEffect(() => { controls.current.paused = paused; }, [paused]);
  useEffect(() => { controls.current.assemblyAtDock = assemblyAtDock; }, [assemblyAtDock]);
  useEffect(() => {
    const element = host.current;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({alpha: true, antialias: true, powerPreference: 'low-power'}); }
    catch { setUnavailable(true); return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    renderer.setClearColor(0xffffff, 0);
    renderer.domElement.tabIndex = 0;
    renderer.domElement.setAttribute('role', 'img');
    renderer.domElement.setAttribute('aria-label', 'Interactive Earth. Drag in any direction to rotate, or use the arrow keys.');
    element.prepend(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, .1, 30);
    camera.position.set(0, .05, 3.95);
    const globe = new THREE.Group();
    scene.add(globe);
    globe.rotation.set(.34, -1.27, -.08);
    const oceanMaterial = new THREE.MeshBasicMaterial({color: '#f6fafb', transparent: true, opacity: 0, depthWrite: false});
    globe.add(new THREE.Mesh(new THREE.SphereGeometry(.987, 64, 48), oceanMaterial));
    const dots = [];
    let sample = 0;
    const jitter = () => { const value = Math.sin(++sample * 127.1) * 43758.5453; return value - Math.floor(value) - .5; };
    for (let lat = -88; lat < 89; lat += .55) {
      const step = .55 / Math.cos(THREE.MathUtils.degToRad(lat));
      for (let lon = -180; lon < 180; lon += step) {
        const dotLat = lat + jitter() * .45, dotLon = lon + jitter() * step * .8;
        if (onLand(dotLon, dotLat)) dots.push(...position(dotLat, dotLon, 1.002).toArray());
      }
    }
    const dotsGeometry = new THREE.BufferGeometry();
    dotsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(dots, 3));
    const scattered = [], delays = [];
    for (let i = 0; i < dots.length; i += 3) {
      scattered.push(jitter() * 3.8, jitter() * 3.1, jitter() * 2.8);
      delays.push((jitter() + .5) * .28);
    }
    dotsGeometry.setAttribute('scatterPosition', new THREE.Float32BufferAttribute(scattered, 3));
    dotsGeometry.setAttribute('assembleDelay', new THREE.Float32BufferAttribute(delays, 1));
    const dotCanvas = document.createElement('canvas');
    dotCanvas.width = dotCanvas.height = 32;
    const context = dotCanvas.getContext('2d');
    context.fillStyle = '#fff'; context.beginPath(); context.arc(16, 16, 14, 0, Math.PI * 2); context.fill();
    const dotTexture = new THREE.CanvasTexture(dotCanvas);
    const assembleUniform = {value: 0};
    const dotsMaterial = new THREE.PointsMaterial({color: '#4b9fce', size: .0105, map: dotTexture, alphaTest: .3, sizeAttenuation: true});
    dotsMaterial.onBeforeCompile = shader => {
      shader.uniforms.uAssemble = assembleUniform;
      shader.vertexShader = 'uniform float uAssemble; attribute vec3 scatterPosition; attribute float assembleDelay;\n' + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', `
        float phase = clamp((uAssemble - assembleDelay) / (1.0 - assembleDelay), 0.0, 1.0);
        float eased = phase * phase * (3.0 - 2.0 * phase);
        float angle = (1.0 - eased) * 1.6;
        vec3 loose = scatterPosition;
        loose.xz = mat2(cos(angle), -sin(angle), sin(angle), cos(angle)) * loose.xz;
        vec3 transformed = mix(loose, position, eased);
      `);
    };
    dotsMaterial.customProgramCacheKey = () => 'office-earth-assemble-v1';
    const earthDots = new THREE.Points(dotsGeometry, dotsMaterial);
    earthDots.frustumCulled = false;
    globe.add(earthDots);
    // Draw actual coastlines and national borders, rather than only a land mask.
    const boundaryCoordinates = mesh(countryAtlas, countryAtlas.objects.countries).coordinates;
    const boundaryVertices = [];
    boundaryCoordinates.forEach(line => {
      for (let i = 1; i < line.length; i++) {
        boundaryVertices.push(...position(line[i - 1][1], line[i - 1][0], 1.006).toArray(), ...position(line[i][1], line[i][0], 1.006).toArray());
      }
    });
    const borderGeometry = new THREE.BufferGeometry();
    borderGeometry.setAttribute('position', new THREE.Float32BufferAttribute(boundaryVertices, 3));
    globe.add(new THREE.LineSegments(borderGeometry, new THREE.LineBasicMaterial({color: '#367e98', transparent: true, opacity: .65})));
    const atmosphere = new THREE.Mesh(new THREE.SphereGeometry(1.075, 64, 48), new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.BackSide,
      uniforms: {strength: {value: 0}},
      vertexShader: 'varying vec3 vNormal; varying vec3 vView; void main(){vec4 p=modelViewMatrix*vec4(position,1.);vNormal=normalize(normalMatrix*normal);vView=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',
      fragmentShader: 'uniform float strength; varying vec3 vNormal; varying vec3 vView; void main(){float rim=pow(1.-abs(dot(normalize(vNormal),normalize(vView))),2.);gl_FragColor=vec4(1.,1.,1.,rim*strength);}'
    }));
    globe.add(atmosphere);
    // Airy orbital paths echo the reference without inventing additional offices.
    const orbitSystem = new THREE.Group();
    scene.add(orbitSystem);
    const orbits = [0, 1, 2].map(index => {
      const group = new THREE.Group();
      const orbit = new THREE.EllipseCurve(0, 0, 1.12, 1.12, 0, Math.PI * 2).getPoints(150);
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(orbit), new THREE.LineBasicMaterial({color: '#a8c6d4', transparent: true, opacity: .5}));
      group.rotation.set(.65 + index * .7, index * .8, .35);
      const bead = new THREE.Mesh(new THREE.SphereGeometry(.012, 12, 8), new THREE.MeshBasicMaterial({color: '#71acd1'}));
      group.add(line, bead); orbitSystem.add(group);
      return {group, bead, phase: index * Math.PI * 2 / 3};
    });
    // Subtle latitude and longitude lines sit beneath the land points.
    const gridMaterial = new THREE.LineBasicMaterial({color: '#9fcbd0', transparent: true, opacity: .19});
    for (let lat = -60; lat <= 60; lat += 30) {
      const points = Array.from({length: 121}, (_, i) => position(lat, i * 3 - 180, .994));
      globe.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), gridMaterial));
    }
    for (let lon = 0; lon < 180; lon += 30) {
      const points = Array.from({length: 121}, (_, i) => position(i * 3 - 180, lon, .994));
      globe.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), gridMaterial));
    }
    const pins = (showOffices ? locations : []).map(location => {
      const pin = new THREE.Mesh(new THREE.SphereGeometry(.019, 16, 12), new THREE.MeshBasicMaterial({color: '#123f31'}));
      pin.position.copy(position(location.lat, location.lon, 1.022));
      globe.add(pin);
      return pin;
    });
    if (showOffices) {
      const start = position(locations[0].lat, locations[0].lon, 1.02);
      const end = position(locations[1].lat, locations[1].lon, 1.02);
      const middle = start.clone().add(end).normalize().multiplyScalar(1.16);
      const connection = new THREE.QuadraticBezierCurve3(start, middle, end);
      globe.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(connection.getPoints(50)), new THREE.LineBasicMaterial({color: '#8cb952'})));
    }
    const revealMaterials = new Map();
    [globe, orbitSystem].forEach(group => group.traverse(object => {
      if (!object.material || object.material === dotsMaterial || object === atmosphere || revealMaterials.has(object.material)) return;
      revealMaterials.set(object.material, object.material === oceanMaterial ? 1 : object.material.opacity);
      object.material.transparent = true;
      object.material.opacity = 0;
    }));
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let reduced = motion.matches, visible = false, pageVisible = !document.hidden;
    let assemblyStarted = false, assemblyElapsed = 0;
    let previousDock = false;
    let frame, lastTime = 0, lastOffice = office, reset = 0, holdUntil = 0;
    let focusRotation = null, dragging = false, previousX = 0, previousY = 0, hovering = false;
    const velocity = new THREE.Vector2();
    const rotationAxis = new THREE.Vector3(), rotationDelta = new THREE.Quaternion();
    const rotate = (x, y) => {
      const distance = Math.hypot(x, y);
      if (!distance) return;
      rotationAxis.set(y, x, 0).normalize();
      rotationDelta.setFromAxisAngle(rotationAxis, distance);
      globe.quaternion.premultiply(rotationDelta).normalize();
    };
    const size = () => {
      // Use layout size so the travelling parent's scale is applied only once.
      const width = element.clientWidth, height = element.clientHeight;
      renderer.setSize(width, height);
      camera.aspect = width / Math.max(height, 1);
      camera.position.z = width < 420 ? 4.6 : 3.95;
      camera.updateProjectionMatrix();
    };
    const resize = new ResizeObserver(size); resize.observe(element); size();
    const project = new THREE.Vector3();
    const draw = time => {
      frame = requestAnimationFrame(draw);
      const delta = Math.min((time - lastTime) / 1000 || 0, .05); lastTime = time;
      if (!visible || !pageVisible) return;
      const atDock = controls.current.assemblyAtDock;
      if(atDock === false){assemblyElapsed=(travelProgress?.current ?? 1)*2.6;assemblyStarted=false;}
      else if(atDock === true && !previousDock){assemblyElapsed=0;assemblyStarted=true;}
      previousDock=atDock;
      if (assemblyStarted) assemblyElapsed = Math.min(2.6, assemblyElapsed + delta);
      const assembled = reduced ? 1 : assemblyElapsed / 2.6;
      assembleUniform.value = assembled;
      const surfaceReveal = THREE.MathUtils.smoothstep(assembled, .58, 1);
      revealMaterials.forEach((opacity, material) => { material.opacity = opacity * surfaceReveal; });
      oceanMaterial.depthWrite = assembled > .85;
      orbits.forEach((orbit, index) => {
        if (!reduced && !controls.current.paused) {
          orbit.phase = (orbit.phase + delta * (.32 + index * .07)) % (Math.PI * 2);
          orbit.group.rotation.y += delta * (.045 + index * .018);
          orbit.group.rotation.x += delta * .025;
        }
        orbit.bead.position.set(Math.cos(orbit.phase) * 1.12, Math.sin(orbit.phase) * 1.12, 0);
      });
      if (controls.current.office !== lastOffice || controls.current.reset !== reset) {
        lastOffice = controls.current.office; reset = controls.current.reset;
        focusRotation = new THREE.Quaternion().setFromEuler(new THREE.Euler(.34, -THREE.MathUtils.degToRad(locations[lastOffice].lon), -.08));
        velocity.set(0, 0);
        holdUntil = time + 3500;
      }
      if (focusRotation !== null && !dragging) {
        globe.quaternion.slerp(focusRotation, reduced ? 1 : 1 - Math.exp(-5 * delta));
        if (globe.quaternion.angleTo(focusRotation) < .002) focusRotation = null;
      } else if (!dragging) {
        if (!reduced && velocity.lengthSq() > .000001) {
          rotate(velocity.x * delta, velocity.y * delta);
          velocity.multiplyScalar(Math.exp(-5 * delta));
        } else if (assembled === 1 && !reduced && !controls.current.paused && !hovering && time > holdUntil) rotate(delta * .12, 0);
      }
      atmosphere.material.uniforms.strength.value = THREE.MathUtils.damp(atmosphere.material.uniforms.strength.value, hovering ? .85 : .08, reduced ? 100 : 6, delta);
      globe.updateMatrixWorld(true);
      pins.forEach((pin, index) => {
        pin.scale.setScalar(index === controls.current.office ? 1.4 : 1);
        const label = labels.current[index];
        if (!label) return;
        pin.getWorldPosition(project);
        const facing = project.dot(camera.position.clone().sub(project)) > 0;
        project.project(camera);
        const width = element.clientWidth, height = element.clientHeight;
        // Offset the nearby Indian offices in opposite directions for readable labels.
        const anchorX = (project.x * .5 + .5) * width;
        const labelX = anchorX + (index === 0 ? 15 : -label.offsetWidth - 15);
        label.style.left = `${Math.max(12, Math.min(width - label.offsetWidth - 12, labelX))}px`;
        const labelY = (-project.y * .5 + .5) * height + (index === 0 ? 8 : -label.offsetHeight);
        label.style.top = `${Math.max(45, Math.min(height - label.offsetHeight - 12, labelY))}px`;
        label.style.transform = 'none';
        const showLabel = facing && assembled > .9;
        label.style.opacity = showLabel ? '1' : '0';
        label.style.pointerEvents = showLabel ? 'auto' : 'none';
        label.style.visibility = showLabel ? 'visible' : 'hidden';
      });
      renderer.render(scene, camera);
    };
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!entry.isIntersecting && controls.current.assemblyAtDock !== false) {
        // Re-arm only after a full exit, so small scrolls at the edge do not restart it.
        assemblyStarted = false;
        assemblyElapsed = 0;
        assembleUniform.value = reduced ? 1 : 0;
        velocity.set(0, 0);
        labels.current.forEach(label => {
          if (!label) return;
          label.style.opacity = '0';
          label.style.visibility = 'hidden';
          label.style.pointerEvents = 'none';
        });
      } else if (entry.intersectionRatio >= .18 && controls.current.assemblyAtDock !== false) assemblyStarted = true;
    }, {threshold: [0, .18]});
    intersection.observe(element);
    const changeMotion = () => { reduced = motion.matches; };
    const visibility = () => { pageVisible = !document.hidden; };
    const pointerDown = event => { if (event.button !== 0) return; dragging = true; previousX = event.clientX; previousY = event.clientY; velocity.set(0, 0); focusRotation = null; renderer.domElement.setPointerCapture(event.pointerId); };
    const pointerMove = event => {
      const rect = element.getBoundingClientRect();
      element.style.setProperty('--glow-x', `${event.clientX - rect.left}px`);
      element.style.setProperty('--glow-y', `${event.clientY - rect.top}px`);
      if (dragging) {
        const dx = (event.clientX - previousX) * .006, dy = (event.clientY - previousY) * .006;
        rotate(dx, dy); velocity.set(dx * 25, dy * 25).clampLength(0, 2);
        previousX = event.clientX; previousY = event.clientY;
      }
    };
    const pointerUp = event => { dragging = false; holdUntil = performance.now() + 2500; if (reduced) velocity.set(0, 0); if (renderer.domElement.hasPointerCapture(event.pointerId)) renderer.domElement.releasePointerCapture(event.pointerId); };
    const pointerEnter = () => { hovering = true; };
    const pointerLeave = () => { hovering = false; };
    const keyDown = event => {
      const movements = {ArrowLeft: [-.16, 0], ArrowRight: [.16, 0], ArrowUp: [0, -.16], ArrowDown: [0, .16]};
      if (!movements[event.key]) return;
      event.preventDefault(); focusRotation = null; velocity.set(0, 0); rotate(...movements[event.key]); holdUntil = performance.now() + 3500;
    };
    renderer.domElement.addEventListener('pointerdown', pointerDown);
    renderer.domElement.addEventListener('pointermove', pointerMove);
    renderer.domElement.addEventListener('pointerup', pointerUp);
    renderer.domElement.addEventListener('pointercancel', pointerUp);
    renderer.domElement.addEventListener('pointerenter', pointerEnter);
    renderer.domElement.addEventListener('pointerleave', pointerLeave);
    renderer.domElement.addEventListener('keydown', keyDown);
    motion.addEventListener('change', changeMotion); document.addEventListener('visibilitychange', visibility);
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame); resize.disconnect(); intersection.disconnect();
      motion.removeEventListener('change', changeMotion); document.removeEventListener('visibilitychange', visibility);
      renderer.domElement.removeEventListener('pointerdown', pointerDown); renderer.domElement.removeEventListener('pointermove', pointerMove);
      renderer.domElement.removeEventListener('pointerup', pointerUp); renderer.domElement.removeEventListener('pointercancel', pointerUp);
      renderer.domElement.removeEventListener('pointerenter', pointerEnter); renderer.domElement.removeEventListener('pointerleave', pointerLeave); renderer.domElement.removeEventListener('keydown', keyDown);
      const materials = new Set();
      scene.traverse(object => { object.geometry?.dispose(); if (object.material) materials.add(object.material); });
      materials.forEach(material => material.dispose()); dotTexture.dispose(); renderer.dispose(); renderer.domElement.remove();
    };
  }, [showOffices]);
  return <div className="ct-globe-stage">
    {showOffices && <div className="ct-globe-topline"><span><i/> OUR OFFICES</span><span>19° N · 72° E</span></div>}
    <div className="ct-globe-canvas" ref={host}>
      {unavailable && (showOffices
        ? <div className="ct-globe-fallback"><span>◎</span><p>Connected by purpose.</p><small>Explore our two offices below.</small></div>
        : <img className="cr-globe-static" src="/assets/home-hero/earthrise.png" alt="Earth above a green landscape" />)}
      {!unavailable && showOffices && locations.map((location, index) => <button key={location.city} ref={element => { labels.current[index] = element; }} className={'ct-globe-marker ct-globe-marker-'+index+(office === index ? ' is-selected' : '')} onClick={() => onSelect(index)} aria-pressed={office === index}><span/>{location.city}</button>)}
    </div>
    {(showOffices || !unavailable) && <div className="ct-globe-tools"><span>Drag in any direction · Explore the Earth</span><div><button onClick={() => setPaused(value => !value)} aria-label={paused ? 'Resume globe rotation' : 'Pause globe rotation'}>{paused ? <Play size={15}/> : <Pause size={15}/>}</button>{showOffices && <button onClick={() => { controls.current.reset++; }} aria-label="Focus selected office"><RotateCcw size={15}/></button>}</div></div>}
  </div>;
}
