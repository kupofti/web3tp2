import * as Tone from "tone.js";

let freq = "C4";

const toneSweep = async (toFreq) => {
	await Tone.start();
	
	console.log(`${freq} --> ${toFreq}`)

	const osc = new Tone.Oscillator(freq, "sine").toDestination();
	osc.frequency.rampTo(toFreq, 0.5);
	// start the oscillator for 2 seconds
	osc.start().stop("+1");

	freq = toFreq;
};

export { toneSweep };