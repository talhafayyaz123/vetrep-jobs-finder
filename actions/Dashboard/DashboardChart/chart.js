'use server'
import { baseApiUrl } from '@/utils/config'

export const fetchChart = async (val, id) => {
	const res = await fetch(`${baseApiUrl}/vet-rep/dashboard/${id}/${val}`, {
		method: 'GET',
		cache: 'no-store'
	})
	const data = await res.json()
	return data
}
