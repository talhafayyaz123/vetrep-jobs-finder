'use server'
import { baseApiUrl } from '@/utils/config'

export const jobData = async (page, filterData) => {
	let res

	if (!page) {
		res = await fetch(`${baseApiUrl}/vet-rep-jobs-filter`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(filterData)
		})
	} else {
		res = await fetch(`${baseApiUrl}/vet-rep-jobs-filter?page=${page + 1}`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(filterData)
		})
	}

	const data = await res.json()
	return data
}
