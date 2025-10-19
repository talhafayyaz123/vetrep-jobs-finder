'use server'
import { baseApiUrl } from '@/utils/config'

export const notifPagination = async (page, id) => {
	const res = await fetch(`${baseApiUrl}/user/vet-rep-notifications/${id}?page=${page}`, {
		method: 'GET',
		cache: 'no-store'
	})

	const data = await res.json()
	return data
}
