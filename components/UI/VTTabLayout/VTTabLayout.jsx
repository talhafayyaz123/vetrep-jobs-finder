'use client'
import React, { useContext } from 'react'
import styles from './VTTabLayout.module.css'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSession } from 'next-auth/react'
import NotAuthorized from '../NotAuthorized/NotAuthorized'
import { GlobalProvider } from '@/context/AppProvider'

const VTTabLayout = ({ children }) => {
	const { userNextStep } = useContext(GlobalProvider)

	const pathname = usePathname()
	const { data: session, status } = useSession()

	return (
		<section className={`${styles.container} ${styles.no_user}`}>
			<div className='sml-sec-container'>
				{session?.user?.id || session?.id ? (
					<div className='inner-sec-p'>
						<div className={`white-bg radius ${styles.tabs_wrapper}`}>
							{/* signup */}
							<div className={styles.tab}>
								<div className={`blue-btn full-radius ${styles.num}`}>1</div>
								<div className={`${styles.tab_heading} blue-color`}>Sign up</div>
								<div className={styles.bars}>
									<div className={`blue-btn radius ${styles.bar}`} />
									<div className={`blue-btn radius ${styles.bar}`} />
									<div className={`blue-btn radius ${styles.bar}`} />
								</div>
							</div>

							{/* About */}
							{userNextStep === 'profile-complete' && pathname !== '/vt/about' ? (
								<Link href='/vt/about'>
									<div className={`${styles.tab} ${pathname === '/vt/about' ? styles.not_hide : undefined}`}>
										<div className={`${pathname !== '/vt/about' ? 'blue-btn' : 'blue-border'} ${pathname !== '/vt/about' ? 'white-color' : 'blue-color'} full-radius semibold-text ${styles.num}`}>2</div>
										<div className={`${styles.tab_heading} blue-color`}>About</div>
										<div className={styles.bars}>
											<div className={`blue-btn radius ${styles.bar}`} />
											<div className={`blue-btn radius ${styles.bar}`} style={{ opacity: pathname !== '/vt/about' || userNextStep == 'profile-complete' ? 1 : 0.5 }} />
											<div className={`blue-btn radius ${styles.bar}`} style={{ opacity: pathname !== '/vt/about' || userNextStep == 'profile-complete' ? 1 : 0.5 }} />
										</div>
									</div>
								</Link>
							) : (
								<div className={`${styles.tab} ${pathname === '/vt/about' ? styles.not_hide : undefined}`}>
									<div className={`${pathname !== '/vt/about' ? 'blue-btn' : 'blue-border'} ${pathname !== '/vt/about' ? 'white-color' : 'blue-color'} full-radius semibold-text ${styles.num}`}>2</div>
									<div className={`${styles.tab_heading} blue-color`}>About</div>
									<div className={styles.bars}>
										<div className={`blue-btn radius ${styles.bar}`} />
										<div className={`blue-btn radius ${styles.bar}`} style={{ opacity: pathname !== '/vt/about' || userNextStep == 'profile-complete' ? 1 : 0.5 }} />
										<div className={`blue-btn radius ${styles.bar}`} style={{ opacity: pathname !== '/vt/about' || userNextStep == 'profile-complete' ? 1 : 0.5 }} />
									</div>
								</div>
							)}

							{/* Contact */}
							{userNextStep === 'profile-complete' && pathname !== '/vt/contact' ? (
								<Link href='/vt/contact'>
									<div className={`${styles.tab}  ${!((pathname !== '/vt/about' && pathname !== '/vt/contact') || (userNextStep === 'profile-complete' && pathname !== '/vt/contact')) ? styles.not_hide : undefined} `}>
										<div
											className={`${(pathname !== '/vt/about' && pathname !== '/vt/contact') || (userNextStep == 'profile-complete' && pathname !== '/vt/contact') ? 'blue-btn' : 'blue-border'} ${
												(pathname !== '/vt/about' && pathname !== '/vt/contact') || (userNextStep == 'profile-complete' && pathname !== '/vt/contact') ? 'white-color' : 'blue-color'
											} full-radius semibold-text ${styles.num}`}
										>
											3
										</div>
										<div className={`${styles.tab_heading} blue-color`}>Contact</div>
										<div className={styles.bars}>
											<div className={`blue-btn radius ${styles.bar}`} style={{ opacity: pathname !== '/vt/about' || userNextStep == 'profile-complete' ? 1 : 0.5 }} />
											<div className={`blue-btn radius ${styles.bar}`} style={{ opacity: (pathname !== '/vt/about' && pathname !== '/vt/contact') || userNextStep == 'profile-complete' ? 1 : 0.5 }} />
											<div className={`blue-btn radius ${styles.bar}`} style={{ opacity: (pathname !== '/vt/about' && pathname !== '/vt/contact') || userNextStep == 'profile-complete' ? 1 : 0.5 }} />
										</div>
									</div>
								</Link>
							) : (
								<div className={`${styles.tab} ${pathname === '/vt/contact' ? styles.not_hide : undefined} `}>
									<div
										className={`${(pathname !== '/vt/about' && pathname !== '/vt/contact') || (userNextStep == 'profile-complete' && pathname !== '/vt/contact') ? 'blue-btn' : 'blue-border'} ${
											(pathname !== '/vt/about' && pathname !== '/vt/contact') || (userNextStep == 'profile-complete' && pathname !== '/vt/contact') ? 'white-color' : 'blue-color'
										} full-radius semibold-text ${styles.num}`}
									>
										3
									</div>
									<div className={`${styles.tab_heading} blue-color`}>Contact</div>
									<div className={styles.bars}>
										<div className={`blue-btn radius ${styles.bar}`} style={{ opacity: pathname !== '/vt/about' || userNextStep == 'profile-complete' ? 1 : 0.5 }} />
										<div className={`blue-btn radius ${styles.bar}`} style={{ opacity: (pathname !== '/vt/about' && pathname !== '/vt/contact') || userNextStep == 'profile-complete' ? 1 : 0.5 }} />
										<div className={`blue-btn radius ${styles.bar}`} style={{ opacity: (pathname !== '/vt/about' && pathname !== '/vt/contact') || userNextStep == 'profile-complete' ? 1 : 0.5 }} />
									</div>
								</div>
							)}

							{/* experience */}
							{userNextStep === 'profile-complete' && pathname !== '/vt/experience' ? (
								<Link href='/vt/experience'>
									<div className={`${styles.tab}  ${!((pathname !== '/vt/about' && pathname !== '/vt/contact' && pathname !== '/vt/experience') || (userNextStep == 'profile-complete' && pathname !== '/vt/experience')) ? styles.not_hide : undefined} `}>
										<div
											className={`${(pathname !== '/vt/about' && pathname !== '/vt/contact' && pathname !== '/vt/experience') || (userNextStep == 'profile-complete' && pathname !== '/vt/experience') ? 'blue-btn' : 'blue-border'} ${
												(pathname !== '/vt/about' && pathname !== '/vt/contact' && pathname !== '/vt/experience') || (userNextStep == 'profile-complete' && pathname !== '/vt/experience') ? 'white-color' : 'blue-color'
											} full-radius semibold-text ${styles.num}`}
										>
											4
										</div>
										<div className={`${styles.tab_heading} blue-color`}>Experience</div>
										<div className={styles.bars}>
											<div className={`blue-btn radius ${styles.bar}`} style={{ opacity: (pathname !== '/vt/about' && pathname !== '/vt/contact') || userNextStep == 'profile-complete' ? 1 : 0.5 }} />
											<div className={`blue-btn radius ${styles.bar}`} style={{ opacity: (pathname !== '/vt/about' && pathname !== '/vt/contact' && pathname !== '/vt/experience') || userNextStep == 'profile-complete' ? 1 : 0.5 }} />
											<div className={`blue-btn radius ${styles.bar}`} style={{ opacity: (pathname !== '/vt/about' && pathname !== '/vt/contact' && pathname !== '/vt/experience') || userNextStep == 'profile-complete' ? 1 : 0.5 }} />
										</div>
									</div>
								</Link>
							) : (
								<div className={`${styles.tab}   ${pathname === '/vt/experience' ? styles.not_hide : undefined}`}>
									<div
										className={`${(pathname !== '/vt/about' && pathname !== '/vt/contact' && pathname !== '/vt/experience') || (userNextStep == 'profile-complete' && pathname !== '/vt/experience') ? 'blue-btn' : 'blue-border'} ${
											(pathname !== '/vt/about' && pathname !== '/vt/contact' && pathname !== '/vt/experience') || (userNextStep == 'profile-complete' && pathname !== '/vt/experience') ? 'white-color' : 'blue-color'
										} full-radius semibold-text ${styles.num}`}
									>
										4
									</div>
									<div className={`${styles.tab_heading} blue-color`}>Experience</div>
									<div className={styles.bars}>
										<div className={`blue-btn radius ${styles.bar}`} style={{ opacity: (pathname !== '/vt/about' && pathname !== '/vt/contact') || userNextStep == 'profile-complete' ? 1 : 0.5 }} />
										<div className={`blue-btn radius ${styles.bar}`} style={{ opacity: (pathname !== '/vt/about' && pathname !== '/vt/contact' && pathname !== '/vt/experience') || userNextStep == 'profile-complete' ? 1 : 0.5 }} />
										<div className={`blue-btn radius ${styles.bar}`} style={{ opacity: (pathname !== '/vt/about' && pathname !== '/vt/contact' && pathname !== '/vt/experience') || userNextStep == 'profile-complete' ? 1 : 0.5 }} />
									</div>
								</div>
							)}

							{/* qualifications */}
							{userNextStep === 'profile-complete' && pathname !== '/vt/qualifications' ? (
								<Link href='/vt/qualifications'>
									<div className={`${styles.tab}  ${!((pathname !== '/vt/about' && pathname !== '/vt/contact' && pathname !== '/vt/experience' && pathname !== '/vt/qualifications') || (userNextStep == 'profile-complete' && pathname !== '/vt/qualifications')) ? styles.not_hide : undefined} `}>
										<div
											className={`${(pathname !== '/vt/about' && pathname !== '/vt/contact' && pathname !== '/vt/experience' && pathname !== '/vt/qualifications') || (userNextStep == 'profile-complete' && pathname !== '/vt/qualifications') ? 'blue-btn' : 'blue-border'} ${
												(pathname !== '/vt/about' && pathname !== '/vt/contact' && pathname !== '/vt/experience' && pathname !== '/vt/qualifications') || (userNextStep == 'profile-complete' && pathname !== '/vt/qualifications') ? 'white-color' : 'blue-color'
											} full-radius semibold-text ${styles.num}`}
										>
											5
										</div>
										<div className={`${styles.tab_heading} blue-color`}>Qualifications</div>
										<div className={styles.bars}>
											<div className={`blue-btn radius ${styles.bar}`} style={{ opacity: (pathname !== '/vt/about' && pathname !== '/vt/contact' && pathname !== '/vt/experience') || (userNextStep == 'profile-complete' && pathname !== '/vt/qualifications') ? 1 : 0.5 }} />
											<div className={`blue-btn radius ${styles.bar}`} style={{ opacity: (pathname !== '/vt/about' && pathname !== '/vt/contact' && pathname !== '/vt/experience' && pathname !== '/vt/qualifications') || userNextStep == 'profile-complete' ? 1 : 0.5 }} />
											<div className={`blue-btn radius ${styles.bar}`} style={{ opacity: (pathname !== '/vt/about' && pathname !== '/vt/contact' && pathname !== '/vt/experience' && pathname !== '/vt/qualifications') || userNextStep == 'profile-complete' ? 1 : 0.5 }} />
										</div>
									</div>
								</Link>
							) : (
								<div className={`${styles.tab} ${pathname === '/vt/qualifications' ? styles.not_hide : undefined}`}>
									<div
										className={`${(pathname !== '/vt/about' && pathname !== '/vt/contact' && pathname !== '/vt/experience' && pathname !== '/vt/qualifications') || (userNextStep == 'profile-complete' && pathname !== '/vt/qualifications') ? 'blue-btn' : 'blue-border'} ${
											(pathname !== '/vt/about' && pathname !== '/vt/contact' && pathname !== '/vt/experience' && pathname !== '/vt/qualifications') || (userNextStep == 'profile-complete' && pathname !== '/vt/qualifications') ? 'white-color' : 'blue-color'
										} full-radius semibold-text ${styles.num}`}
									>
										5
									</div>
									<div className={`${styles.tab_heading} blue-color`}>Qualifications</div>
									<div className={styles.bars}>
										<div className={`blue-btn radius ${styles.bar}`} style={{ opacity: (pathname !== '/vt/about' && pathname !== '/vt/contact' && pathname !== '/vt/experience') || (userNextStep == 'profile-complete' && pathname !== '/vt/qualifications') ? 1 : 0.5 }} />
										<div className={`blue-btn radius ${styles.bar}`} style={{ opacity: (pathname !== '/vt/about' && pathname !== '/vt/contact' && pathname !== '/vt/experience' && pathname !== '/vt/qualifications') || userNextStep == 'profile-complete' ? 1 : 0.5 }} />
										<div className={`blue-btn radius ${styles.bar}`} style={{ opacity: (pathname !== '/vt/about' && pathname !== '/vt/contact' && pathname !== '/vt/experience' && pathname !== '/vt/qualifications') || userNextStep == 'profile-complete' ? 1 : 0.5 }} />
									</div>
								</div>
							)}

							{/* location */}
							{userNextStep === 'profile-complete' && pathname !== '/vt/location' ? (
								<Link href='/vt/location'>
									<div className={`${styles.tab} ${!(userNextStep == 'profile-complete' && pathname !== '/vt/location') ? styles.not_hide : undefined}`}>
										<div
											className={`${(pathname !== '/vt/about' && pathname !== '/vt/contact' && pathname !== '/vt/experience' && pathname !== '/vt/qualifications' && pathname !== '/vt/location') || (userNextStep == 'profile-complete' && pathname !== '/vt/location') ? 'blue-btn' : 'blue-border'} ${
												(pathname !== '/vt/about' && pathname !== '/vt/contact' && pathname !== '/vt/experience' && pathname !== '/vt/qualifications' && pathname !== '/vt/location') || (userNextStep == 'profile-complete' && pathname !== '/vt/location') ? 'white-color' : 'blue-color'
											} full-radius semibold-text ${styles.num}`}
										>
											6
										</div>
										<div className={`${styles.tab_heading} blue-color`}>Location</div>
										<div className={styles.bars}>
											<div
												className={`blue-btn radius ${styles.bar}`}
												style={{ opacity: (pathname !== '/vt/about' && pathname !== '/vt/contact' && pathname !== '/vt/experience' && pathname !== '/vt/qualifications') || (userNextStep == 'profile-complete' && pathname !== '/vt/location') ? 1 : 0.5 }}
											/>
											<div
												className={`blue-btn radius ${styles.bar}`}
												style={{
													opacity: (pathname !== '/vt/about' && pathname !== '/vt/contact' && pathname !== '/vt/experience' && pathname !== '/vt/qualifications' && pathname !== '/vt/location') || userNextStep == 'profile-complete' ? 1 : 0.5
												}}
											/>
											<div
												className={`blue-btn radius ${styles.bar}`}
												style={{
													opacity: (pathname !== '/vt/about' && pathname !== '/vt/contact' && pathname !== '/vt/experience' && pathname !== '/vt/qualifications' && pathname !== '/vt/location') || userNextStep == 'profile-complete' ? 1 : 0.5
												}}
											/>
										</div>
									</div>
								</Link>
							) : (
								<div className={`${styles.tab} ${pathname === '/vt/location' ? styles.not_hide : undefined}`}>
									<div
										className={`${(pathname !== '/vt/about' && pathname !== '/vt/contact' && pathname !== '/vt/experience' && pathname !== '/vt/qualifications' && pathname !== '/vt/location') || (userNextStep == 'profile-complete' && pathname !== '/vt/location') ? 'blue-btn' : 'blue-border'} ${
											(pathname !== '/vt/about' && pathname !== '/vt/contact' && pathname !== '/vt/experience' && pathname !== '/vt/qualifications' && pathname !== '/vt/location') || (userNextStep == 'profile-complete' && pathname !== '/vt/location') ? 'white-color' : 'blue-color'
										} full-radius semibold-text ${styles.num}`}
									>
										6
									</div>
									<div className={`${styles.tab_heading} blue-color`}>Location</div>
									<div className={styles.bars}>
										<div className={`blue-btn radius ${styles.bar}`} style={{ opacity: (pathname !== '/vt/about' && pathname !== '/vt/contact' && pathname !== '/vt/experience' && pathname !== '/vt/qualifications') || (userNextStep == 'profile-complete' && pathname !== '/vt/location') ? 1 : 0.5 }} />
										<div
											className={`blue-btn radius ${styles.bar}`}
											style={{
												opacity: (pathname !== '/vt/about' && pathname !== '/vt/contact' && pathname !== '/vt/experience' && pathname !== '/vt/qualifications' && pathname !== '/vt/location') || userNextStep == 'profile-complete' ? 1 : 0.5
											}}
										/>
										<div
											className={`blue-btn radius ${styles.bar}`}
											style={{
												opacity: (pathname !== '/vt/about' && pathname !== '/vt/contact' && pathname !== '/vt/experience' && pathname !== '/vt/qualifications' && pathname !== '/vt/location') || userNextStep == 'profile-complete' ? 1 : 0.5
											}}
										/>
									</div>
								</div>
							)}
						</div>

						{/* children */}
						<div className={`white-bg radius inner-sec-p ${styles.wrapper}`}>
							<div className={styles.form}>{children}</div>
						</div>
					</div>
				) : (
					status !== 'loading' && <NotAuthorized className={styles.no_access} heading={`Login is required to access this page`} />
				)}
			</div>
		</section>
	)
}

export default VTTabLayout
