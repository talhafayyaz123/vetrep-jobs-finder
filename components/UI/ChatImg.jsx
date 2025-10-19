'use client'
import React, { useState } from 'react'
import styles from './ChatImg.module.css'
import Image from 'next/image'

const ChatImg = ({ logo, name, bUrl }) => {
	const [imgSrc, setimgSrc] = useState(false)
	return (
		<div>{logo !== null ? <Image className={`${styles.logo} full-radius gray-bg primary-border`} src={`${bUrl}/${logo}`} width={40} height={40} alt={name} onError={() => setimgSrc(true)} /> : <h4 className={`${styles.no_logo} primary-color primary-border full-radius`}>{name?.slice(0, 1)}</h4>}</div>
	)
}

export default ChatImg
