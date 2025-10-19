'use server'
import { baseApiUrl } from '@/utils/config'

export const fetchAlertJobs = async (page, id) => {
	const res = await fetch(`${baseApiUrl}/vet-rep/job-alerts/${id}?page=${page}`, {
		method: 'GET',
		cache: 'no-store'
	})

	const data = await res.json()
	return data
}
