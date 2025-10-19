'use client'
import React, { useState } from 'react'
import styles from './Whishlist.module.css'
import JobCard from '@/components/UI/JobCard/JobCard'
import { LiteLoader } from '@/components/Loader/Loader'
import DashboardHeading from '@/components/UI/Dashboard/DashboardHeading/DashboardHeading'
import { fetchWhishlist } from '@/actions/Dashboard/Whishlist/whishlistPagination'

const Whishlist = ({ data, id }) => {
	const [currentData, setcurrentData] = useState(data?.data)
	const [currentPage, setcurrentPage] = useState(data?.current_page)
	const [lastPage, setlastPage] = useState(data?.last_page)
	const [pageLoading, setpageLoading] = useState(false)

	// pagination
	const fetchData = async () => {
		setpageLoading(true)
		const res = await fetchWhishlist(currentPage + 1, id)

		setcurrentData((prev) => [...prev, ...res?.data?.data])
		setcurrentPage(res?.data?.current_page)
		setlastPage(res?.data?.last_page)
		setpageLoading(false)
	}

	return (
		<>
			<DashboardHeading h_text1={'Shortlisted jobs!'} />

			<div className={styles.whishlist_wrapper}>
				{/* <div className={styles.heading_wrapper}>
					<h5>My Favorite Jobs</h5>
				</div> */}

				{/* whishlist  */}
				{currentData?.length > 0 ? (
					<div className={styles.whishlist_inner_wrapper}>
						{currentData?.map((item, index) => {
							return item?.vendor_job !== null && <JobCard data={item?.vendor_job} key={index} currentData={currentData} setcurrentData={setcurrentData} pageType='wishlist' />
						})}
					</div>
				) : (
					<span className='red-color'>You have not added any job in wishlist...</span>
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

export default Whishlist
