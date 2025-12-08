import { animateProperty } from "./animejs.js";
import { queueMetrics } from "./chartjs.js";
import "./vfx.js";
import { cube } from "./zdog.js";
import "./maplibre.js"
import { toneSweep } from "./tonejs.js";

const $ = document.querySelector.bind(document);

// metrics update from cube 
const cubeMetric = () => queueMetrics(
	Math.abs(cube.rotate.x + cube.rotate.z * 2 * (cube.rotate.y / Zdog.TAU)),
	Math.abs(cube.rotate.x * cube.rotate.z + cube.rotate.y / Zdog.TAU)
);

// cube flipping
let flipLock = false;
const cubeFlip = (axis, qturns) => {
	if (flipLock) return;
	flipLock = true;

	const newr = cube.rotate[axis] + Zdog.TAU / 4 * qturns

	toneSweep(65.41 + (130.81  - 65.41) * ((newr % Zdog.TAU) / Zdog.TAU))

	animateProperty(cube.rotate, axis, newr, {
		onComplete: () => {
			flipLock = false;

			// rectify rotation
			cube.rotate[axis] %= Zdog.TAU;
		}
	});
};

!function updateMetrics() {
	cubeMetric();

	cube.rotate.y %= Zdog.TAU;

	requestAnimationFrame(updateMetrics);
}();

console.log(Object.keys(cube))

$("#xFlipMinus").addEventListener("click", () => cubeFlip("x", -1));
$("#xFlipPlus").addEventListener("click", () => cubeFlip("x", 1));
$("#zFlipMinus").addEventListener("click", () => cubeFlip("z", -1));
$("#zFlipPlus").addEventListener("click", () => cubeFlip("z", 1));