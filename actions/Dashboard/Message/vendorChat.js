'use server'
import { baseApiUrl } from '@/utils/config'

export const fetchVendorChat = async (chatdata) => {
	const res = await fetch(`${baseApiUrl}/chat-box/user`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json'
		},
		body: JSON.stringify(chatdata)
	})

	const data = await res.json()
	return data
}
