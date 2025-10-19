'use server'
import { baseApiUrl } from '@/utils/config'

export const fetchChatBox = async (chatdata) => {
	const res = await fetch(`${baseApiUrl}/chat-box/send-message`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json'
		},
		body: JSON.stringify(chatdata)
	})

	const data = await res.json()
	return data
}
