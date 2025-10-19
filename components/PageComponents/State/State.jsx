'use client'
import React, { useState } from 'react'
import styles from './State.module.css'
import Image from 'next/image'
import Link from 'next/link'
import { fetchState } from '@/actions/States/statePagination'
import { LiteLoader } from '@/components/Loader/Loader'

const State = ({ data }) => {
	const [currentData, setcurrentData] = useState(data?.data)
	const [currentPage, setcurrentPage] = useState(data?.current_page)
	const [lastPage, setlastPage] = useState(data?.last_page)
	const [pageLoading, setpageLoading] = useState(false)

	//pagination
	const fetchData = async () => {
		setpageLoading(true)
		const fetchDatas = await fetchState(currentPage + 1)

		setcurrentData((prev) => [...prev, ...fetchDatas?.all_data?.data])
		setcurrentPage(fetchDatas?.all_data?.current_page)
		setlastPage(fetchDatas?.all_data?.last_page)
		setpageLoading(false)
	}

	return (
		<section className='sec-container'>
			<div className='sec-m'>
				<div className={styles.heading_wrapper}>
					<h2 className='lite-black-color heading-mb'>States</h2>
					<p className='lite-gray-color'>Explore veterinary sales opportunities across the United States. Find the perfect role in your preferred state and advance your career today.​</p>
				</div>

				<div className={styles.state_wrapper}>
					{currentData?.length > 0 ? (
						currentData?.map((state, index) => {
							return (
								<div className={styles.first_col} key={index}>
									<div className={styles.overlay}>
										<Image priority={index === 0} className='transition' src={state?.image} alt={state?.name} fill sizes='(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 33vw' />
										<Link href={`/all-states/${state?.slug}`} className={styles.img_text_wrapper}>
											<div className={styles.img_text}>
												<h5 className=''>{state?.name}</h5>
												{state?.jobs_count > 0 && (
													<span>
														{state?.jobs_count} job{state?.jobs_count > 1 && 's'}
													</span>
												)}
											</div>
										</Link>
									</div>
								</div>
							)
						})
					) : (
						<span className='red-color'>No States found...</span>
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

export default State
