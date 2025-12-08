import * as Tone from "tone.js";

const osc = new Tone.Oscillator().toDestination();

console.log(osc);
// start at "C4"
osc.frequency.value = "C4";


const toneSweep = (toFreq) => {
	osc.frequency.rampTo(toFreq, 0.5);
	// start the oscillator for 2 seconds
	osc.start().stop("+1");
};

export { toneSweep };