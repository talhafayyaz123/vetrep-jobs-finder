'use client'
import React, { useState } from 'react'
import styles from './News.module.css'
import ArticleCard from '@/components/UI/ArticleCard/ArticleCard'
import { LiteLoader } from '@/components/Loader/Loader'
import { fetchNews } from '@/actions/News/newsPagination'

const News = ({ data }) => {
	const [currentData, setcurrentData] = useState(data?.data)
	const [currentPage, setcurrentPage] = useState(data?.current_page)
	const [lastPage, setlastPage] = useState(data?.last_page)

	const [pageLoading, setpageLoading] = useState(false)

	// pagination
	const fetchData = async () => {
		setpageLoading(true)
		const fetchDatas = await fetchNews(currentPage + 1)

		setcurrentData((prev) => [...prev, ...fetchDatas?.news?.data])
		setcurrentPage(fetchDatas?.news?.current_page)
		setlastPage(fetchDatas?.news?.last_page)
		setpageLoading(false)
	}

	return (
		<section className='sec-container'>
			<div className='sec-m'>
				<div className={styles.heading_wrapper}>
					<h2 className='lite-black-color heading-mb'>News</h2>
					<p className='lite-gray-color'>Stay up-to-date with the latest trends, insights, and news in veterinary sales. Get the information you need to stay ahead in the industry.</p>
				</div>

				<div className={styles.news_wrapper}>
					{currentData?.length > 0 ? (
						currentData?.map((item, i) => {
							return <ArticleCard key={i} post={item} index={i} />
						})
					) : (
						<span className='red-color'>No news found...</span>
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

export default News
