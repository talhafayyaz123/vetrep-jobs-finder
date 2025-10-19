'use client'
import React, { useState } from 'react'
import styles from './ProfileMenu.module.css'
import DashboardLinks from '../Dashboard/DashboardLinks/DashboardLinks'
import Modal from '../Modal/Modal'
import DeleteAcc from '../Dashboard/DeleteAcc/DeleteAcc'

const ProfileMenu = ({ showProfileMenu, setshowProfileMenu, className = '' }) => {
	const [modal, setmodal] = useState(false)
	return (
		<>
			<Modal modal={modal} setmodal={setmodal} className={styles.big_modal}>
				{modal && <DeleteAcc setmodal={setmodal} />}
			</Modal>
			<div className={`${styles.profile_wrapper} transition white-bg shadow ${showProfileMenu && styles.show_profile_menu} ${className}`}>
				<DashboardLinks type={'menuLinks'} setshowProfileMenu={setshowProfileMenu} setmodal={setmodal} />
			</div>
		</>
	)
}

export default ProfileMenu
