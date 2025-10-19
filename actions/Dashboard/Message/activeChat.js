'use server'
import { baseApiUrl } from '@/utils/config'

export const fetchActiveChat = async (id) => {
	const res = await fetch(`${baseApiUrl}/active-chat-users/${id}`, {
		method: 'GET',
		cache: 'no-store',
		headers: {
			type: 'vet_rep_finder'
		}
	})

	const data = await res.json()
	return data
}
