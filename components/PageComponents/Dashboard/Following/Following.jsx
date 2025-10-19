'use client'
import DashboardHeading from '@/components/UI/Dashboard/DashboardHeading/DashboardHeading'
import React, { useEffect, useState } from 'react'
import styles from './Following.module.css'
import CompanyFollowCard from '@/components/UI/CompanyFollowCard/CompanyFollowCard'
import { userComp } from '@/actions/Follow/userCompany'

const Following = ({ companydata, userId }) => {
	const { suggested_companies, followed_companies } = companydata
	const [currentFollowedClinics, setcurrentFollowedClinics] = useState(followed_companies)
	const [currentSuggestedClinics, setcurrentSuggestedClinics] = useState(suggested_companies)

	const [followStatusChanged, setfollowStatusChanged] = useState(false)
	console.log('currentSuggestedClinics', currentSuggestedClinics)
	const [showFollowing, setshowFollowing] = useState(true)
	const [showFollow, setshowFollow] = useState(false)

	// funcation for list update
	// const getupdatedList = async () => {
	// 	const res = await userComp(userId)
	// 	if (res?.success == true) {
	// 		setcurrentFollowedClinics(res?.data?.followed_companies)
	// 		setcurrentSuggestedClinics(res?.data?.suggested_companies)
	// 	}
	// }

	// useEffect(() => {
	// 	followStatusChanged && getupdatedList()
	// }, [followStatusChanged, showFollow, showFollowing])

	return (
		<>
			<DashboardHeading h_text1={'Following'} />
			<div className={styles.tab_content}>
				<div className={`primary-border ${styles.tabs_wrapper}`}>
					<button className={showFollowing ? styles.active : undefined} onClick={() => (setshowFollowing(true), setshowFollow(false))}>
						Following
					</button>
					<button className={showFollow ? styles.active : undefined} onClick={() => (setshowFollowing(false), setshowFollow(true))}>
						Follow
					</button>
				</div>
				<div className={styles.wrapper}>
					{showFollowing ? (
						<div className={styles.cards_wrapper}>
							{currentFollowedClinics?.length > 0 ? (
								currentFollowedClinics?.map((vendorData) => {
									return (
										<CompanyFollowCard
											data={vendorData}
											followType='followed'
											key={vendorData?.id}
											currentFollowedClinics={currentFollowedClinics}
											setcurrentFollowedClinics={setcurrentFollowedClinics}
											currentSuggestedClinics={currentSuggestedClinics}
											setcurrentSuggestedClinics={setcurrentSuggestedClinics}
											suggested_companies={suggested_companies}
											pageType='following'
										/>
									)
								})
							) : (
								<div>
									<div className='red-color'>You have not followed any Company yet, click below to follow your favorite company.</div>
									<button className='blue-btn white-color' style={{ marginTop: '1.5rem' }} onClick={() => (setshowFollowing(false), setshowFollow(true))}>
										Follow
									</button>
								</div>
							)}
						</div>
					) : (
						<div className={styles.cards_wrapper}>
							{currentSuggestedClinics?.length > 0 ? (
								currentSuggestedClinics?.map((vendorData) => {
									return (
										<CompanyFollowCard
											key={vendorData?.id}
											data={vendorData}
											currentFollowedClinics={currentFollowedClinics}
											setcurrentFollowedClinics={setcurrentFollowedClinics}
											currentSuggestedClinics={currentSuggestedClinics}
											setcurrentSuggestedClinics={setcurrentSuggestedClinics}
											suggested_companies={suggested_companies}
										/>
									)
								})
							) : (
								<div className='red-color'>No suggested Company found for you...</div>
							)}
						</div>
					)}
				</div>
			</div>
		</>
	)
}

export default Following
