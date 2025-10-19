'use client'
import React, { useState } from 'react'
import noImg from '@/public/no-img-sml.jpg'
import Image from 'next/image'
import styles from './NewsImg.module.css'

const NewsImg = ({ name, ind, imgSrc, setimgSrc, imgthumb }) => {
	// console.log('news img ind', imgSrc)
	// console.log('imgthumb', imgthumb)
	const [imgError, setimgError] = useState(false)
	return (
		<div className={`${styles.img_wrapper} ${imgthumb === null ? styles.no_img : undefined}  ${imgError ? styles.no_img : undefined}`}>
			<Image
				priority={ind === 0}
				className='transition'
				src={imgthumb !== null ? imgSrc : noImg}
				alt={name}
				fill
				sizes='(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 33vw'
				onError={() => {
					setimgSrc(noImg), setimgError(true)
				}}
			/>
		</div>
	)
}

export default NewsImg
