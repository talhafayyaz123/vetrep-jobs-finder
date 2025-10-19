'use client'
import React, { useState } from 'react'
import styles from './Company.module.css'
import CompanyCard from '@/components/UI/CompanyCard/CompanyCard'
import { LiteLoader } from '@/components/Loader/Loader'
import { fetchCompany } from '@/actions/Companies/companyPagination'

const Company = ({ data }) => {
	console.log('company data', data)
	const [currentData, setcurrentData] = useState(data?.data)
	const [currentPage, setcurrentPage] = useState(data?.current_page)
	const [lastPage, setlastPage] = useState(data?.last_page)
	const [pageLoading, setpageLoading] = useState(false)

	//pagination
	const fetchData = async () => {
		setpageLoading(true)
		const fetchDatas = await fetchCompany(currentPage + 1)

		setcurrentData((prev) => [...prev, ...fetchDatas?.all_data?.data])
		setcurrentPage(fetchDatas?.all_data?.current_page)
		setlastPage(fetchDatas?.all_data?.last_page)
		setpageLoading(false)
	}

	return (
		<section className='sec-container'>
			<div className='sec-m'>
				<div className={styles.heading_wrapper}>
					<h2 className='lite-black-color heading-mb'>Companies</h2>
					<p className='lite-gray-color'>Discover top companies in the veterinary sales industry. Connect with employers who are shaping the future of animal healthcare.​</p>
				</div>

				<div className={styles.company_wrapper}>
					{currentData?.length > 0 ? (
						currentData?.map((item, index) => {
							return <CompanyCard data={item} key={index} index={index} pageType='companies' />
						})
					) : (
						<span className='red-color'>No comapny found...</span>
					)}
				</div>
				{currentPage < lastPage && (
					<div className={styles.pagination_btn_wrapper}>
						<button disabled={pageLoading} className={`${styles.nav_signin_btn} blue-btn`} onClick={() => !pageLoading && fetchData()}>
							Load More Data
							{pageLoading && <LiteLoader className={styles.page_loader} loaderType={'sml'} />}
						</button>
					</div>
				)}
			</div>
		</section>
	)
}

export default Company
