'use client'
import React, { useState } from 'react'
import styles from './JobAlerts.module.css'
import JobCard from '@/components/UI/JobCard/JobCard'
import DashboardHeading from '@/components/UI/Dashboard/DashboardHeading/DashboardHeading'
import { fetchAlertJobs } from '@/actions/Dashboard/JobAlerts/jobAlertsPagination'
import { LiteLoader } from '@/components/Loader/Loader'

const JobAlerts = ({ data, userId }) => {
	const [currentData, setcurrentData] = useState(data?.data)
	const [currentPage, setcurrentPage] = useState(data?.current_page)
	const [lastPage, setlastPage] = useState(data?.last_page)
	const [pageLoading, setpageLoading] = useState(false)

	// pagination
	const fetchData = async () => {
		setpageLoading(true)
		const res = await fetchAlertJobs(currentPage + 1, userId)

		setcurrentData((prev) => [...prev, ...res?.data?.data])
		setcurrentPage(res?.data?.current_page)
		setlastPage(res?.data?.last_page)
		setpageLoading(false)
	}

	return (
		<>
			<DashboardHeading h_text1={'Job Alerts!'} />

			<div className={styles.job_alerts_wrapper}>
				{/* <div className={styles.heading_wrapper}>
					<h5>My Applied Jobs</h5>
				</div> */}

				{/* job alert list */}
				{currentData?.length > 0 ? (
					<div className={styles.job_alerts_inner_wrapper}>
						{currentData?.map((item, index) => {
							return <JobCard data={item?.job_details} key={index} />
						})}
					</div>
				) : (
					<span className='red-color'>No job alerts found...</span>
				)}
				{currentPage < lastPage && (
					<div className={styles.pagination_btn_wrapper}>
						<button disabled={pageLoading} className={`${styles.nav_signin_btn} blue-btn`} onClick={() => !pageLoading && fetchData()}>
							Load More Data
							{pageLoading && <LiteLoader className={styles.page_loader} loaderType={'sml'} />}
						</button>
					</div>
				)}
			</div>
		</>
	)
}

export default JobAlerts
