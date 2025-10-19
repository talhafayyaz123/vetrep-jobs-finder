'use client'
import React, { useState } from 'react'
import styles from './SvgImages.module.css'
import Image from 'next/image'
const SvgImages = ({ logo, name, ind, bUrl, width, height, children }) => {
	const [isError, setisError] = useState(false)

	return <div key={ind}>{!isError && logo ? <Image src={`${bUrl}/${logo}`} alt={name} width={width} height={height} onError={() => setisError(true)} /> : children}</div>
}

export default SvgImages
