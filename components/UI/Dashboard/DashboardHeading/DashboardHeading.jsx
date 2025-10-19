'use client'
import React, { useState } from 'react'
import styles from './DashboardHeading.module.css'
import MobileDashLinks from '../MobileDashLinks/MobileDashLinks'

const DashboardHeading = ({ h_text1, h_text2, p_text }) => {
	const [showMobDashNav, setShowMobDashNav] = useState(false)

	return (
		<div className={styles.heading_wrapper}>
			<div className={styles.heading_content}>
				<h3>
					{h_text1} {h_text2}
				</h3>
				<p className='gray-color'>{p_text}</p>
			</div>

			{/* dashboard mobile btn */}
			<div className={styles.btns_wrapper}>
				{/* <div className={styles.profile_btn}>
					<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='currentColor'>
						<path strokeLinecap='round' strokeLinejoin='round' d='M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z' />
					</svg>
					<div>Edit Profile</div>
				</div> */}
				<div className={styles.mobile_nav} onClick={() => setShowMobDashNav(true)}>
					<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--blue-color)'>
						<path strokeLinecap='round' strokeLinejoin='round' d='M3.75 9h16.5m-16.5 6.75h16.5' />
					</svg>
					<div>Dashboard Menu</div>
				</div>
			</div>

			<MobileDashLinks setShowMobDashNav={setShowMobDashNav} showMobDashNav={showMobDashNav} />
		</div>
	)
}

export default DashboardHeading
