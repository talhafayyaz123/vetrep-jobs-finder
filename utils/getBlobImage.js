const getBlobImg = async (imageSrc) => {
	const base64 = await fetch(imageSrc)
	const blob = await base64.blob()
	return new Promise((resolve, reject) => {
		if (!blob) {
			reject(new Error('image is empty'))
			return
		}
		resolve(URL.createObjectURL(blob)), 'image/png'
	})
}

export default getBlobImg
