'use client'
import React, { useContext } from 'react'
import Link from 'next/link'
import styles from './JobCard.module.css'
import { imgApiUrl } from '@/utils/config'
import WishlistIcon from '../WishlistIcon/WishlistIcon'
import { GlobalProvider } from '@/context/AppProvider'
import SvgImages from '../SvgImages/SvgImages'

const JobCard = ({ pageType, data, currentData, setcurrentData, className }) => {
	const { id, title, location, vendor, slug, asap, shift, type, created_time, job_categories, job_types, salary, salary_type, yearly_salary } = data
	const { loginUser } = useContext(GlobalProvider)
	// console.log('data values', data)
	return (
		<>
			<div className={`${styles.job_card_wrapper} ${className}`}>
				{pageType !== 'jobDetail' ? (
					<>
						<Link href={`/vet-rep-jobs/${slug}`} className={`${styles.featured_card} transition`}>
							<div className={styles.f_logo}>
								{/* {vendor?.logo !== null ? (
									<Image src={`${imgApiUrl?.vendor?.logo}/${vendor?.logo}`} alt={vendor?.name} width={50} height={50} />
								) : (
									<svg xmlns='http://www.w3.org/2000/svg' width={50} fill='none' viewBox='0 0 24 24' strokeWidth={0.5} stroke='var(--gray-border)' className={`${styles.write_img} gray-border full-radius`}>
										<path strokeLinecap='round' strokeLinejoin='round' d='M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z' />
									</svg>
								)} */}
								<SvgImages bUrl={imgApiUrl.vendor.logo} logo={vendor?.logo} name={vendor?.name} width={50} height={50}>
									<svg xmlns='http://www.w3.org/2000/svg' width={50} fill='none' viewBox='0 0 24 24' strokeWidth={0.5} stroke='var(--gray-border)' className={`${styles.write_img} gray-border full-radius`}>
										<path strokeLinecap='round' strokeLinejoin='round' d='M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z' />
									</svg>
								</SvgImages>
							</div>

							<div className={styles.f_job_content}>
								<h5>{title}</h5>

								<div className={styles.location_wrapper}>
									{vendor?.name && (
										<div className={styles.type}>
											<svg xmlns='http://www.w3.org/2000/svg' width={20} fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='currentColor' className='size-6'>
												<path
													strokeLinecap='round'
													strokeLinejoin='round'
													d='M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.800-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.800-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0M12 12.75h.008v.008H12v-.008Z'
												/>
											</svg>

											<span>{vendor?.name}</span>
										</div>
									)}

									{location && (
										<div className={styles.lctn}>
											<svg xmlns='http://www.w3.org/2000/svg' width={20} fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='currentColor' className='size-6'>
												<path strokeLinecap='round' strokeLinejoin='round' d='M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z' />
												<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z' />
											</svg>

											<span>{location}</span>
										</div>
									)}

									{created_time && (
										<div className={styles.lctn}>
											<svg xmlns='http://www.w3.org/2000/svg' width={20} fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='currentColor' className='size-6'>
												<path strokeLinecap='round' strokeLinejoin='round' d='M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z' />
											</svg>

											<span>{created_time}</span>
										</div>
									)}
									{salary && (
										<div className={styles.lctn}>
											<svg xmlns='http://www.w3.org/2000/svg' width={20} fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='currentColor' className='size-6'>
												<path
													strokeLinecap='round'
													strokeLinejoin='round'
													d='M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z'
												/>
											</svg>
											<span>{`$${salary} ${salary_type == 7 ? 'Per hour' : salary_type == 8 ? 'Weekly' : 'Monthly'} `}</span>
											{/* ($${yearly_salary} Per year) */}
										</div>
									)}
								</div>

								<div className={styles.spec_wrapper}>
									{type !== null && type !== undefined && type !== '' && <span className={` ${styles.freelancer} blue-color`}>{type}</span>}
									{asap && <span className={` ${styles.urgent} dark-orange-color`}>Urgent</span>}

									{shift !== null && shift !== undefined && shift !== '' && <span className={` ${styles.private} green-color`}>{shift}</span>}
								</div>
							</div>
						</Link>
						{/* wishlist icon */}
						{loginUser?.id && (
							<div
								className={styles.f_bokmrk}
								onClick={(e) => {
									e.stopPropagation()
								}}
							>
								<WishlistIcon id={id} currentData={currentData} setcurrentData={setcurrentData} pageType={pageType} />
							</div>
						)}
					</>
				) : (
					<div className={styles.job_detail_card}>
						<div className={styles.f_job_content}>
							<h4>{title}</h4>

							<div className={styles.location_wrapper}>
								{vendor?.name && (
									<div className={styles.type}>
										<svg xmlns='http://www.w3.org/2000/svg' width={20} fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='currentColor' className='size-6'>
											<path
												strokeLinecap='round'
												strokeLinejoin='round'
												d='M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.800-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.800-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0M12 12.75h.008v.008H12v-.008Z'
											/>
										</svg>

										<span>{vendor?.name}</span>
									</div>
								)}

								{location && (
									<div className={styles.lctn}>
										<svg xmlns='http://www.w3.org/2000/svg' width={20} fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='currentColor' className='size-6'>
											<path strokeLinecap='round' strokeLinejoin='round' d='M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z' />
											<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z' />
										</svg>

										<span>{location}</span>
									</div>
								)}

								{created_time && (
									<div className={styles.lctn}>
										<svg xmlns='http://www.w3.org/2000/svg' width={20} fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='currentColor' className='size-6'>
											<path strokeLinecap='round' strokeLinejoin='round' d='M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z' />
										</svg>

										<span>{created_time}</span>
									</div>
								)}
							</div>

							{(job_types?.length > 0 || asap || shift !== null) && (
								<div className={styles.spec_wrapper}>
									<h5>Job Type:</h5>
									<div className={styles.spec_inner_wrapper}>
										{job_types?.length > 0 &&
											job_types?.map((types, i) => {
												return (
													<span key={i} className={` ${styles.freelancer} blue-color`}>
														{types?.name}
													</span>
												)
											})}
										{asap && <span className={` ${styles.urgent} dark-orange-color`}>Urgent</span>}

										{shift !== null && shift !== undefined && shift !== '' && <span className={` ${styles.private} green-color`}>{shift}</span>}
									</div>
								</div>
							)}

							{job_categories?.length > 0 && (
								<div className={styles.job_categories_wrapper}>
									<h5>Job Categor{job_categories?.length > 1 ? 'ies' : 'y'}:</h5>
									<div className={styles.categories_inner_wrapper}>
										{job_categories?.map((category) => {
											const { id, name } = category
											return (
												<div key={id} className={`${styles.categories} lite-gray-color`}>
													<span>{name}</span>
													<span className={styles.category_comma}>,</span>
												</div>
											)
										})}
									</div>
								</div>
							)}
						</div>
					</div>
				)}
			</div>
		</>
	)
}

export default JobCard
