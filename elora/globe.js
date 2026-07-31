import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js";

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    45,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.z = 3;

const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
});

renderer.setSize(window.innerWidth, window.innerHeight);

renderer.setPixelRatio(window.devicePixelRatio);

document.getElementById("globe").appendChild(renderer.domElement);

// Earth

const geometry = new THREE.SphereGeometry(1, 128, 128);

const texture = new THREE.TextureLoader().load(
    "https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg"
);

const material = new THREE.MeshStandardMaterial({
    map: texture,
    roughness: 0.8,
    metalness: 0.15
});

const earth = new THREE.Mesh(geometry, material);

scene.add(earth);

// Atmosphere

const atmosphere = new THREE.Mesh(

    new THREE.SphereGeometry(1.03, 128, 128),

    new THREE.MeshBasicMaterial({
        color: 0x00c6ff,
        transparent: true,
        opacity: 0.15,
        side: THREE.BackSide
    })

);

scene.add(atmosphere);

// Lights

const light = new THREE.PointLight(0xffffff, 2);

light.position.set(5,3,5);

scene.add(light);

scene.add(new THREE.AmbientLight(0xffffff,.4));

// Stars

const starGeometry = new THREE.BufferGeometry();

const starVertices = [];

for(let i=0;i<5000;i++){

    starVertices.push(
        (Math.random()-0.5)*2500,
        (Math.random()-0.5)*2500,
        (Math.random()-0.5)*2500
    );

}

starGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(starVertices,3)
);

const starMaterial = new THREE.PointsMaterial({
    color:0xffffff,
    size:.8
});

const stars = new THREE.Points(
    starGeometry,
    starMaterial
);

scene.add(stars);

// Animation

function animate(){

    requestAnimationFrame(animate);

    earth.rotation.y += .002;

    atmosphere.rotation.y += .0025;

    stars.rotation.y += .0002;

    renderer.render(scene,camera);

}

animate();

// Responsive

window.addEventListener("resize",()=>{

    camera.aspect=window.innerWidth/window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );

});