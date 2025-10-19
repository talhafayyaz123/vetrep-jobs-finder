'use client'
import { notifPagination } from '@/actions/Dashboard/Notification/notifPagination'
import NotificationListing from '@/components/NotificationListing/NotificationListing'
import React, { useState } from 'react'
import styles from './Notifications.module.css'
import { LiteLoader } from '@/components/Loader/Loader'
import DashboardHeading from '@/components/UI/Dashboard/DashboardHeading/DashboardHeading'

const Notifications = ({ data, id }) => {
	const [lastpage, setlastpage] = useState(data?.last_page)
	const [initialData, setinitialData] = useState(data?.data)
	const [currentPage, setcurrentPage] = useState(data?.current_page)
	const [pageLoading, setpageLoading] = useState(false)

	const fetchData = async () => {
		setpageLoading(true)
		const res = await notifPagination(currentPage + 1, id)

		setinitialData((prev) => [...prev, ...res?.data?.data])
		setcurrentPage(res?.data?.current_page)
		setlastpage(res?.data?.last_page)
		setpageLoading(false)
	}

	return (
		<>
			<DashboardHeading h_text1={'Notifications'} />
			<div className={styles.notification_wrapper}>
				{initialData?.length > 0 ? (
					initialData?.map((data, index) => {
						return <NotificationListing key={index} data={data} Listingtype='dashboard' />
					})
				) : (
					<div style={{ padding: '1.5rem' }}>
						<p className='red-color'>No notifications found...</p>
					</div>
				)}
				{currentPage < lastpage && (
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

export default Notifications
