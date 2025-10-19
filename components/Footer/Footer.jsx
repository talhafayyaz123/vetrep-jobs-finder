'use client'
import React from 'react'
import styles from './Footer.module.css'
import FooterNavigation from './FooterNavigation/FooterNavigation'
import Rights from './Rights/Rights'

const Footer = () => {
	return (
		<footer className={`${styles.footer} footer`}>
			<div className='sec-container'>
				<FooterNavigation />
			</div>

			<Rights />
		</footer>
	)
}

export default Footer
