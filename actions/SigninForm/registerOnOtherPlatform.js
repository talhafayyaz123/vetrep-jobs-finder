'use server'

import { baseApiUrl } from '@/utils/config'

export const registerPlatform = async (email) => {
	const res = await fetch(`${baseApiUrl}/allow-login/${email}`, {
		method: 'GET',
		cache: 'no-store'
	})

	const data = await res.json()
	return data
}
