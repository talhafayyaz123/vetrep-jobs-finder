'use server'
import { baseApiUrl } from '@/utils/config'

export const fetchCompany = async (page) => {
	const res = await fetch(`${baseApiUrl}/companies?page=${page}`, {
		method: 'GET',
		cache: 'no-store'
	})

	const data = await res.json()
	return data
}
