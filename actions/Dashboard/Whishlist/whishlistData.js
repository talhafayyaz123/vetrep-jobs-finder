'use server'
import { baseApiUrl } from '@/utils/config'

export const whishlistData = async (id) => {
	const res = await fetch(`${baseApiUrl}/vet-rep/shortlisted-jobs/${id}`, {
		method: 'GET',
		cache: 'no-store'
	})

	const data = await res.json()
	return data
}
