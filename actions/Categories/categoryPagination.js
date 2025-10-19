'use server'
import { baseApiUrl } from '@/utils/config'

export const fetchCategory = async (page) => {
	const res = await fetch(`${baseApiUrl}/categories?page=${page}`, {
		method: 'GET',
		cache: 'no-store'
	})

	const data = await res.json()
	return data
}
