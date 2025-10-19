'use client'
import React, { useContext } from 'react'
import styles from './Booking.module.css'
// import getDate from '../../../../../utils/getDate'
import { DateTime, minus } from 'luxon'
import Link from 'next/link'
import getDate from '@/utils/getDate'
import { GlobalProvider } from '@/context/AppProvider'

const Booking = ({ data, index, type, userAddress }) => {
	const { channel, status, subject, vendor, interval } = data
	const { start_time, end_time } = interval
	const { ipTime, locationtime } = useContext(GlobalProvider)
	let userStartDateTime, userEndDateTime

	// Format date strings based on the browser
	if (navigator?.userAgent?.match(/safari/i) && !navigator?.userAgent?.match(/chrome|chromium|crios/i)) {
		userStartDateTime = new Date(start_time.replace(' UTC ', ' ').replace(' (+00:00)', 'Z')).toISOString()
		userEndDateTime = new Date(end_time.replace(' UTC ', ' ').replace(' (+00:00)', 'Z')).toISOString()
	} else {
		userStartDateTime = new Date(start_time).toISOString()
		userEndDateTime = new Date(end_time).toISOString()
	}

	const userStartUTCTime = DateTime.fromISO(userStartDateTime, { zone: 'utc' })
	const userTzStartDateTime = userStartUTCTime.setZone(userAddress?.timezone)
	const before15MntsDateTime = userTzStartDateTime.minus({ minutes: 15 }).toISO()
	const before15MntsDate = before15MntsDateTime.slice(0, 10)
	const before15MntsTime = before15MntsDateTime.slice(11, 16)

	const userEndUTCTime = DateTime.fromISO(userEndDateTime, { zone: 'utc' })
	const userTzEndDateTime = userEndUTCTime.setZone(userAddress?.timezone)

	const start = userTzStartDateTime.toISO()
	const end = userTzEndDateTime.toISO()

	const startDate = start.slice(0, 10)

	const startTime = start.slice(11, 16)

	const startTime12Hours =
		startTime.slice(0, 2) > 12
			? startTime.slice(0, 2) - 12 === 0
				? 12 + startTime.slice(2)
				: startTime.slice(0, 2) - 12 < 10
				? `0${startTime.slice(0, 2) - 12}${startTime.slice(2)}`
				: `${startTime.slice(0, 2) - 12}${startTime.slice(2)}`
			: startTime.slice(0, 2) == 0
			? 12 + startTime.slice(2)
			: startTime

	const startMed = startTime.slice(0, 2) / 12 >= 1 ? 'PM' : 'AM'

	const endTime = end.slice(11, 16)
	const endTime12Hours =
		endTime.slice(0, 2) > 12 ? (endTime.slice(0, 2) - 12 === 0 ? 12 + endTime.slice(2) : endTime.slice(0, 2) - 12 < 10 ? `0${endTime.slice(0, 2) - 12}${endTime.slice(2)}` : `${endTime.slice(0, 2) - 12}${endTime.slice(2)}`) : endTime.slice(0, 2) == 0 ? 12 + endTime.slice(2) : endTime

	const endtMed = endTime.slice(0, 2) / 12 >= 1 ? 'PM' : 'AM'

	const today = DateTime.now().setZone(userAddress?.timezone),
		localDateTime = today.toFormat('yyyy-MM-dd, HH:mm'),
		localDate = localDateTime.slice(0, 10),
		localTime = localDateTime.slice(-5)

	// ip address timezon
	let userStartDateTimeIP, userEndDateTimeIP

	// Format date strings based on the browser
	if (navigator?.userAgent?.match(/safari/i) && !navigator?.userAgent?.match(/chrome|chromium|crios/i)) {
		userStartDateTimeIP = new Date(start_time.replace(' UTC ', ' ').replace(' (+00:00)', 'Z')).toISOString()
		userEndDateTimeIP = new Date(end_time.replace(' UTC ', ' ').replace(' (+00:00)', 'Z')).toISOString()
	} else {
		userStartDateTimeIP = new Date(start_time).toISOString()
		userEndDateTimeIP = new Date(end_time).toISOString()
	}

	const userStartUTCTimeIP = DateTime.fromISO(userStartDateTimeIP, { zone: 'utc' })
	const userTzStartDateTimeIP = userStartUTCTimeIP.setZone(locationtime?.timeZone || ipTime?.timeZone)
	const before15MntsDateTimeIP = userTzStartDateTimeIP.minus({ minutes: 15 }).toISO()
	const before15MntsDateIP = before15MntsDateTimeIP.slice(0, 10)
	const before15MntsTimeIP = before15MntsDateTimeIP.slice(11, 16)

	const userEndUTCTimeIP = DateTime.fromISO(userEndDateTimeIP, { zone: 'utc' })
	const userTzEndDateTimeIP = userEndUTCTimeIP.setZone(locationtime?.timeZone || ipTime?.timeZone)

	const startIP = userTzStartDateTimeIP.toISO()
	const endIP = userTzEndDateTimeIP.toISO()

	const startDateIP = startIP.slice(0, 10)

	const startTimeIP = startIP.slice(11, 16)

	const startTime12HoursIP =
		startTimeIP.slice(0, 2) > 12
			? startTimeIP.slice(0, 2) - 12 === 0
				? 12 + startTimeIP.slice(2)
				: startTimeIP.slice(0, 2) - 12 < 10
				? `0${startTimeIP.slice(0, 2) - 12}${startTimeIP.slice(2)}`
				: `${startTimeIP.slice(0, 2) - 12}${startTimeIP.slice(2)}`
			: startTimeIP.slice(0, 2) == 0
			? 12 + startTimeIP.slice(2)
			: startTimeIP

	const startMedIP = startTimeIP.slice(0, 2) / 12 >= 1 ? 'PM' : 'AM'

	const endTimeIP = endIP.slice(11, 16)
	const endTime12HoursIP =
		endTimeIP.slice(0, 2) > 12
			? endTimeIP.slice(0, 2) - 12 === 0
				? 12 + endTimeIP.slice(2)
				: endTimeIP.slice(0, 2) - 12 < 10
				? `0${endTimeIP.slice(0, 2) - 12}${endTimeIP.slice(2)}`
				: `${endTimeIP.slice(0, 2) - 12}${endTimeIP.slice(2)}`
			: endTimeIP.slice(0, 2) == 0
			? 12 + endTimeIP.slice(2)
			: endTimeIP

	const endtMedIP = endTimeIP.slice(0, 2) / 12 >= 1 ? 'PM' : 'AM'

	const todayIP = DateTime.now().setZone(locationtime?.timeZone || ipTime?.timeZone),
		localDateTimeIP = todayIP.toFormat('yyyy-MM-dd, HH:mm'),
		localDateIP = localDateTimeIP.slice(0, 10),
		localTimeIP = localDateTimeIP.slice(-5)

	return (
		<>
			{index === 0 && (
				<div className={`white-bg ${styles.booking_wrapper} ${styles.heading}`}>
					<div className={styles.index}>No.</div>
					<div className={styles.booking}>
						<div className={styles.date}>Date</div>
						<div className={styles.time}>Time</div>
						<div className={styles.vendor}>Company</div>
						{/* <div className={styles.status}>Status</div>
						<div className={styles.subject}>Subject</div> */}
						<div className={styles.join}>Start Meeting</div>
					</div>
				</div>
			)}
			<div className={`white-bg ${styles.booking_wrapper}`}>
				<div className={styles.index}>{index + 1}</div>
				<div className={`${styles.booking}`}>
					<div className={styles.date}>{getDate(startDate)}</div>
					<div className={styles.time}>
						<div>{`${startTime12Hours} ${startMed} - ${endTime12Hours} ${endtMed}`} (Address time) </div>
						<div>{`${startTime12HoursIP} ${startMedIP} - ${endTime12HoursIP} ${endtMedIP}`} (System time)</div>
					</div>
					<div className={styles.vendor}>{vendor?.name?.length > 15 ? vendor?.name?.slice(0, 15) + '...' : vendor?.name}</div>

					{/* <div className={styles.status}>
						<button className={`sml-btn primary-border white-bg ${status === 'accepted' ? styles.accepted_btn : undefined}`}>{status}</button>
					</div>

					<div className={styles.subject}>{subject?.length > 15 ? subject?.slice(0, 15) + '...' : subject}</div> */}

					{status === 'accepted' && before15MntsDate === localDate && before15MntsDateIP === localDateIP && before15MntsTime <= localTime && before15MntsTimeIP <= localTimeIP && localTime <= endTime && localTimeIP <= endTimeIP ? (
						<Link href={`/video-meeting?channel=${channel}`} className={styles.join}>
							<button className='sml-btn blue-btn'>Join Meeting</button>
						</Link>
					) : localTime > endTime ? (
						<div className={styles.join}>{status === 'accepted' && type === 'upcoming' ? 'Time closed' : 'N/A'}</div>
					) : (
						<div className={styles.join}>{status === 'accepted' && type === 'upcoming' ? 'Coming Soon' : 'N/A'}</div>
					)}
				</div>
			</div>
		</>
	)
}

export default Booking
