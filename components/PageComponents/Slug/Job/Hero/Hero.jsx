'use client'
import React, { useContext, useEffect, useRef, useState } from 'react'
import styles from './Hero.module.css'
import JobDetail from './JobDetail/JobDetail'
import InfoCol from './InfoCol/InfoCol'
import ChatModal from '@/components/UI/ChatModal/ChatModal'
import { GlobalProvider } from '@/context/AppProvider'
import { fetchVendorChat } from '@/actions/Dashboard/Message/vendorChat'
import { useSession } from 'next-auth/react'

const Hero = ({ data }) => {
	console.log('data', data)
	const [showChatModal, setshowChatModal] = useState(false)
	const [chatLoading, setchatLoading] = useState(false)
	const [chatData, setchatData] = useState([])
	const [chatLoaded, setchatLoaded] = useState(false)
	const [chatUpdating, setchatUpdating] = useState(false)
	// const [messageCount, setmessageCount] = useState()
	// const [clearCountInterval, setclearCountInterval] = useState(false)
	const { status } = useSession()

	const chatApiRef = useRef(null)
	// const countRef = useRef(null)

	const { loginUser } = useContext(GlobalProvider)

	// chat message listing
	const chatModalHandler = async () => {
		// setclearCountInterval(true)
		!chatLoading && setchatLoading(true)

		setshowChatModal(true)
		const reqData = {
			vendor_id: data?.vendor?.user,
			customer_id: loginUser?.id,
			platform_type: 'vet_rep_finder'
		}

		const res = await fetchVendorChat(reqData)
		// console.log('res form cht', res)

		// if (res?.ReceiveNewMsg) {
		// console.log('new msg')
		// setresMsgforPopup(`New message recieved from ${result?.result?.page_type === 'Service_Provider_seller' ? result?.result?.serviceProviderDetail?.name : result?.result?.vendor?.name}`)
		// setpopupSuccess(true)
		// setshowresMsg(true)
		// setTimeout(() => {
		// 	setshowresMsg(false)
		// }, 3000)
		// }

		setchatData([...res?.user_chat]?.reverse())
		setchatLoaded(true)
		setTimeout(() => {
			// setmessageCount(0)
		}, 1100)
		setTimeout(
			() => {
				if (!chatUpdating) {
					const chat = document.querySelector('.chat-group-wrapper')
					chat.scrollTop = chat.scrollHeight
					chatLoading && setchatLoading(false)
					!chatUpdating && setchatUpdating(true)
				}
			},
			chatLoaded ? 1000 : 0
		)
	}

	useEffect(() => {
		if (showChatModal && chatUpdating && loginUser?.id !== undefined) {
			chatApiRef.current = setInterval(() => {
				chatModalHandler()
			}, 3000)
			return () => {
				if (chatApiRef.current !== null) clearInterval(chatApiRef.current)
			}
		}
		!loginUser?.id && status !== 'loading' && showChatModal && setshowChatModal(false)
	}, [showChatModal, chatUpdating, chatApiRef, loginUser, status])

	return (
		<>
			<ChatModal
				showChatModal={showChatModal}
				setshowChatModal={setshowChatModal}
				chatLoading={chatLoading}
				chatData={chatData}
				vendorId={data?.vendor?.user}
				customerId={loginUser?.id}
				vendorName={data?.vendor?.name}
				chatUpdating={chatUpdating}
				setchatUpdating={setchatUpdating}
				setchatData={setchatData}
			/>

			<section className={`${styles.job_hero}`}>
				<div className='sec-container'>
					<div className={`${styles.job_hero_wrapper} inner-sec-p`}>
						<JobDetail data={data} />
						<InfoCol data={data?.vendor} vendorId={data?.vendor_id} jobDetail={data} chatModalHandler={chatModalHandler} loginUser={loginUser} showChatModal={showChatModal} />
					</div>
				</div>
			</section>
		</>
	)
}

export default Hero
