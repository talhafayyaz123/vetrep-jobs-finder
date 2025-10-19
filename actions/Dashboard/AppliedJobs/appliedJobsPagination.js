'use server'
import { baseApiUrl } from '@/utils/config'

export const fetchJobs = async (page, id) => {
	const res = await fetch(`${baseApiUrl}/vet-rep/applied-jobs-listing/${id}?page=${page}`, {
		method: 'GET',
		cache: 'no-store'
	})

	const data = await res.json()
	return data
}
