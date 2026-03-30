import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GUI } from 'three/addons/libs/lil-gui.module.min.js';

const renderer = new THREE.WebGLRenderer();

renderer.setPixelRatio(window.devicePixelRatio);

renderer.setSize(window.innerWidth, window.innerHeight);

document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color('black');

const geometry =  new THREE.BoxGeometry(3, 3, 3);

const material = new THREE.MeshBasicMaterial
    ({ color: 0x00ff00 });

const cube = new THREE.Mesh(geometry, material);

scene.add(cube);

const materialWireframe = new THREE.MeshBasicMaterial ({
    color: 'black',
    wireframeLinewidth: 2,
    wireframe: true

});

const cubeWireframe = new THREE.Mesh(geometry, materialWireframe);
scene.add(cubeWireframe);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;
const cameraControls = new OrbitControls(camera, renderer.domElement);

function animate(time) {
    cameraControls.update();

    renderer.render(scene, camera);

    requestAnimationFrame(animate);
}
requestAnimationFrame(animate);

const gui = new GUI();
const dataControls = {
    foreground: 0x00ff00,
    background: 0x000000
}

gui.addColor(dataControls, 'background').onChange((value) => {
    scene.background = new THREE.Color(value);
});

gui.addColor(dataControls, 'foreground').onChange((value) => {
    material.color = new THREE.Color(value);
});