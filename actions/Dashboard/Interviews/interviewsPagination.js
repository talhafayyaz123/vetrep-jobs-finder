'use server'
import { baseApiUrl } from '@/utils/config'

export const fetchUpInterview = async (page, id) => {
	const res = await fetch(`${baseApiUrl}/vet-rep/appointments-list/${id}?page=${page}`, {
		method: 'GET',
		cache: 'no-store'
	})

	const data = await res.json()
	return data
}
