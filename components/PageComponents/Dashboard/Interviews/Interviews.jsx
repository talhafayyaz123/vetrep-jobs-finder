'use client'
import React, { useEffect, useState } from 'react'
import styles from './Interviews.module.css'
import Booking from './Booking/Booking'
import { LiteLoader } from '@/components/Loader/Loader'
import DashboardHeading from '@/components/UI/Dashboard/DashboardHeading/DashboardHeading'
import { fetchUpInterview } from '@/actions/Dashboard/Interviews/interviewsPagination'

const Interviews = ({ data, userId }) => {
	const [displayType, setdisplayType] = useState('upcoming')
	// const [ipTime, setipTime] = useState(null)
	const [currentData, setcurrentData] = useState(data?.upcoming_appointments?.data)
	const [currentPage, setcurrentPage] = useState(data?.upcoming_appointments?.current_page)
	const [lastPage, setlastPage] = useState(data?.upcoming_appointments?.last_page)
	const [pageLoading, setpageLoading] = useState(false)

	// past appoint
	const [currentDataPast, setcurrentDataPast] = useState(data?.past_appointments?.data)
	const [currentPagePast, setcurrentPagePast] = useState(data?.past_appointments?.current_page)
	const [lastPagePast, setlastPagePast] = useState(data?.past_appointments?.last_page)
	const [pageLoadingPast, setpageLoadingPast] = useState(false)

	// pagination
	const fetchData = async () => {
		setpageLoading(true)
		const res = await fetchUpInterview(currentPage + 1, userId)

		setcurrentData((prev) => [...prev, ...res?.data?.upcoming_appointments?.data])
		setcurrentPage(res?.data?.upcoming_appointments?.current_page)
		setlastPage(res?.data?.upcoming_appointments?.last_page)
		setpageLoading(false)
	}

	//

	const fetchDataPast = async () => {
		setpageLoadingPast(true)
		const res = await fetchUpInterview(currentPagePast + 1, userId)

		setcurrentDataPast((prev) => [...prev, ...res?.data?.past_appointments?.data])
		setcurrentPagePast(res?.data?.past_appointments?.current_page)
		setlastPagePast(res?.data?.past_appointments?.last_page)
		setpageLoadingPast(false)
	}

	//
	// ip address
	// const getClientIp = async () => {
	// 	try {
	// 		const response = await fetch('https://api.ipify.org?format=json')
	// 		const data = await response.json()

	// 		getTimeIp(data?.ip)
	// 	} catch (error) {
	// 		console.error('Error fetching IP address:2', error)
	// 	}
	// }

	// const getTimeIp = async (ip) => {
	// 	try {
	// 		const response = await fetch(`https://timeapi.io/api/time/current/ip?ipAddress=${ip}`)
	// 		const data = await response.json()
	// 		setipTime(data)
	// 	} catch (error) {
	// 		console.error('Error fetching IP address time', error)
	// 	}
	// }

	// useEffect(() => {
	// 	getClientIp()
	// }, [])
	return (
		<>
			<DashboardHeading h_text1={'Interviews!'} c />
			<div className={styles.tab_content}>
				{/* interview h */}
				<div className={`white-bg ${styles.tab_headings} primary-border`}>
					<button className={`${styles.heading} ${displayType === 'upcoming' ? styles.active : undefined}`} onClick={() => setdisplayType('upcoming')}>
						Upcoming Interviews
					</button>
					<button className={`${styles.heading} ${displayType === 'past' ? styles.active : undefined}`} onClick={() => setdisplayType('past')}>
						Past Interviews
					</button>
				</div>

				{/* interview list */}
				<div className={styles.active_content}>
					{displayType === 'upcoming' && (
						<>
							{currentData?.length > 0 ? currentData?.map((appointment, index) => <Booking key={appointment?.id} index={index} data={appointment} userAddress={data?.address} type='upcoming' />) : <div className={`${styles.no_intrvw} red-color`}>No upcoming interviews</div>}
							{currentPage < lastPage && (
								<div className={styles.pagination_btn_wrapper}>
									<button disabled={pageLoading} className={`${styles.nav_signin_btn} blue-btn`} onClick={() => !pageLoading && fetchData()}>
										Load More Data
										{pageLoading && <LiteLoader className={styles.page_loader} loaderType={'sml'} />}
									</button>
								</div>
							)}
						</>
					)}

					{displayType === 'past' && (
						<>
							{currentDataPast?.length > 0 ? currentDataPast?.map((appointment, index) => <Booking key={appointment?.id} index={index} data={appointment} userAddress={data?.address} />) : <div className={`${styles.no_intrvw} red-color`}>No past interviews</div>}
							{currentPagePast < lastPagePast && (
								<div className={styles.pagination_btn_wrapper}>
									<button disabled={pageLoadingPast} className={`${styles.nav_signin_btn} blue-btn`} onClick={() => !pageLoadingPast && fetchDataPast()}>
										Load More Data
										{pageLoadingPast && <LiteLoader className={styles.page_loader} loaderType={'sml'} />}
									</button>
								</div>
							)}
						</>
					)}
				</div>
			</div>
		</>
	)
}

export default Interviews
