import * as react from "react";
import * as three from "three";
const geometry = new three.BoxGeometry(1, 1, 1);
const material = new three.MeshBasicMaterial({ color: 0xb5ffff });
const mesh = new three.Mesh(geometry, material);
const scene = new three.Scene();
scene.add(mesh);
