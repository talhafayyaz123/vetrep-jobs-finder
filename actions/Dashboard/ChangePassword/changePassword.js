'use server'
import { baseApiUrl } from '@/utils/config'

export const fetchPassword = async (payload) => {
	const res = await fetch(`${baseApiUrl}/user/save-password`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json'
		},
		body: JSON.stringify(payload)
	})

	const data = await res.json()
	return data
}
