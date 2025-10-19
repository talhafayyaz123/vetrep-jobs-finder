// scroll to an element
const scrollToData = (g, ref, offset = 0, duration) => {
	// g.to(window, { duration: duration ? duration : 0.6, scrollTo: { y: ref, offsetY: offset, ease: 'expo.out' } })
	// Get the element's top position relative to the viewport and add offset
	const targetPosition = ref.getBoundingClientRect().top + window.scrollY - offset

	// Smooth scroll to the target position
	window.scrollTo({
		top: targetPosition,
		behavior: 'smooth'
	})
}

export default scrollToData
