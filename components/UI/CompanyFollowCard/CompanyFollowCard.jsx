'use client'
import Image from 'next/image'
import fLogo from '@/public/featured/NoImage.jpg'
import React, { useContext, useState } from 'react'
import { imgApiUrl } from '@/utils/config'
import { useSession } from 'next-auth/react'
import { LiteLoader } from '@/components/Loader/Loader'
import styles from './CompanyFollowCard.module.css'
import { lockScroll } from '@/utils/scrollLock'
import { GlobalProvider } from '@/context/AppProvider'
import Link from 'next/link'
import { followComp } from '@/actions/Follow/followCompany'

const CompanyFollowCard = ({ data, followType, pageType, currentSuggestedClinics, setcurrentSuggestedClinics, currentFollowedClinics, setcurrentFollowedClinics, suggested_companies }) => {
	const { id, name, logo, location, open_positions, is_followed, followers, slug } = data
	const { setshowLoginModal } = useContext(GlobalProvider)
	const { data: session } = useSession()

	const [isFollowed, setIsFollowed] = useState(is_followed === true || followType === 'followed' ? 'Following' : 'Follow')
	const [loading, setloading] = useState(false)
	const [imgSrc, setimgSrc] = useState(`${imgApiUrl?.vendor?.logo}/${logo}`)

	const handleFollow = async (id) => {
		setloading(true)

		const data = {
			customer_id: session?.user?.id,
			vendor_id: id
		}

		const res = await followComp(data)

		if (res?.success) {
			setIsFollowed(() => (res?.type === 'Follow' ? 'Following' : 'Follow'))
			setloading(false)

			getupdatedList(id, res?.type === 'Follow' ? 'Following' : 'Follow')
		}
	}

	const getupdatedList = async (id, followStatus) => {
		const selectedCompany = currentSuggestedClinics?.find((company) => company?.id === id) || currentFollowedClinics?.find((company) => company?.id === id)

		if (!selectedCompany) return

		if (followStatus === 'Following') {
			//Following Clinics
			const updatedSuggestedList = currentSuggestedClinics?.filter((company) => company?.id !== id)
			const updatedFollowedList = [...currentFollowedClinics, selectedCompany]

			setcurrentSuggestedClinics(updatedSuggestedList)
			setcurrentFollowedClinics(updatedFollowedList)
		} else {
			// Suggested Clinics
			const updatedFollowedList = currentFollowedClinics?.filter((company) => company?.id !== id)
			const updatedSuggestedList = [...currentSuggestedClinics, selectedCompany]

			setcurrentFollowedClinics(updatedFollowedList)
			setcurrentSuggestedClinics(updatedSuggestedList)
		}
	}
	return (
		<section className={`${styles.hero_wrapper} ${pageType == 'companyDetail' ? 'sec-p' : styles.follow_card}`}>
			<div className={`${styles.follow_wrapper} sec-container`}>
				<div className={`${styles.card}`}>
					{/* logo */}
					<div className={styles.logo}>
						<Image priority src={logo !== null ? imgSrc : fLogo} alt={name} width={100} height={100} onError={() => setimgSrc(fLogo)} />
					</div>

					{/* company detail */}
					<div className={styles.comp_content}>
						<h4>{name}</h4>

						<div className={styles.location_wrapper}>
							{location && (
								<div className={styles.lctn}>
									<svg xmlns='http://www.w3.org/2000/svg' width={20} fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='currentColor'>
										<path strokeLinecap='round' strokeLinejoin='round' d='M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z' />
										<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z' />
									</svg>

									<span>{location}</span>
								</div>
							)}
						</div>

						{/* positions */}
						{open_positions > 0 && (
							<div className={styles.position_wrapper}>
								<span className={` ${styles.position} blue-color`}>{`Open Position${open_positions > 1 ? 's' : ''} – ${open_positions}`}</span>
							</div>
						)}

						{session?.user?.id ? (
							<button disabled={loading} className={`${styles.btn_view} blue-btn  sml-btn`} onClick={() => !loading && handleFollow(id)}>
								<svg xmlns='http://www.w3.org/2000/svg' fill='var(--white)' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--white)'>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										d='M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z'
									/>
								</svg>
								{isFollowed} {loading && <LiteLoader loaderType='sml' className={styles.loader} />}
							</button>
						) : (
							<button className={`${styles.btn_view} blue-btn  sml-btn`} onClick={() => (setshowLoginModal(true), lockScroll())}>
								Sign in to Follow
							</button>
						)}
					</div>
				</div>
				{pageType !== 'companyDetail' && (
					<div className={styles.follow_btns}>
						<div className={styles.position_wrapper}>
							<span className={` ${styles.position} blue-color`}>
								<svg width={20} xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--primary)'>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										d='M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z'
									/>
								</svg>
								{`${followers} followers`}
							</span>
						</div>
						<Link href={`/companies/${slug}`} className={styles.btn_view}>
							<button className={`${styles.follow_btn_view} blue-btn  sml-btn`}>View Details</button>
						</Link>
					</div>
				)}
			</div>
		</section>
	)
}

export default CompanyFollowCard
