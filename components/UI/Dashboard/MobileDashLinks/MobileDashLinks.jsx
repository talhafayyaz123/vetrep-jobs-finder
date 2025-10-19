'use client'
import React, { useState } from 'react'
import DashboardLinks from '../DashboardLinks/DashboardLinks'
import styles from './MobileDashLinks.module.css'
import Modal from '../../Modal/Modal'
import DeleteAcc from '../DeleteAcc/DeleteAcc'

const MobileDashLinks = ({ showMobDashNav, setShowMobDashNav }) => {
	const [modal, setmodal] = useState(false)

	if (typeof window !== 'undefined') {
		const backdrop = document.querySelector('.page-navigation-wrapper')
		document.body.addEventListener('mousedown', (e) => {
			// e.stopPropagation()
			if (showMobDashNav === true) {
				if (!backdrop.contains(e.target)) {
					setShowMobDashNav(false)
				}
			} else return
		})
	}
	return (
		<>
			<Modal modal={modal} setmodal={setmodal} className={styles.big_modal}>
				{modal && <DeleteAcc setmodal={setmodal} />}
			</Modal>
			<div className={`${styles.page_navigation_container} page-navigation-container modal-bg transition ${showMobDashNav ? 'show-bd' : 'hide-bd'}`}>
				<div className={`${styles.page_navigation_wrapper} page-navigation-wrapper white-bg sidebar transition ${showMobDashNav && 'show-sidebar'}`}>
					<div className={styles.close_sidebar}>
						<svg onClick={() => setShowMobDashNav(false)} width={30} xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--black)' className='size-6'>
							<path strokeLinecap='round' strokeLinejoin='round' d='m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z' />
						</svg>
					</div>
					<div className={styles.mobile_sidebar}>
						<DashboardLinks setmodal={setmodal} />
					</div>
				</div>
			</div>
		</>
	)
}

export default MobileDashLinks
