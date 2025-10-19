'use client'
import React, { useContext, useState } from 'react'
import styles from './AppliedJobs.module.css'
import { imgApiUrl } from '@/utils/config'
import { LiteLoader } from '@/components/Loader/Loader'
import DashboardHeading from '@/components/UI/Dashboard/DashboardHeading/DashboardHeading'
import { fetchJobs } from '@/actions/Dashboard/AppliedJobs/appliedJobsPagination'
import Link from 'next/link'
import getDate from '@/utils/getDate'
import { DateTime } from 'luxon'
import SvgImages from '@/components/UI/SvgImages/SvgImages'
import { GlobalProvider } from '@/context/AppProvider'

const AppliedJobs = ({ data, userId }) => {
	const [currentData, setcurrentData] = useState(data?.data)
	const { ipTime, locationtime } = useContext(GlobalProvider)

	const [currentPage, setcurrentPage] = useState(data?.current_page)
	const [lastPage, setlastPage] = useState(data?.last_page)
	const [pageLoading, setpageLoading] = useState(false)

	// pagination
	const fetchData = async () => {
		setpageLoading(true)
		const res = await fetchJobs(currentPage + 1, userId)

		setcurrentData((prev) => [...prev, ...res?.data?.data])
		setcurrentPage(res?.data?.current_page)
		setlastPage(res?.data?.last_page)
		setpageLoading(false)
	}

	return (
		<>
			<DashboardHeading h_text1={'Applied jobs!'} />
			<div className={styles.applied_jobs_wrapper}>
				{/* <div className={styles.heading_wrapper}>
					<h5>My Applied Jobs</h5>
				</div> */}

				{/* applied jobs list */}
				{currentData?.length > 0 ? (
					<div className={styles.table_wrapper}>
						<div className={styles.table_inner_wrapper}>
							<div className={`${styles.wrapper} ${styles.headings} blue-color semibold-text `}>
								<div>Job Title</div>
								<div className={styles.div_innn_wrapper}>
									<div>Date Applied</div>
									<div>Active</div>
									<div>Status</div>
								</div>
							</div>

							{/*  */}

							{currentData?.map((item, index) => {
								// const time = item?.applied_time?.substring(0, item?.applied_time?.length - 3)
								let userChatDateTime
								// Format date strings based on the browser
								if (navigator?.userAgent?.match(/safari/i) && !navigator?.userAgent?.match(/chrome|chromium|crios/i)) {
									userChatDateTime = new Date(item?.created_at.replace(' UTC ', ' ').replace(' (+00:00)', 'Z')).toISOString()
								} else {
									userChatDateTime = new Date(item?.created_at).toISOString()
								}
								const userUTCTime = DateTime.fromISO(userChatDateTime, { zone: 'utc' })
								const userTzDateTime = userUTCTime.setZone(locationtime?.timeZone || ipTime?.timeZone)

								const userDateTime = userTzDateTime.toISO(),
									userDate = userDateTime.slice(0, 10),
									userTime = userDateTime.slice(11, 16)

								const userTime12Hours =
									userTime.slice(0, 2) > 12
										? userTime.slice(0, 2) - 12 === 0
											? 12 + userTime.slice(2)
											: userTime.slice(0, 2) - 12 < 10
											? `0${userTime.slice(0, 2) - 12}${userTime.slice(2)}`
											: `${userTime.slice(0, 2) - 12}${userTime.slice(2)}`
										: userTime.slice(0, 2) == 0
										? 12 + userTime.slice(2)
										: userTime

								const userMed = userTime.slice(0, 2) / 12 >= 1 ? 'PM' : 'AM'

								return (
									item?.job_details !== null && (
										<Link href={`/vet-rep-jobs/${item?.job_details?.slug}`} key={index} className={`${styles.wrapper} ${styles.data_wrapper} gray-color`}>
											<div className={`${styles.featured_card}`}>
												<div className={styles.f_logo}>
													<SvgImages ind={index} bUrl={imgApiUrl?.vendor?.logo} logo={item?.job_details?.vendor?.logo} name={item?.job_details?.vendor?.name} width={55} height={55}>
														<svg xmlns='http://www.w3.org/2000/svg' width={55} fill='none' viewBox='0 0 24 24' strokeWidth={0.5} stroke='var(--gray-border)' className={`${styles.write_img} gray-border full-radius`}>
															<path strokeLinecap='round' strokeLinejoin='round' d='M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z' />
														</svg>
													</SvgImages>
												</div>

												<div className={styles.f_job_content}>
													<h5 className='black-color'>{item?.job_details?.title}</h5>

													<div className={styles.location_wrapper}>
														{item?.job_details?.vendor?.name && (
															<div className={styles.type}>
																<svg xmlns='http://www.w3.org/2000/svg' width={20} fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='currentColor' className='size-6'>
																	<path
																		strokeLinecap='round'
																		strokeLinejoin='round'
																		d='M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.800-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.800-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0M12 12.75h.008v.008H12v-.008Z'
																	/>
																</svg>

																<span>{item?.job_details?.vendor?.name}</span>
															</div>
														)}
														{item?.job_details?.location && (
															<div className={styles.lctn}>
																<svg xmlns='http://www.w3.org/2000/svg' width={20} fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='currentColor' className='size-6'>
																	<path strokeLinecap='round' strokeLinejoin='round' d='M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z' />
																	<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z' />
																</svg>

																<span>{item?.job_details?.location}</span>
															</div>
														)}
													</div>
												</div>
											</div>

											<div className={styles.div_innn_wrapper}>
												<div className={styles.time}>
													<span>{getDate(userDate)} </span>
													<span>
														{userTime12Hours} {userMed}
													</span>
												</div>

												{item?.job_details?.status == 'Y' ? <div>Yes</div> : <div>No</div>}

												{item?.respond === 'pending' ? (
													<div>
														<span className={styles.pending}>Pending</span>
													</div>
												) : item?.respond === 'shortlisted' ? (
													<div>
														<span className={styles.approved}>Shortlisted</span>
													</div>
												) : item?.respond === 'rejected' ? (
													<div>
														<span className={styles.declined}>Declined</span>
													</div>
												) : item?.respond === 'hired' ? (
													<div>
														<span className={styles.hired}>Hired</span>
													</div>
												) : (
													item?.respond === 'saved_for_review' && (
														<div>
															<span className={styles.in_review}>In Review</span>
														</div>
													)
												)}
											</div>
										</Link>
									)
								)
							})}

							{/*  */}
						</div>
					</div>
				) : (
					<div className={styles.no_job}>
						<span className='red-color'>You have not applied for any job...</span>
						<Link href='/vet-rep-jobs'>
							<button className='blue-btn icon-svg'>
								Explore Jobs{' '}
								<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={2} stroke='var(--white)'>
									<path strokeLinecap='round' strokeLinejoin='round' d='M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3' />
								</svg>
							</button>
						</Link>
					</div>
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

export default AppliedJobs
