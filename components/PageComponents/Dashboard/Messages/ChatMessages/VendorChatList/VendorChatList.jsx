import React, { useEffect, useState } from 'react'
import styles from './VendorChatList.module.css'
import { DarkLoader } from '@/components/Loader/Loader'
import { imgApiUrl } from '@/utils/config'
import Image from 'next/image'
import noProfileImg from '@/public/no-profile-img.png'
import { fetchVendorChat } from '@/actions/Dashboard/Message/vendorChat'
import { usePathname, useSearchParams } from 'next/navigation'

const VendorChatList = ({ vendorsChatList, customerId, setchatData, setshowChat, setchatLoading, setvendorLogo, setvendoName, setvendorId, setupdateMsgList, activeChatIndex, setactiveChatIndex, chatLoading, chatLock }) => {
	const [vendorChatSearchVal, setvendorChatSearchVal] = useState('')
	const [noChatFound, setnoChatFound] = useState(false)

	const pathname = usePathname()
	const searchParams = useSearchParams()
	const slug = searchParams.get('name')

	// chat message listing
	const vendorChatHandler = async (userId, logo, name, index) => {
		setactiveChatIndex(index)
		setvendorId(userId)
		setchatLoading(true)
		const data = {
			vendor_id: userId,
			customer_id: customerId,
			platform_type: 'vet_rep_finder'
		}

		// fetch vendor list
		const res = await fetchVendorChat(data)
		setchatData(res?.user_chat ? res?.user_chat?.reverse() : [])

		setshowChat(true)

		setchatLoading(false)

		setvendorLogo(logo !== null ? `${imgApiUrl.vendor.logo}/${logo}` : noProfileImg)
		setvendoName(name)

		setTimeout(() => {
			const chat = document.querySelector('.chat-group-wrapper')
			chat.scrollTop = chat.scrollHeight
			chatLock()
		}, 100)

		setupdateMsgList(true)
	}

	const searchHanlder = (val) => {
		const searchData = vendorsChatList?.user_chat?.filter((vendor) => vendor?.name?.toLowerCase().includes(val.toLowerCase()))
		if (searchData?.length > 0) {
			setnoChatFound(false)
		} else setnoChatFound(true)
	}

	useEffect(() => {
		const reverseList = [...(vendorsChatList?.user_chat || [])].reverse()

		if (slug) {
			const vendor = reverseList?.find((data) => data?.clinic_slug == slug)

			if (vendor) {
				vendorChatHandler(vendor?.resp_user_id, vendor?.logo, vendor?.name, reverseList?.indexOf(vendor))
			}
		}
	}, [pathname])

	return (
		<div className={`${styles.vendors_list_wrapper}`}>
			<div className={`${styles.input_wrapper} gray-border`}>
				<input type='search' placeholder='Search here' onChange={(e) => (setvendorChatSearchVal(e.target.value), searchHanlder(e.target.value))} />
				<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--gray-icon)' className='w-6 h-6'>
					<path strokeLinecap='round' strokeLinejoin='round' d='M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z' />
				</svg>
			</div>
			{/* <div className={`${styles.active_conv} primary-color semibold-text`}>Active Conversations 05</div> */}
			{/* vendors list */}
			<div className={styles.vendors_list}>
				{vendorsChatList?.user_chat
					?.filter((vendor) => {
						if (vendorChatSearchVal === '') {
							return vendor
						} else if (vendor?.name?.toLowerCase().includes(vendorChatSearchVal.toLowerCase())) {
							return vendor
						}
					})
					?.reverse()
					?.map((vendor, index) => {
						const { name, resp_user_id, logo, chat_id, last_message, newMessagesCount } = vendor

						return (
							<div key={chat_id} className={`${styles.vendor} ${activeChatIndex == index ? styles.active_chat : undefined}`} onClick={() => activeChatIndex !== index && vendorChatHandler(resp_user_id, logo, name, index)}>
								{chatLoading && activeChatIndex === index && <DarkLoader loaderType='sml' className={styles.mob_chat_loader} />}
								{newMessagesCount > 0 && activeChatIndex !== index && (
									<div className={`${styles.chat_badge} ${newMessagesCount > 99 ? styles.msg_bundle : undefined} primary-bg white-color full-radius`}>
										{newMessagesCount}
										{newMessagesCount > 99 ? '+' : ''}
									</div>
								)}
								{logo !== null ? <Image className={`${styles.logo} full-radius gray-bg primary-border`} src={`${imgApiUrl?.vendor?.logo}/${logo}`} width={40} height={40} alt={name} /> : <h4 className={`${styles.no_logo} primary-color primary-border full-radius`}>{name?.slice(0, 1)}</h4>}
								{/* <ChatImg bUrl={imgApiUrl?.vendor?.logo} logo={logo} name={name} /> */}
								<div className={styles.name_lst_msg_wrapper}>
									<div className={styles.name}>{name}</div>
									<div className={`${styles.lst_msg} gray-color`}>{`${last_message?.substring(0, 22)} ...`}</div>
								</div>
								<div className={styles.time_count_wrapper}></div>
							</div>
						)
					})}

				{noChatFound && <div className={`${styles.no_chat} red-color`}>No chat found...</div>}
			</div>
		</div>
	)
}

export default VendorChatList
