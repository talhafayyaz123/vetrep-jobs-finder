'use client'
import StatusCard from '@/components/UI/Dashboard/StatusCard/StatusCard'
import React, { useContext, useEffect, useRef, useState } from 'react'
import styles from './Dashboard.module.css'
import JobCard from '@/components/UI/JobCard/JobCard'
import LineChart from '@/components/UI/Dashboard/LineChart/LineChart'
import { GlobalProvider } from '@/context/AppProvider'
import { LiteLoader } from '@/components/Loader/Loader'
import Link from 'next/link'
import DashboardHeading from '@/components/UI/Dashboard/DashboardHeading/DashboardHeading'
import { fetchChart } from '@/actions/Dashboard/DashboardChart/chart'

const Dashboard = ({ data, id }) => {
	const { candidate_applied_job_count, job_alerts_count, new_messages, profile_views, job_alerts, jobs_applied_recently } = data

	const { loginUser, wishListItemsLength, userData } = useContext(GlobalProvider)
	const [selectedVal, setselectedVal] = useState('3-months')
	const [selectedSort, setselectedSort] = useState('3 Months')
	const [showDropdown, setShowDropdown] = useState(false)
	const sortWrapper = useRef(null)
	const [currentVal, setcurrentVal] = useState(profile_views)
	const [loading, setloading] = useState(false)

	// month period change
	const selectMonth = async () => {
		selectedSort !== '3 Months' && setloading(true)

		const data = await fetchChart(selectedVal, id)

		setcurrentVal(data?.data?.profile_views ? data?.data?.profile_views : [])
		setloading(false)
	}

	useEffect(() => {
		selectMonth()
	}, [selectedVal])

	// sort filter fun
	const selectOptionHandler = (e) => {
		let newselectedOption
		if (e.target.innerText === 'Clear Sorting') {
			newselectedOption = '3-months'
		} else if (e.target.innerText === '3 Months') {
			newselectedOption = '3-months'
		} else if (e.target.innerText === '6 Months') {
			newselectedOption = '6-months'
		} else if (e.target.innerText === '9 Months') {
			newselectedOption = '9-months'
		} else if (e.target.innerText === '12 Months') {
			newselectedOption = '12-months'
		}

		setselectedVal(newselectedOption)
		setselectedSort(e.target.innerText === 'Clear Sorting' ? '3 Months' : e.target.innerText)
		setShowDropdown(false)
		// setfilterChange(true)
	}

	// hide dropdown
	if (typeof window !== 'undefined') {
		document.body.addEventListener('mousedown', (e) => {
			// e.stopPropagation()
			if (showDropdown) {
				if (!sortWrapper?.current?.contains(e.target)) {
					setShowDropdown(false)
				}
			} else return
		})
	}

	return (
		<div className={jobs_applied_recently?.length > 0 ? 'inner-sec-pb' : undefined}>
			<DashboardHeading h_text1={userData?.first_name} h_text2={userData?.last_name} p_text={'Ready to jump back in?'} />
			<LiteLoader className={`${loading ? 'show-bd' : 'hide-bd'} modal-bg transition`} />
			<div className={styles.card_wrapper}>
				<StatusCard href={`/dashboard/applied-jobs`} type={'apply'} name={`Applied Job${candidate_applied_job_count > 1 ? 's' : ''}`} count={candidate_applied_job_count} />
				<StatusCard href={`/dashboard/job-alerts`} type={'alert'} name={`Job Alert${job_alerts_count > 1 ? 's' : ''}`} count={job_alerts_count} />
				<StatusCard href={`/dashboard/message`} type={'message'} name={`Message${new_messages > 1 ? 's' : ''}`} count={new_messages} />
				<StatusCard href={`/dashboard/shortlisted-jobs`} type={'approved'} name={`Shortlisted Job${wishListItemsLength > 1 ? 's' : ''}`} count={wishListItemsLength} />
			</div>

			{/* chart section */}
			<section className={styles.chart_notify_wrapper}>
				{currentVal?.length > 0 && (
					<div className={job_alerts?.length > 0 ? styles.chart_wrapper : styles.chart_length}>
						<div className={styles.heading_wrapper}>
							<h5>Your Profile Views</h5>

							{/* sort filter */}
							<div ref={sortWrapper} className={styles.sort_wrapper}>
								<div className={styles.dropdown_container}>
									<div className={`${styles.dropdown_wrapper} ${showDropdown ? styles.active_view : undefined}`} onClick={() => setShowDropdown(!showDropdown)}>
										<div className='match-selected-option mr-2'>{selectedSort}</div>
										<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth='1.5' stroke='#000' className='w-3 h-3'>
											<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5' />
										</svg>
									</div>
									<ul className={`${styles.dropdown_menu} ${showDropdown ? 'show-menu' : 'hide-menu'}`}>
										{selectedVal !== '3-months' && <li onClick={(e) => selectOptionHandler(e)}>Clear Sorting</li>}
										<li onClick={(e) => selectOptionHandler(e)} className={selectedSort == '3 Months' ? styles.active_sort : undefined}>
											3 Months
										</li>
										<li onClick={(e) => selectOptionHandler(e)} className={selectedSort == '6 Months' ? styles.active_sort : undefined}>
											6 Months
										</li>
										<li onClick={(e) => selectOptionHandler(e)} className={selectedSort == '9 Months' ? styles.active_sort : undefined}>
											9 Months
										</li>
										<li onClick={(e) => selectOptionHandler(e)} className={selectedSort == '12 Months' ? styles.active_sort : undefined}>
											12 Months
										</li>
									</ul>
								</div>
							</div>
						</div>
						{/*  */}
						<div className={styles.chart_inner_wrapper}>
							<LineChart data={currentVal} />
						</div>
					</div>
				)}

				{/* alert list */}
				{job_alerts?.length > 0 && (
					<div className={profile_views?.length > 0 ? styles.notification_wrapper : styles.notification_length}>
						<div className={styles.heading_wrapper}>
							<h5>Notifications</h5>
						</div>
						{/*  */}
						{job_alerts?.map((alert, index) => {
							return (
								<Link href={`/vet-rep-jobs/${alert?.job_details?.slug}`} className={styles.notify_card} key={index}>
									<div className={`${styles.svg_wrapper}`}>
										<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='currentColor' className='size-6'>
											<path
												strokeLinecap='round'
												strokeLinejoin='round'
												d='M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0M12 12.75h.008v.008H12v-.008Z'
											/>
										</svg>
									</div>
									<p className='lite-gray-color'>{alert?.message}</p>
									{/* <p>
									<strong>Henry Wilson</strong> applied for a job <span className={styles.job_name}>Product Designer</span>
								</p> */}
								</Link>
							)
						})}
					</div>
				)}
			</section>

			{/* recent jobs list */}
			{jobs_applied_recently?.length > 0 && (
				<section className={styles.applied_jobs_wrapper}>
					<h5 className={styles.heading}>Jobs Applied Recently</h5>
					<div className={styles.jobs_card_wrapper}>
						{jobs_applied_recently?.map((item, index) => {
							return item?.job_details !== null && <JobCard data={item?.job_details} key={index} pageType={'dashboard'} />
						})}
					</div>
				</section>
			)}
		</div>
	)
}

export default Dashboard
