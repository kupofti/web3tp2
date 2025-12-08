import { VFX } from "vfxjs";

const vfx = new VFX();

const canvas = document.querySelector("#radarChart");

vfx.add(canvas, {
	shader: "rgbShift"
});

!function animate() {
	vfx.update(canvas);

	requestAnimationFrame(animate);
}();

export { vfx };