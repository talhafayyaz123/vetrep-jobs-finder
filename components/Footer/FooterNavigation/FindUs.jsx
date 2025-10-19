import React from 'react'
import styles from './FooterNavigation.module.css'
import Link from 'next/link'
import Image from 'next/image'
import Logo from '@/public/footer-logo.svg'

const FindUs = () => {
	return (
		<div className={`${styles.footer_find_us}  gray-color`}>
			{/* <h4>Find Us</h4> */}
			<div className={styles.logo_wrapper}>
				<Link href='/' className={styles.logo}>
					<Image priority src={Logo} alt='VET REP FINDER' width={130} height={50} />
				</Link>
			</div>

			<div className={styles.call_us}>
				<span>Call us </span>
				<br />
				<Link href='tel:+14076377978'>
					<span>+1(407)-637 7978</span>
				</Link>
			</div>

			<address>4700 Millenia Boulevard Suite 175 Orlando, FL 32839</address>

			<a href='mailto:info@vetrepfinder.com'>
				<span>info@vetrepfinder.com</span>
			</a>
		</div>
	)
}

export default FindUs
