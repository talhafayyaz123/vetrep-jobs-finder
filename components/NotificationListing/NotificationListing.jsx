import React from 'react'
import styles from './NotificationListing.module.css'
import Link from 'next/link'
import { baseApiUrl } from '@/utils/config'

const NotificationListing = ({ data, setshowNotifications, setnotificationData, Listingtype }) => {
	const { notification_type, message, created_time, job_slug, clinic_slug, id, is_read } = data

	const getStatus = async (value) => {
		const res = await fetch(`${baseApiUrl}/user/is-read-notification/${value}`, {
			method: 'PATCH',
			headers: {
				'Content-Type': 'application/json'
			}
		})

		const data = await res.json()
	}

	return (
		<>
			{notification_type === 'job_deadline_extend' || notification_type === 'featured_job_deadline_extend' ? (
				<div style={{ marginBottom: '.5rem', width: '100%' }} className={`${styles.main_content} ${Listingtype === 'dashboard' ? styles.border : undefined} white-bg ${styles.notification} ${styles.header_padding} `}>
					<div className={styles.round_wrapper}>
						<div className={`radius ${is_read == 0 ? styles.round : styles.readed}`} />
					</div>
					<div className={styles.width}>
						<Link
							href={`/vet-rep-jobs/${job_slug}`}
							onClick={() => {
								getStatus(id)

								if (Listingtype !== 'dashboard') {
									setshowNotifications(false)
									setTimeout(() => {
										setnotificationData([])
									}, 300)
								}
							}}
						>
							<div>
								{message.substring(0, message.indexOf('job') + 4)}
								<span className='primary-color'>{message.substring(message.indexOf('job') + 4, message.indexOf('has'))}</span>
								{message.substring(message.indexOf('has'))}
								<p className={`${styles.order_time} ${styles.created_at}`}>{created_time}</p>
							</div>
						</Link>
					</div>
				</div>
			) : notification_type === 'new_job' || notification_type === 'new_featured_job' ? (
				<Link
					href={`/vet-rep-jobs/${job_slug}`}
					style={{ marginBottom: '.5rem', width: '100%' }}
					onClick={() => {
						getStatus(id)

						if (Listingtype !== 'dashboard') {
							setshowNotifications(false)
							setTimeout(() => {
								setnotificationData([])
							}, 300)
						}
					}}
				>
					<div className={`white-bg ${Listingtype === 'dashboard' ? styles.border : undefined} ${styles.notification} ${styles.header_padding}`}>
						<div className={`${styles.main_content} `}>
							<div className={styles.round_wrapper}>
								<div className={`radius ${is_read == 0 ? styles.round : styles.readed}`} />
							</div>
							<div>
								<span className='primary-color'>{message.substring(0, message.indexOf('has'))}</span>
								<span>{message.substring(message.indexOf('has'), message.indexOf('job') + 3)} </span>
								<span className='primary-color'>{message.substring(message.indexOf('job') + 3).trim()}</span>

								<p className={`${styles.order_time} ${styles.created_at}`}>{created_time}</p>
							</div>
						</div>
					</div>
				</Link>
			) : notification_type === 'job_application_response' ? (
				<Link
					href={`/dashboard/applied-jobs`}
					style={{ marginBottom: '.5rem', width: '100%' }}
					onClick={() => {
						getStatus(id)

						if (Listingtype !== 'dashboard') {
							setshowNotifications(false)
							setTimeout(() => {
								setnotificationData([])
							}, 300)
						}
					}}
				>
					<div className={`white-bg ${Listingtype === 'dashboard' ? styles.border : undefined}  ${styles.header_padding} ${styles.notification}`}>
						<div className={styles.main_content}>
							<div className={styles.round_wrapper}>
								<div className={`radius ${is_read == 0 ? styles.round : styles.readed}`} />
							</div>
							<div>
								{message.substring(0, message.indexOf('“') + 1)}
								<span className='primary-color'>{message.substring(message.indexOf('“') + 1, message.indexOf('”'))}</span>
								{message.substring(message.indexOf('”'))}
								<p className={`${styles.order_time} ${styles.created_at}`}>{created_time}</p>
							</div>
						</div>
					</div>
				</Link>
			) : notification_type === 'interview_schedule' || notification_type === 'interview_reschedule' ? (
				<Link
					href={`/dashboard/interviews`}
					style={{ marginBottom: '.5rem', width: '100%' }}
					onClick={() => {
						getStatus(id)

						if (Listingtype !== 'dashboard') {
							setshowNotifications(false)
							setTimeout(() => {
								setnotificationData([])
							}, 300)
						}
					}}
				>
					<div className={`white-bg ${Listingtype === 'dashboard' ? styles.border : undefined} ${styles.header_padding} ${styles.notification}`}>
						<div className={styles.main_content}>
							<div className={styles.round_wrapper}>
								<div className={`radius ${is_read == 0 ? styles.round : styles.readed}`} />
							</div>
							<div>
								{message.substring(0, message.indexOf('job') + 3)}
								<span className='primary-color'>{message.substring(message.indexOf('job') + 3, message.indexOf('has'))}</span>
								{message.substring(message.indexOf('has'))}
								<p className={`${styles.order_time} ${styles.created_at}`}>{created_time}</p>
							</div>
						</div>
					</div>
				</Link>
			) : (
				notification_type === 'chat' && (
					<Link
						href={`/dashboard/message?name=${clinic_slug}`}
						style={{ marginBottom: '.5rem', width: '100%' }}
						onClick={() => {
							getStatus(id)

							if (Listingtype !== 'dashboard') {
								setshowNotifications(false)
								setTimeout(() => {
									setnotificationData([])
								}, 300)
							}
						}}
					>
						<div className={`white-bg ${Listingtype === 'dashboard' ? styles.border : undefined}  ${styles.header_padding} ${styles.notification}`}>
							<div className={styles.main_content}>
								<div className={styles.round_wrapper}>
									<div className={`radius ${is_read == 0 ? styles.round : styles.readed}`} />
								</div>
								<div>
									{message.substring(0, message.indexOf('from') + 4)} <span className='primary-color'>{message.substring(message.indexOf('from') + 5)}</span>
									<p className={`${styles.order_time} ${styles.created_at}`}>{created_time}</p>
								</div>
							</div>
						</div>
					</Link>
				)
			)}
		</>
	)
}

export default NotificationListing
