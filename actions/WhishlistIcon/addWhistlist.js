'use server'
import { baseApiUrl } from '@/utils/config'

export const addWhishlist = async (payload) => {
	const res = await fetch(`${baseApiUrl}/jobs/add-to-wishlist`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(payload)
	})

	const data = await res.json()
	return data
}
