// screw youuuu zdog why won't you esm yourself

const canvas = document.querySelector("#zdog");

const illo = new Zdog.Illustration({
	element: canvas,
	resize: true,

	rotate: {x: -60},
});

// add cube
const cube = new Zdog.Box({
	addTo: illo,

	stroke: false,

	width: 100,
	height: 100,
	depth: 100,

	color: '#C25', // default face color
	leftFace: '#EA0',
	rightFace: "#EA0",
	topFace: '#636',
	bottomFace: '#636',

	dragRotate: true,
});

// update & render
!function animate() {
	cube.rotate.y += 0.03;

	illo.updateRenderGraph();

	requestAnimationFrame(animate);
}();

illo.setMeasuredSize();

export { cube };