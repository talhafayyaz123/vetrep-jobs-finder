'use client'
import Link from 'next/link'
import React, { useContext } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import styles from './DashboardLinks.module.css'
// import { CircularProgressbar, buildStyles } from 'react-circular-progressbar'
import 'react-circular-progressbar/dist/styles.css'
import { GlobalProvider } from '@/context/AppProvider'
import { signOut } from 'next-auth/react'
import { lockScroll } from '@/utils/scrollLock'
import Cookies from 'js-cookie'

const DashboardLinks = ({ setmodal, type, setshowProfileMenu }) => {
	const { setloginUser, setactiveProvider, setredirectedToJobProfilePages } = useContext(GlobalProvider)
	const pathname = usePathname()
	const router = useRouter()
	const percentage = 66

	return (
		<>
			<div className={type == 'menuLinks' ? styles.dasboard_menuLinks : styles.dasboard_sidebar}>
				<div className={styles.links_wrapper}>
					{pathname !== `/dashboard` ? (
						<Link href={`/dashboard`} onClick={type === 'menuLinks' ? () => setshowProfileMenu(false) : undefined} className={`${styles.link_wrapper} gray-color ${pathname === `/dashboard` ? styles.active_link : undefined}`}>
							<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--gray-icon)'>
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									d='m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25'
								/>
							</svg>

							<div>Dashboard</div>
						</Link>
					) : (
						<a className={`${styles.link_wrapper} gray-color ${pathname === `/dashboard` ? styles.active_link : undefined}`}>
							<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--gray-icon)'>
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									d='m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25'
								/>
							</svg>

							<div>Dashboard</div>
						</a>
					)}

					<Link href={`/vt/about`} onClick={type === 'menuLinks' ? () => setshowProfileMenu(false) : undefined} className={`${styles.link_wrapper} gray-color`}>
						<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth='1.5' stroke='var(--gray-icon)'>
							<path strokeLinecap='round' strokeLinejoin='round' d='M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z' />
						</svg>
						<div>Profile</div>
					</Link>

					{pathname !== `/dashboard/applied-jobs` ? (
						<Link href={`/dashboard/applied-jobs`} onClick={type === 'menuLinks' ? () => setshowProfileMenu(false) : undefined} className={`${styles.link_wrapper} gray-color  ${pathname?.includes('applied-jobs') ? styles.active_link : undefined}`}>
							<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--gray-icon)' className='size-6'>
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									d='M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0M12 12.75h.008v.008H12v-.008Z'
								/>
							</svg>

							<div>Applied Jobs</div>
						</Link>
					) : (
						<a className={`${styles.link_wrapper} gray-color ${pathname?.includes('applied-jobs') ? styles.active_link : undefined}`}>
							<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--gray-icon)' className='size-6'>
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									d='M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0M12 12.75h.008v.008H12v-.008Z'
								/>
							</svg>

							<div>Applied Jobs</div>
						</a>
					)}
					{pathname !== `/dashboard/notification` ? (
						<Link href={`/dashboard/notification`} onClick={type === 'menuLinks' ? () => setshowProfileMenu(false) : undefined} className={`${styles.link_wrapper} gray-color  ${pathname?.includes('notification') ? styles.active_link : undefined}`}>
							<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='var(--gray-icon)'>
								<path d='M5.85 3.5a.75.75 0 0 0-1.117-1 9.719 9.719 0 0 0-2.348 4.876.75.75 0 0 0 1.479.248A8.219 8.219 0 0 1 5.85 3.5ZM19.267 2.5a.75.75 0 1 0-1.118 1 8.22 8.22 0 0 1 1.987 4.124.75.75 0 0 0 1.48-.248A9.72 9.72 0 0 0 19.266 2.5Z' />
								<path
									fillRule='evenodd'
									d='M12 2.25A6.75 6.75 0 0 0 5.25 9v.75a8.217 8.217 0 0 1-2.119 5.52.75.75 0 0 0 .298 1.206c1.544.57 3.16.99 4.831 1.243a3.75 3.75 0 1 0 7.48 0 24.583 24.583 0 0 0 4.83-1.244.75.75 0 0 0 .298-1.205 8.217 8.217 0 0 1-2.118-5.52V9A6.75 6.75 0 0 0 12 2.25ZM9.75 18c0-.034 0-.067.002-.1a25.05 25.05 0 0 0 4.496 0l.002.1a2.25 2.25 0 1 1-4.5 0Z'
									clipRule='evenodd'
								/>
							</svg>

							<div>Notifications</div>
						</Link>
					) : (
						<a className={`${styles.link_wrapper} gray-color ${pathname?.includes('notification') ? styles.active_link : undefined}`}>
							<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='var(--gray-icon)'>
								<path d='M5.85 3.5a.75.75 0 0 0-1.117-1 9.719 9.719 0 0 0-2.348 4.876.75.75 0 0 0 1.479.248A8.219 8.219 0 0 1 5.85 3.5ZM19.267 2.5a.75.75 0 1 0-1.118 1 8.22 8.22 0 0 1 1.987 4.124.75.75 0 0 0 1.48-.248A9.72 9.72 0 0 0 19.266 2.5Z' />
								<path
									fillRule='evenodd'
									d='M12 2.25A6.75 6.75 0 0 0 5.25 9v.75a8.217 8.217 0 0 1-2.119 5.52.75.75 0 0 0 .298 1.206c1.544.57 3.16.99 4.831 1.243a3.75 3.75 0 1 0 7.48 0 24.583 24.583 0 0 0 4.83-1.244.75.75 0 0 0 .298-1.205 8.217 8.217 0 0 1-2.118-5.52V9A6.75 6.75 0 0 0 12 2.25ZM9.75 18c0-.034 0-.067.002-.1a25.05 25.05 0 0 0 4.496 0l.002.1a2.25 2.25 0 1 1-4.5 0Z'
									clipRule='evenodd'
								/>
							</svg>

							<div>Notifications</div>
						</a>
					)}
					{pathname !== `/dashboard/job-alerts` ? (
						<Link href={`/dashboard/job-alerts`} onClick={type === 'menuLinks' ? () => setshowProfileMenu(false) : undefined} className={`${styles.link_wrapper} gray-color  ${pathname?.includes('job-alerts') ? styles.active_link : undefined}`}>
							<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--gray-icon)'>
								<path strokeLinecap='round' strokeLinejoin='round' d='M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0' />
							</svg>

							<div>Job Alerts</div>
						</Link>
					) : (
						<a className={`${styles.link_wrapper} gray-color ${pathname?.includes('job-alerts') ? styles.active_link : undefined}`}>
							<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='currentColor'>
								<path strokeLinecap='round' strokeLinejoin='round' d='M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0' />
							</svg>

							<div>Job Alerts</div>
						</a>
					)}

					{pathname !== `/dashboard/shortlisted-jobs` ? (
						<Link href={`/dashboard/shortlisted-jobs`} onClick={type === 'menuLinks' ? () => setshowProfileMenu(false) : undefined} className={`${styles.link_wrapper} gray-color  ${pathname?.includes('shortlisted-jobs') ? styles.active_link : undefined}`}>
							<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth='1.5' stroke='var(--gray-icon)'>
								<path strokeLinecap='round' strokeLinejoin='round' d='M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z' />
							</svg>

							<div>Shortlisted Jobs</div>
						</Link>
					) : (
						<a className={`${styles.link_wrapper} gray-color ${pathname?.includes('shortlisted-jobs') ? styles.active_link : undefined}`}>
							<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth='1.5' stroke='var(--gray-icon)'>
								<path strokeLinecap='round' strokeLinejoin='round' d='M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z' />
							</svg>

							<div>Shortlisted Jobs</div>
						</a>
					)}

					{pathname !== `/dashboard/following` ? (
						<Link href={`/dashboard/following`} onClick={type === 'menuLinks' ? () => setshowProfileMenu(false) : undefined} className={`${styles.link_wrapper} gray-color  ${pathname?.includes('following') ? styles.active_link : undefined}`}>
							<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--gray-icon)'>
								<path strokeLinecap='round' strokeLinejoin='round' d='M18 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0ZM3 19.235v-.11a6.375 6.375 0 0 1 12.75 0v.109A12.318 12.318 0 0 1 9.374 21c-2.331 0-4.512-.645-6.374-1.766Z' />
							</svg>

							<div>Following</div>
						</Link>
					) : (
						<a className={`${styles.link_wrapper} gray-color ${pathname?.includes('following') ? styles.active_link : undefined}`}>
							<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--gray-icon)'>
								<path strokeLinecap='round' strokeLinejoin='round' d='M18 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0ZM3 19.235v-.11a6.375 6.375 0 0 1 12.75 0v.109A12.318 12.318 0 0 1 9.374 21c-2.331 0-4.512-.645-6.374-1.766Z' />
							</svg>

							<div>Following</div>
						</a>
					)}

					{pathname !== `/dashboard/message` ? (
						<Link href={`/dashboard/message`} onClick={type === 'menuLinks' ? () => setshowProfileMenu(false) : undefined} className={`${styles.link_wrapper} gray-color  ${pathname?.includes('message') ? styles.active_link : undefined}`}>
							<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth='1.5' stroke='var(--gray-icon)'>
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									d='M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75'
								/>
							</svg>

							<div>Message</div>
						</Link>
					) : (
						<a className={`${styles.link_wrapper} gray-color ${pathname?.includes('message') ? styles.active_link : undefined}`}>
							<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth='1.5' stroke='var(--gray-icon)'>
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									d='M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75'
								/>
							</svg>

							<div>Message</div>
						</a>
					)}

					{pathname !== `/dashboard/interviews` ? (
						<Link href={`/dashboard/interviews`} onClick={type === 'menuLinks' ? () => setshowProfileMenu(false) : undefined} className={`${styles.link_wrapper} gray-color  ${pathname?.includes('interviews') ? styles.active_link : undefined}`}>
							<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--gray-icon)'>
								<path strokeLinecap='round' strokeLinejoin='round' d='m6.75 7.5 3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0 0 21 18V6a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 6v12a2.25 2.25 0 0 0 2.25 2.25Z' />
							</svg>

							<div>Interviews</div>
						</Link>
					) : (
						<a className={`${styles.link_wrapper} gray-color ${pathname?.includes('interviews') ? styles.active_link : undefined}`}>
							<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--gray-icon)'>
								<path strokeLinecap='round' strokeLinejoin='round' d='m6.75 7.5 3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0 0 21 18V6a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 6v12a2.25 2.25 0 0 0 2.25 2.25Z' />
							</svg>

							<div>Interviews</div>
						</a>
					)}

					{pathname !== `/dashboard/changepassword` ? (
						<Link href={`/dashboard/changepassword`} onClick={type === 'menuLinks' ? () => setshowProfileMenu(false) : undefined} className={`${styles.link_wrapper} gray-color  ${pathname?.includes('changepassword') ? styles.active_link : undefined}`}>
							<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth='1.5' stroke='var(--gray-icon)'>
								<path strokeLinecap='round' strokeLinejoin='round' d='M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z' />
							</svg>

							<div>Change Password</div>
						</Link>
					) : (
						<a className={`${styles.link_wrapper} gray-color ${pathname?.includes('changepassword') ? styles.active_link : undefined}`}>
							<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth='1.5' stroke='var(--gray-icon)'>
								<path strokeLinecap='round' strokeLinejoin='round' d='M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z' />
							</svg>

							<div>Change Password</div>
						</a>
					)}

					{/* sign out */}
					<a
						onClick={() => {
							type === 'menuLinks' && setshowProfileMenu(false)
							signOut({ redirect: false })
							setloginUser({})
							setactiveProvider(null)
							setredirectedToJobProfilePages(false)
							;(pathname?.includes('dashboard') || pathname === '/vt/about' || pathname === '/vt/contact' || pathname === '/vt/experience' || pathname === '/vt/qualifications' || pathname === '/vt/location' || pathname === '/email-verified') && router?.push('/')
							Cookies.remove('userID')
						}}
						className={`${styles.link_wrapper} gray-color`}
					>
						<svg viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'>
							<path d='M12 20C7.58172 20 4 16.4183 4 12C4 7.58172 7.58172 4 12 4' stroke='var(--gray-icon)' strokeWidth='1.5' strokeLinecap='round' />
							<path d='M10 12H20M20 12L17 9M20 12L17 15' stroke='var(--gray-icon)' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
						</svg>
						Sign Out
					</a>

					<a
						onClick={() => {
							setmodal(true)
							lockScroll()
							type === 'menuLinks' && setshowProfileMenu(false)
						}}
						className={`${styles.link_wrapper} gray-color ${styles.delete_acc}`}
					>
						<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--red)'>
							<path
								strokeLinecap='round'
								strokeLinejoin='round'
								d='m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0'
							/>
						</svg>

						<div className='red-color'>Delete Account</div>
					</a>
					{/* <div className={`${styles.progress_bar} inner-sec-mt`}>
						<h5 className='inner-sec-mb'>Profile Completed </h5>
						<CircularProgressbar
							value={percentage}
							text={`${percentage}%`}
							background
							backgroundPadding={6}
							styles={buildStyles({
								backgroundColor: 'var(--blue-color)',
								textColor: 'var(--white)',
								pathColor: 'var(--white)',
								trailColor: 'transparent'
							})}
						/>
					</div> */}
				</div>
			</div>
		</>
	)
}

export default DashboardLinks
