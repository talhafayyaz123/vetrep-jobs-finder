import React from 'react'
import styles from './FeaturedStates.module.css'
import Image from 'next/image'
import Link from 'next/link'
import HeadingWithBtn from '@/components/UI/HeadingWithBtn/HeadingWithBtn'

const FeaturedStates = ({ states }) => {
	console.log('states length', states.length)

	return (
		<section className='sec-container'>
			<div className='sec-m'>
				<HeadingWithBtn h_text='Featured States' p_text={`Explore top opportunities across the nation's key regions`} className={styles.heading_wrapper} hrf='/all-states' />
				{states?.length > 3 ? (
					<div className={`inner-sec-mt ${styles.gallery_wrapper}`}>
						<div className={styles.first_col}>
							<div className={styles.overlay}>
								{states?.slice(0, 1)?.map((state, i) => {
									return (
										<div key={i} className={styles.card}>
											<Image src={state?.image} alt={state?.name} fill sizes='(max-width: 800px) 100vw, (max-width: 1100px) 50vw,33vw' />
											<Link href={`/all-states/${state?.slug}`} className={styles.img_text_wrapper}>
												<div className={styles.img_text}>
													<h5 className=''>{state?.name}</h5>
													{state?.jobs_count > 0 && (
														<span className=''>
															{state?.jobs_count} job{state?.jobs_count > 1 && 's'}
														</span>
													)}
												</div>
											</Link>
										</div>
									)
								})}
							</div>
						</div>

						<div className={styles.second_col}>
							<div className={styles.second_img}>
								<div className={styles.overlay}>
									{states?.slice(1, 2)?.map((state, i) => {
										return (
											<div key={i} className={styles.card}>
												<Image src={state?.image} alt={state?.name} fill sizes='(max-width: 800px) 100vw, (max-width: 1100px) 50vw,33vw' />
												<Link href={`/all-states/${state?.slug}`} className={styles.img_text_wrapper}>
													<div className={styles.img_text}>
														<h5 className=''>{state?.name}</h5>
														{state?.jobs_count > 0 && (
															<span className=''>
																{state?.jobs_count} job{state?.jobs_count > 1 && 's'}
															</span>
														)}
													</div>
												</Link>
											</div>
										)
									})}
								</div>
							</div>

							<div className={styles.third_img}>
								<div className={styles.overlay}>
									{states?.slice(2, 3)?.map((state, i) => {
										return (
											<div key={i} className={styles.card}>
												<Image src={state?.image} alt={state?.name} fill sizes='(max-width: 800px) 100vw, (max-width: 1100px) 50vw,33vw' />
												<Link href={`/all-states/${state?.slug}`} className={styles.img_text_wrapper}>
													<div className={styles.img_text}>
														<h5 className=''>{state?.name}</h5>
														{state?.jobs_count > 0 && (
															<span className=''>
																{state?.jobs_count} job{state?.jobs_count > 1 && 's'}
															</span>
														)}
													</div>
												</Link>
											</div>
										)
									})}
								</div>
							</div>
						</div>
						{states?.length === 4 ? (
							<div className={`${styles.first_col} ${styles.col_four}`}>
								<div className={styles.overlay}>
									{states?.slice(3, 4)?.map((state, i) => {
										return (
											<div key={i} className={styles.card}>
												<Image src={state?.image} alt={state?.name} fill sizes='(max-width: 800px) 100vw, (max-width: 1100px) 50vw,33vw' />
												<Link href={`/all-states/${state?.slug}`} className={styles.img_text_wrapper}>
													<div className={styles.img_text}>
														<h5 className=''>{state?.name}</h5>
														{state?.jobs_count > 0 && (
															<span className=''>
																{state?.jobs_count} job{state?.jobs_count > 1 && 's'}
															</span>
														)}
													</div>
												</Link>
											</div>
										)
									})}
								</div>
							</div>
						) : (
							<div className={styles.third_col}>
								<div className={styles.fourth_img}>
									<div className={styles.overlay}>
										{states?.slice(3, 4)?.map((state, i) => {
											return (
												<div key={i} className={styles.card}>
													<Image src={state?.image} alt={state?.name} fill sizes='(max-width: 800px) 100vw, (max-width: 1100px) 50vw,33vw' />
													<Link href={`/all-states/${state?.slug}`} className={styles.img_text_wrapper}>
														<div className={styles.img_text}>
															<h5 className=''>{state?.name}</h5>
															{state?.jobs_count > 0 && (
																<span className=''>
																	{state?.jobs_count} job{state?.jobs_count > 1 && 's'}
																</span>
															)}
														</div>
													</Link>
												</div>
											)
										})}
									</div>
								</div>

								<div className={styles.fiveth_img}>
									<div className={styles.overlay}>
										{states?.slice(4, 5)?.map((state, i) => {
											return (
												<div key={i} className={styles.card}>
													<Image src={state?.image} alt={state?.name} fill sizes='(max-width: 800px) 100vw, (max-width: 1100px) 50vw,33vw' />
													<Link href={`/all-states/${state?.slug}`} className={styles.img_text_wrapper}>
														<div className={styles.img_text}>
															<h5 className=''>{state?.name}</h5>
															{state?.jobs_count > 0 && (
																<span className=''>
																	{state?.jobs_count} job{state?.jobs_count > 1 && 's'}
																</span>
															)}
														</div>
													</Link>
												</div>
											)
										})}
									</div>
								</div>
							</div>
						)}
					</div>
				) : (
					<div className={styles.state_wrapper_grid}>
						{states?.map((state, index) => {
							return (
								<div className={`${styles.first_col_grid} `} key={index}>
									<div className={styles.overlay_grid}>
										<Image priority={index === 0} className='transition' src={state?.image} alt={state?.name} fill sizes='(max-width: 800px) 100vw, (max-width: 1100px) 50vw,33vw' />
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
						})}
					</div>
				)}
			</div>
		</section>
	)
}

export default FeaturedStates
