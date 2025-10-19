'use client'
import React, { useContext, useState } from 'react'
import styles from './DeleteAcc.module.css'
import { DarkLoader } from '@/components/Loader/Loader'
import Notify from '../../Notify/Notify'
import { useRouter } from 'next/navigation'
import { signOut } from 'next-auth/react'
import { GlobalProvider } from '@/context/AppProvider'
import { unlockScroll } from '@/utils/scrollLock'
import { delAccount } from '@/actions/Dashboard/AccountDel/accountDel'
import Cookies from 'js-cookie'

const DeleteAcc = ({ setmodal }) => {
	const { loginUser, setloginUser, setredirectedToJobProfilePages } = useContext(GlobalProvider)
	const router = useRouter()
	const [loading, setloading] = useState(false)
	const [disableBtn, setdisableBtn] = useState(false)

	const [popupSuccess, setpopupSuccess] = useState(false)
	const [showresMsg, setshowresMsg] = useState(false)
	const [resMsgforPopup, setresMsgforPopup] = useState('')

	const Modal = () => {
		setmodal(false)
		unlockScroll()
	}

	const onDelete = async () => {
		setloading(true)
		setdisableBtn(true)

		// account del api
		const res = await delAccount(loginUser?.id)

		setshowresMsg(true)
		setpopupSuccess(res?.success ? true : false)

		setresMsgforPopup(res?.message)
		if (res?.success) {
			setTimeout(() => {
				setloading(false)
				setshowresMsg(false)
				signOut({ redirect: false })
				setloginUser({})
				setredirectedToJobProfilePages(false)
				router?.push('/')
				Cookies.remove('userID')
				setmodal(false)
			}, 3000)
			unlockScroll()
			setdisableBtn(false)
		}
	}

	return (
		<>
			<Notify message={resMsgforPopup} success={popupSuccess} showPopup={showresMsg} setshowresMsg={setshowresMsg} />
			<div className={styles.main_wrapper}>
				<div className={`${styles.delete_wrapper} inner-sec-p`}>
					<div className={styles.inner_wrapper}>
						<h4 className='red-color'>Are you sure, you want to delete your account?</h4>
						<p>
							You can recover your account within 60 days by contacting on{' '}
							<a className={styles.link_text} href='mailto:info@vetrepfinder.com'>
								info@vetrepfinder.com
							</a>
						</p>
					</div>
					<div className={styles.inner_wrapper}>
						<div className={styles.btn_wrapper}>
							<button disabled={disableBtn} className={`btn ${loading && styles.loader_btn}`} onClick={() => onDelete()}>
								<span>Yes</span>
								{loading && <DarkLoader alertType='delete' className={styles.red_loader} />}{' '}
							</button>
							<button className={`btn ${styles.no_btn}`} onClick={() => Modal()}>
								No
							</button>
						</div>
					</div>
				</div>
			</div>
		</>
	)
}

export default DeleteAcc
