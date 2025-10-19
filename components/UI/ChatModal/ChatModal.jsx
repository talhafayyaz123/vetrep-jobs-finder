import React, { useContext, useState } from 'react'
import styles from './ChatModal.module.css'
import { DarkLoader } from '@/components/Loader/Loader'
import { fetchChatBox } from '@/actions/Dashboard/Message/chatBox'
import { DateTime } from 'luxon'
import getDate from '@/utils/getDate'
import { GlobalProvider } from '@/context/AppProvider'
let userTimezone

const ChatModal = ({ showChatModal, setshowChatModal, chatLoading, chatData, vendorId, customerId, vendorName, chatUpdating, setchatUpdating, setchatData }) => {
	const [newChatMsg, setnewChatMsg] = useState('')
	const [sendingMsg, setsendingMsg] = useState(false)
	const { ipTime, locationtime } = useContext(GlobalProvider)
	// const [currentPage, setcurrentPage] = useState(chatData?.current_page)
	// const [lastPage, setlastPage] = useState(chatData?.last_page)
	// const [hasMoreData, sethasMoreData] = useState(true)

	// let gsap, ScrollTrigger

	const sendMessageHandler = async () => {
		const data = {
			customer_id: customerId,
			user_id: vendorId,
			message: newChatMsg,
			message_type: 'Customer',
			platform_type: 'vet_rep_finder'
		}
		if (newChatMsg.trim().length !== 0) {
			setnewChatMsg('')
			setsendingMsg(true)
			await fetchChatBox(data)
			setsendingMsg(false)
			setchatData((prev) => [...prev, { message: newChatMsg, message_type: 'Customer', created_at: new Date().toISOString(), timezone: userTimezone }])
			setTimeout(() => {
				const chat = document.querySelector('.chat-group-wrapper')
				chat.scrollTop = chat.scrollHeight
			}, 300)
		}
	}

	const enterPressHandler = (e) => {
		if (e.key === 'Enter' && newChatMsg.trim().length !== 0) {
			sendMessageHandler()
		}
	}

	return (
		<div className={`${styles.chat_modal_wrapper} chat-modal-wrapper white-bg radius shadow transition ${showChatModal ? styles.show_chat_modal : undefined} `}>
			{/* vendor detail */}
			<div className={`${styles.vendor_name_wrapper} primary-color`}>
				<div className='semibold-text'>{chatLoading && !chatUpdating ? <DarkLoader className={styles.chat_loader} /> : vendorName}</div>

				<svg
					onClick={() => {
						setshowChatModal(false)
						setchatUpdating(false)
					}}
					xmlns='http://www.w3.org/2000/svg'
					fill='none'
					viewBox='0 0 24 24'
					strokeWidth={2}
					stroke='var(--primary)'
					className='transition'
				>
					<path strokeLinecap='round' strokeLinejoin='round' d='M6 18L18 6M6 6l12 12' />
				</svg>
			</div>

			<div className={`${styles.chat_group_wrapper} chat-group-wrapper active-scrollbar ${chatLoading && !chatUpdating ? styles.chat_loading : undefined}`}>
				{/* <DarkLoader loaderType='sml' /> */}
				{chatData?.length > 0 ? (
					chatData?.map((chat, i) => {
						const link = chat?.message?.split(' '),
							today = new Date()

						let userChatDateTime
						// Format date strings based on the browser
						if (navigator?.userAgent?.match(/safari/i) && !navigator?.userAgent?.match(/chrome|chromium|crios/i)) {
							userChatDateTime = new Date(chat?.created_at.replace(' UTC ', ' ').replace(' (+00:00)', 'Z')).toISOString()
						} else {
							userChatDateTime = new Date(chat?.created_at).toISOString()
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

						userTimezone = chat?.timezone

						return (
							<div key={i} className={styles.msg_container} style={{ justifyContent: chat?.message_type === 'Customer' ? 'flex-end' : 'flex-start', marginTop: i > 0 ? '1rem' : '0' }}>
								{chat?.created_at !== undefined && chat?.created_at?.slice(0, 12) !== chatData[i - 1]?.created_at?.slice(0, 12) && (
									<div className={styles.sep_date}>
										<div className={` ${styles.date} white-bg gray-border full-radius sml-shadow`}>{today.toISOString()?.slice(0, today.toISOString()?.indexOf('T')) == userDate ? 'Today' : getDate(userDate)}</div>
									</div>
								)}

								{chat?.message_type === 'Customer' ? (
									<div className={styles.user_msg_wrapper}>
										<div className={`${styles.user_msg} white-color active-scrollbar`}>
											{link?.map((link, index) => {
												const slashLink = link?.includes('/') && link.split('/')
												const linkCheck = slashLink[0]?.includes('.') && slashLink[0]?.slice(slashLink[0].lastIndexOf('.'), slashLink[0].lastIndexOf('/'))?.length
												return link.includes('.') && link.slice(link.lastIndexOf('.'))?.length < (linkCheck < 4 && link.slice(link.lastIndexOf('.'))?.includes('/') && link.slice(0, link.lastIndexOf('/'))?.length > 10 ? 5000 : 5) && link.slice(link.lastIndexOf('.'))?.length > 2 ? (
													<a key={index} href={link?.includes('https://') ? link : `https://${link}`} target='_blank' rel='noreferrer' className={`link ${styles.user_message_link}`}>
														{' ' + link + ' '}
													</a>
												) : (
													<span key={index}>{' ' + link + ' '}</span>
												)
											})}
										</div>
										<div className={styles.date}>{`${userTime12Hours} ${userMed}`}</div>
									</div>
								) : (
									chat?.message_type === 'Vendor' && (
										<div className={styles.vendor_msg_wrapper}>
											<div className={`${styles.vendor_msg} primary-color active-scrollbar `}>
												{link?.map((link, index) => {
													const slashLink = link?.includes('/') && link.split('/')
													const linkCheck = slashLink[0]?.includes('.') && slashLink[0]?.slice(slashLink[0].lastIndexOf('.'), slashLink[0].lastIndexOf('/'))?.length
													return link.includes('.') && link.slice(link.lastIndexOf('.'))?.length < (linkCheck < 4 && link.slice(link.lastIndexOf('.'))?.includes('/') && link.slice(0, link.lastIndexOf('/'))?.length > 10 ? 5000 : 5) && link.slice(link.lastIndexOf('.'))?.length > 2 ? (
														<a href={link?.includes('https://') ? link : `https://${link}`} key={index} target='_blank' rel='noreferrer' className={`link ${styles.vendor_message_link}`}>
															{' ' + link + ' '}
														</a>
													) : (
														<span>{' ' + link + ' '}</span>
													)
												})}
											</div>
											<div className={styles.date}>{`${userTime12Hours} ${userMed}`}</div>
										</div>
									)
								)}
							</div>
						)
					})
				) : (
					<div className={styles.no_chat}>
						<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={0.25} stroke='var(--gray-icon)' className='w-6 h-6'>
							<path
								strokeLinecap='round'
								strokeLinejoin='round'
								d='M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155'
							/>
						</svg>
						<div className='gray-color'>No chat data found, start now...</div>
					</div>
				)}
			</div>

			{/* send msg */}
			<div className={`${styles.input_wrapper} ${chatLoading && !chatUpdating ? styles.chat_loading : undefined} white-bg`}>
				<input type='text' placeholder='Enter text here' value={newChatMsg} onKeyDown={(e) => enterPressHandler(e)} onChange={(e) => setnewChatMsg(e.target.value)} />
				{sendingMsg ? (
					<DarkLoader loaderType='sml' />
				) : (
					<div className={`${styles.send_btn} primary-bg full-radius`}>
						<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={2} stroke='var(--white)' onClick={() => sendMessageHandler(vendorId)}>
							<path strokeLinecap='round' strokeLinejoin='round' d='M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5' />
						</svg>
					</div>
				)}
			</div>
		</div>
	)
}

export default ChatModal
