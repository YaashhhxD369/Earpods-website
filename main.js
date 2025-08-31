// Import the necessary modules from the Three.js library
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// --- 1. SCENE SETUP ---
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xcccccc); // Light gray background

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
document.body.appendChild(renderer.domElement);

// --- 2. LIGHTING ---
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(5, 5, 5).normalize();
scene.add(directionalLight);

// --- 3. MODEL LOADING ---
const loader = new GLTFLoader();

// The name must match your file exactly
const modelName = 'Untitled.glb';

loader.load(
    modelName,
    function (gltf) {
        scene.add(gltf.scene);
        console.log("Model loaded successfully!");
    },
    undefined,
    function (error) {
        console.error('An error occurred loading the model.', error);
    }
);

// --- 4. CONTROLS ---
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;

// --- 5. ANIMATION LOOP ---
// The animation loop continuously updates the scene and controls
function animate() {
    requestAnimationFrame(animate); // This tells the browser to run this function again
    controls.update(); // This is the key line for interactivity
    renderer.render(scene, camera);
}
animate(); // Start the animation loop

// --- 6. RESIZING ---
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});