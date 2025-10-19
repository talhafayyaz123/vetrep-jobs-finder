'use server'
import { baseApiUrl } from '@/utils/config'

export const fetchState = async (page) => {
	const res = await fetch(`${baseApiUrl}/all-states?page=${page}`, {
		method: 'GET',
		cache: 'no-store'
	})

	const data = await res.json()
	return data
}
