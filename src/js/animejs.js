import { animate } from "animejs";

const animateProperty = (target, property, toValue, options = {}) => {
	return animate(target, {
		[property]: toValue,
		duration: options.duration || 800,
		easing: options.easing || 'easeOutQuad',
		onComplete: options.onComplete
	});
};

export { animateProperty };