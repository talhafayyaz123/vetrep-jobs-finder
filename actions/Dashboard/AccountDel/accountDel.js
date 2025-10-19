'use server'
import { baseApiUrl } from '@/utils/config'

export const delAccount = async (id) => {
	const res = await fetch(`${baseApiUrl}/delete-user-account/${id}`, {
		method: 'GET',
		cache: 'no-store'
	})

	const data = await res.json()
	return data
}
