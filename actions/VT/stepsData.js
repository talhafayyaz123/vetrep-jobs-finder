'use server'
import { baseApiUrl } from '@/utils/config'

export const fetchSteps = async (formData) => {
	const res = await fetch(`${baseApiUrl}/vet-rep/profile-build`, {
		method: 'POST',
		body: formData
	})

	const data = await res.json()

	return data
}
