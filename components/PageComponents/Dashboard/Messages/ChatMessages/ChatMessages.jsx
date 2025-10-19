'use client'
import React, { useContext, useEffect, useRef, useState } from 'react'
import VendorChatList from './VendorChatList/VendorChatList'
import styles from './ChatMessages.module.css'
import VendorChat from './VendorChat/VendorChat'
import { GlobalProvider } from '@/context/AppProvider'
import { lockScroll, unlockScroll } from '@/utils/scrollLock'
import { fetchActiveChat } from '@/actions/Dashboard/Message/activeChat'

const ChatMessages = ({ vendorsList }) => {
	let [vendorId, setvendorId] = useState('')
	const [chatData, setchatData] = useState([])
	const [showChat, setshowChat] = useState(false)
	const [chatLoading, setchatLoading] = useState(false)
	const [vendorLogo, setvendorLogo] = useState(null)
	const [vendoName, setvendoName] = useState('')
	const [updateMsgList, setupdateMsgList] = useState(false)
	const [activeChatIndex, setactiveChatIndex] = useState(null)
	const [vendorsChatList, setvendorsChatList] = useState(vendorsList)
	const { loginUser } = useContext(GlobalProvider)
	const customerId = loginUser?.id
	const chatListApiRef = useRef(null)

	const chatLock = () => {
		if (window.matchMedia('(max-width: 768px)').matches) {
			lockScroll()
		} else {
			unlockScroll()
		}
	}

	window.addEventListener('resize', () => {
		if (showChat) {
			chatLock()
		}
	})

	const getUpdateChatList = async () => {
		const res = await fetchActiveChat(loginUser?.id)

		setvendorsChatList(res ? res : {})
	}

	useEffect(() => {
		if (loginUser?.id !== undefined) {
			chatListApiRef.current = setInterval(() => {
				getUpdateChatList()
			}, 3000)
			return () => {
				if (chatListApiRef.current !== null) clearInterval(chatListApiRef.current)
			}
		}
	}, [loginUser, chatListApiRef])

	return (
		<>
			<div className={styles.msgs_container}>
				<VendorChatList
					chatLock={chatLock}
					vendorsChatList={vendorsChatList}
					customerId={customerId}
					setchatData={setchatData}
					setshowChat={setshowChat}
					chatLoading={chatLoading}
					setchatLoading={setchatLoading}
					setvendorLogo={setvendorLogo}
					setvendoName={setvendoName}
					setvendorId={setvendorId}
					setupdateMsgList={setupdateMsgList}
					activeChatIndex={activeChatIndex}
					setactiveChatIndex={setactiveChatIndex}
				/>
				<VendorChat chatData={chatData} setchatData={setchatData} showChat={showChat} setshowChat={setshowChat} chatLoading={chatLoading} vendorLogo={vendorLogo} vendoName={vendoName} vendorId={vendorId} customerId={customerId} updateMsgList={updateMsgList} setactiveChatIndex={setactiveChatIndex} />
			</div>
		</>
	)
}

export default ChatMessages
