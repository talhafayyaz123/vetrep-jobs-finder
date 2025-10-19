'use client'
import React, { useContext, useState } from 'react'
import styles from './InfoCol.module.css'
import Link from 'next/link'
import Image from 'next/image'
import { imgApiUrl } from '@/utils/config'
import Modal from '@/components/UI/Modal/Modal'
import JobModal from './JobModal/JobModal'
import fLogo from '@/public/featured/NoImage.jpg'
import WishlistIcon from '@/components/UI/WishlistIcon/WishlistIcon'
import { GlobalProvider } from '@/context/AppProvider'
// import { usePathname, useRouter } from 'next/navigation'
import { lockScroll } from '@/utils/scrollLock'
import { useSession } from 'next-auth/react'

const InfoCol = ({ data, jobDetail, chatModalHandler, showChatModal }) => {
	const { loginUser, setshowLoginModal } = useContext(GlobalProvider)
	const { name, logo, vendor_business_type, company_size, founded_in, city, state } = data
	const [modal, setmodal] = useState(false)
	const [jobAppliedStatus, setjobAppliedStatus] = useState(jobDetail?.already_applied)
	const [imgSrc, setimgSrc] = useState(`${imgApiUrl?.vendor?.logo}/${logo}`)
	// const router = useRouter()
	// const pathname = usePathname()

	const { status } = useSession()

	// useEffect(() => {
	// 	setjobAppliedStatus(jobDetail?.already_applied)
	// 	router?.push(pathname)
	// }, [loginUser?.id, jobDetail?.already_applied])

	return (
		<>
			<Modal modal={modal} setmodal={setmodal}>
				{modal && <JobModal loginUser={loginUser} setmodal={setmodal} jobDetail={jobDetail} jobAppliedStatus={jobAppliedStatus} setjobAppliedStatus={setjobAppliedStatus} />}
			</Modal>

			<div className={styles.info_col_wrapper}>
				<div className={styles.info_col}>
					<div className={styles.btn_wrapper}>
						{status !== 'loading' &&
							(!loginUser?.id ? (
								<button className={`${styles.apply_btn} blue-btn`} onClick={() => (setshowLoginModal(true), lockScroll())}>
									Login To Apply
								</button>
							) : jobAppliedStatus ? (
								<button disabled={true} className={`${styles.apply_btn} gray-color gray-bg`}>
									Already Applied
								</button>
							) : jobDetail?.next_step && jobDetail?.next_step !== 'profile-complete' ? (
								<Link href={`/${jobDetail?.next_step}`} className={styles.apply_btn}>
									<button className={`${styles.apply_btn} blue-btn`}>Apply For Job</button>
								</Link>
							) : jobDetail?.application_prefrences?.application_deadline === null || jobDetail?.application_prefrences?.application_deadline === '' || new Date(jobDetail?.application_prefrences?.application_deadline) >= new Date(new Date().setHours(0, 0, 0, 0)) ? (
								<button className={`${styles.apply_btn} blue-btn`} onClick={() => (setmodal(true), lockScroll())}>
									Apply For Job
								</button>
							) : (
								!(jobDetail?.application_prefrences?.application_deadline === null || jobDetail?.application_prefrences?.application_deadline === '' || new Date(jobDetail?.application_prefrences?.application_deadline) >= new Date(new Date().setHours(0, 0, 0, 0))) && (
									<button disabled={true} className={`${styles.apply_btn} gray-color gray-bg`}>
										Last Date Passed
									</button>
								)
							))}

						<WishlistIcon id={jobDetail?.id} type='detail-icon' />
					</div>
					<div className={styles.cmpny_profile}>
						<div className={styles.cmpny_name}>
							<div className={styles.logo}>
								<Image src={logo !== null ? imgSrc : fLogo} alt={name} width={70} height={70} priority onError={() => setimgSrc(fLogo)} />
							</div>
							<div className={styles.cmpny_pro_view}>
								<h5>{name}</h5>
								<Link href={`/companies/${data?.slug}`}>View company profile</Link>
							</div>
						</div>

						<div className={styles.cmpny_detail}>
							{vendor_business_type && (
								<div className={styles.text_wrapper}>
									<p>Primary industry:</p>
									<span>{vendor_business_type}</span>
								</div>
							)}

							{company_size && (
								<div className={styles.text_wrapper}>
									<p>Company size:</p>
									<span>{company_size}</span>
								</div>
							)}

							{founded_in && (
								<div className={styles.text_wrapper}>
									<p>Founded in:</p>
									<span>{founded_in}</span>
								</div>
							)}

							{city && state && (
								<div className={styles.text_wrapper}>
									<p>Location:</p>
									<span>
										{city}, {state}
									</span>
								</div>
							)}
						</div>
					</div>
					{jobDetail?.allow_chat && jobDetail?.next_step && jobDetail?.next_step === 'profile-complete' && loginUser?.id && (
						// <Link href={`/dashboard/user/${loginUser?.id}/message`}>
						<button disabled={showChatModal} className={`${styles.chat_btn} dark-blue-btn`} style={{ width: '100%' }} onClick={() => !showChatModal && chatModalHandler()}>
							Chat With Employer
						</button>
						// </Link>
					)}
				</div>
			</div>
		</>
	)
}

export default InfoCol
