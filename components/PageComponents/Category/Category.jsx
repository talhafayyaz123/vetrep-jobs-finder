'use client'
import React, { useState } from 'react'
import styles from './Category.module.css'
import CategoryCard from '@/components/UI/CategoryCard/CategoryCard'
import { LiteLoader } from '@/components/Loader/Loader'
import { fetchCategory } from '@/actions/Categories/categoryPagination'

const Category = ({ data }) => {
	const [currentData, setcurrentData] = useState(data?.data)
	const [currentPage, setcurrentPage] = useState(data?.current_page)
	const [lastPage, setlastPage] = useState(data?.last_page)
	const [pageLoading, setpageLoading] = useState(false)

	// pagination
	const fetchData = async () => {
		setpageLoading(true)
		const fetchDatas = await fetchCategory(currentPage + 1)

		setcurrentData((prev) => [...prev, ...fetchDatas?.all_data?.data])
		setcurrentPage(fetchDatas?.all_data?.current_page)
		setlastPage(fetchDatas?.all_data?.last_page)
		setpageLoading(false)
	}

	return (
		<section className='sec-container'>
			<div className='sec-m'>
				<div className={styles.heading_wrapper}>
					<h2 className='lite-black-color heading-mb'>Jobs Categories</h2>
					<p className='lite-gray-color'>Explore diverse career paths in veterinary sales tailored to your expertise. From entry-level roles to senior leadership positions, find opportunities that match your skills, ambitions, and passion for advancing animal healthcare.</p>
				</div>

				<div className={styles.category_wrapper}>
					{currentData?.length > 0 ? (
						currentData?.map((item, index) => {
							return <CategoryCard category={item} key={index} />
						})
					) : (
						<span className='red-color'>No category found...</span>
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

export default Category
