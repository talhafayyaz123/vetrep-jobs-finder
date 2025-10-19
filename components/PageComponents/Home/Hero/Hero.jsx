'use client'
// import { useRouter } from 'next/navigation' // Import `useRouter` from 'next/navigation' in the App Router
import { useRef, useState } from 'react'
import styles from './Hero.module.css'
import heroImg from '@/public/hero-img.png'
import Link from 'next/link'
import Image from 'next/image'
import Modal from '@/components/UI/Modal/Modal'
import CvModal from './CvModal/CvModal'
import { imgApiUrl } from '@/utils/config'
import SvgImages from '@/components/UI/SvgImages/SvgImages'

const Hero = ({ data, popularSrh }) => {
	const [searchValue, setSearchValue] = useState('')
	const [locationValue, setlocationValue] = useState('')
	const [modal, setmodal] = useState(false)
	const inputRef = useRef(null)
	const locationRef = useRef(null)
	const [ImageSrc, setImageSrc] = useState()
	return (
		<>
			<Modal modal={modal} setmodal={setmodal}>
				{modal && <CvModal setmodal={setmodal} />}
			</Modal>

			<section className={`${styles.hero_banner} lite-blue-gradient`}>
				<div className={`${styles.hero_main_wrapper} sec-container`}>
					{/* content */}
					<div className={`${styles.hero_content} inner-sec-p`}>
						<div dangerouslySetInnerHTML={{ __html: data?.heading }} />
						<p className={styles.hero_p}>Flexible Sales Solutions For Veterinary Innovations​</p>

						{/* <form> */}

						<div className={` ${styles.hero_search_wrapper} sml-shadow`}>
							<div className={styles.search_input_wrapper}>
								<input type='search' placeholder='Job title, keywords, or company' ref={inputRef} value={searchValue} maxLength={40} onChange={(e) => setSearchValue(e.target.value)} />
								<svg width={20} height={20} viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'>
									<path
										fillRule='evenodd'
										clipRule='evenodd'
										d='M3.12198 11.7582C0.737174 9.37343 0.737174 5.5069 3.12198 3.1221C5.50678 0.737296 9.3733 0.737296 11.7581 3.1221C13.9379 5.30193 14.1253 8.71974 12.3202 11.1124L14.7296 13.5218C15.3581 14.1503 14.4155 15.093 13.787 14.4648L13.7868 14.465L11.4059 12.0842C9.00669 14.1376 5.39267 14.0289 3.12198 11.7582ZM10.8153 4.06524C8.95119 2.20113 5.92888 2.20113 4.06478 4.06524C2.20068 5.92934 2.20068 8.95165 4.06478 10.8158C5.92888 12.6799 8.95119 12.6799 10.8153 10.8158C12.6794 8.95165 12.6794 5.92934 10.8153 4.06524Z'
										fill='#92929D'
									/>
								</svg>
							</div>
							<div className={styles.input_seperater}></div>
							<div className={styles.location_input_wrapper}>
								<input type='search' placeholder='City or postcode' ref={locationRef} value={locationValue} maxLength={30} onChange={(e) => setlocationValue(e.target.value)} />
								<svg width={15} height={18} viewBox='0 0 12 15' fill='none' xmlns='http://www.w3.org/2000/svg'>
									<path
										fillRule='evenodd'
										clipRule='evenodd'
										d='M0 6.24687C0 2.97854 2.68871 0.333496 6 0.333496C9.31129 0.333496 12 2.97854 12 6.24687C12 7.86126 11.3396 9.37328 10.1967 10.473L6.46756 14.142C6.20812 14.3973 5.79192 14.3973 5.53247 14.1421L1.79823 10.4685C0.656294 9.36409 0 7.85628 0 6.24687ZM9.26688 9.51777C10.1571 8.66112 10.6667 7.49442 10.6667 6.2472C10.6667 3.72018 8.57976 1.66716 6.00001 1.66716C3.42026 1.66716 1.33334 3.72018 1.33334 6.2472C1.33334 7.49059 1.83977 8.65409 2.72923 9.51432L5.99998 12.732L9.26688 9.51777ZM6.00001 9.00049C7.47277 9.00049 8.66668 7.80659 8.66668 6.33383C8.66668 4.86107 7.47277 3.66716 6.00001 3.66716C4.52725 3.66716 3.33334 4.86107 3.33334 6.33383C3.33334 7.80659 4.52725 9.00049 6.00001 9.00049ZM6.00001 7.66716C5.26363 7.66716 4.66668 7.07021 4.66668 6.33383C4.66668 5.59745 5.26363 5.00049 6.00001 5.00049C6.73639 5.00049 7.33334 5.59745 7.33334 6.33383C7.33334 7.07021 6.73639 7.66716 6.00001 7.66716Z'
										fill='#92929D'
									/>
								</svg>
							</div>
							<Link href={`/vet-rep-jobs?search=${searchValue}&location=${locationValue}`} className={styles.search_button_wrapper}>
								<button className='blue-btn'>Find Jobs</button>
							</Link>
						</div>
						{/* </form> */}

						{/* popular searches */}
						{popularSrh?.length > 0 && (
							<div className={styles.rltv_srch_text}>
								<span className={styles.p_search}>Popular Searches: </span>
								<div>
									{popularSrh?.map((search, i) => {
										return (
											<Link href={`/vet-rep-jobs?search=${search}`} key={i} className='transition'>
												{search}
												{popularSrh?.length > 0 && i < popularSrh?.length - 1 ? <span className={styles.comma}>,</span> : ''}
											</Link>
										)
									})}
								</div>
							</div>
						)}

						{/* recent jobs */}

						<div className={`sec-mt ${styles.bottom_text}`}>
							{data?.recent_jobs?.length > 0 && (
								<div className={styles.multi_images}>
									<span className={styles.p_search}>
										{/* {data?.recent_jobs?.length} */}
										Recent job{data?.recent_jobs?.length > 1 && 's'}
									</span>

									<div className={styles.multi_images_wrapper}>
										{data?.recent_jobs?.slice(0, 4)?.map((job, index) => {
											return (
												<Link key={job?.id} href={`/vet-rep-jobs/${job?.slug}`} className='transition'>
													{/* {job?.vendor?.logo !== null ? (
														<Image src={`${imgApiUrl.vendor.logo}/${job?.vendor?.logo}`} alt={job?.title} width={55} height={55} priority={true} />
													) : (
														<svg xmlns='http://www.w3.org/2000/svg' width={55} fill='none' viewBox='0 0 24 24' strokeWidth={0.5} stroke='var(--gray-border)' className={`${styles.write_img} gray-border full-radius`}>
															<path strokeLinecap='round' strokeLinejoin='round' d='M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z' />
														</svg>
													)} */}
													<SvgImages ind={index} bUrl={imgApiUrl.vendor.logo} logo={job?.vendor?.logo} name={job?.title} width={55} height={55}>
														<svg xmlns='http://www.w3.org/2000/svg' width={55} fill='none' viewBox='0 0 24 24' strokeWidth={0.5} stroke='var(--gray-border)' className={`${styles.write_img} gray-border full-radius`}>
															<path strokeLinecap='round' strokeLinejoin='round' d='M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z' />
														</svg>
													</SvgImages>
												</Link>
											)
										})}
									</div>
								</div>
							)}
							{/* <button className={`left-svg sml-shadow ${styles.upload_cv}`} onClick={() => setmodal(true)}>
								<svg xmlns='http://www.w3.org/2000/svg' width={20} fill='none' viewBox='0 0 24 24' strokeWidth='1.5' stroke='currentColor'>
									<path strokeLinecap='round' strokeLinejoin='round' d='M9 8.25H7.5a2.25 2.25 0 0 0-2.25 2.25v9a2.25 2.25 0 0 0 2.25 2.25h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25H15m0-3-3-3m0 0-3 3m3-3V15' />
								</svg>
								Upload your CV
							</button> */}
						</div>
					</div>

					{/* img */}
					<div className={styles.hero_img}>
						<Image src={heroImg} alt='hero image' fill sizes='(max-width: 1100px) 100vw, 50vw' priority={true} />
					</div>
				</div>
			</section>
		</>
	)
}

export default Hero
