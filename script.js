// Three.js 3D Background Setup
const canvas = document.querySelector('#bg-canvas');

// Scene, Camera, Renderer
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x0d0d0d, 0.002); // matches dark body background

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

// 3D Objects Array
const shapes = [];

// Geometries to mimic elegant shapes
const geometry1 = new THREE.TorusGeometry(10, 2, 16, 100);
const geometry2 = new THREE.IcosahedronGeometry(8, 0);
const geometry3 = new THREE.OctahedronGeometry(6, 0);
const geometry4 = new THREE.SphereGeometry(4, 32, 16);

// Materials inspired by the orange bag color (#ff8c42 theme)
const materialWireframe = new THREE.MeshStandardMaterial({ color: 0xff8c42, wireframe: true, transparent: true, opacity: 0.3 });
const materialSolid = new THREE.MeshStandardMaterial({ color: 0xe05618, flatShading: true, transparent: true, opacity: 0.8 });
const materialGlow = new THREE.MeshStandardMaterial({ color: 0xffa057, wireframe: true, transparent: true, opacity: 0.2 });

const geometries = [geometry1, geometry2, geometry3, geometry4];
const materials = [materialWireframe, materialSolid, materialGlow];

// Add multiple floating objects
for (let i = 0; i < 40; i++) {
    const geo = geometries[Math.floor(Math.random() * geometries.length)];
    const mat = materials[Math.floor(Math.random() * materials.length)];
    
    const mesh = new THREE.Mesh(geo, mat);

    // Random positions spread across a wide 3D space
    mesh.position.x = (Math.random() - 0.5) * 150;
    mesh.position.y = (Math.random() - 0.5) * 150;
    mesh.position.z = (Math.random() - 0.5) * 100 - 30; // Push them slightly back

    // Random initial rotations
    mesh.rotation.x = Math.random() * Math.PI;
    mesh.rotation.y = Math.random() * Math.PI;

    scene.add(mesh);

    // Save shape details for animation
    shapes.push({
        mesh: mesh,
        rx: (Math.random() - 0.5) * 0.01,
        ry: (Math.random() - 0.5) * 0.01,
        vy: (Math.random() - 0.5) * 0.1
    });
}

// Lighting for 3D depth
const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambientLight);

const pointLight1 = new THREE.PointLight(0xff8c42, 1.5, 200);
pointLight1.position.set(50, 50, 50);
scene.add(pointLight1);

const pointLight2 = new THREE.PointLight(0xff5500, 1, 200);
pointLight2.position.set(-50, -50, 20);
scene.add(pointLight2);

// Position camera
camera.position.z = 40;

// Mouse Interaction variables
let mouseX = 0;
let mouseY = 0;

const windowHalfX = window.innerWidth / 2;
const windowHalfY = window.innerHeight / 2;

document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX - windowHalfX);
    mouseY = (e.clientY - windowHalfY);
});

// Scroll Interaction variables
let scrollY = 0;
window.addEventListener('scroll', () => {
    scrollY = window.scrollY;
});


// Animation Loop
function animate() {
    requestAnimationFrame(animate);

    // Parallax effect on Camera based on mouse movement
    camera.position.x += (mouseX * 0.03 - camera.position.x) * 0.05;
    camera.position.y += (-mouseY * 0.03 - camera.position.y) * 0.05;
    
    // Parallax effect on Camera based on scroll
    camera.position.y += (-scrollY * 0.05) * 0.1;

    camera.lookAt(scene.position);

    // Rotate and move shapes continuously
    shapes.forEach(shape => {
        shape.mesh.rotation.x += shape.rx;
        shape.mesh.rotation.y += shape.ry;
        shape.mesh.position.y += shape.vy;

        // Loop items if they drift too high or low
        if (shape.mesh.position.y > 80) shape.mesh.position.y = -80;
        if (shape.mesh.position.y < -80) shape.mesh.position.y = 80;
    });

    renderer.render(scene, camera);
}

// Start animation
animate();

// Handle Window Resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// VanillaTilt automatically parses standard HTML tags containing 'data-tilt'
// The settings are customized using data attributes right in index.html!
