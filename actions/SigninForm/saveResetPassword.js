'use server'

import { baseApiUrl } from '@/utils/config'

export const resetPwrd = async (passwrd) => {
	const res = await fetch(`${baseApiUrl}/save-reset-password`, {
		method: 'POST',
		headers: {
			'Content-Type': 'Application/json'
		},
		body: JSON.stringify(passwrd)
	})

	const data = await res.json()
	return data
}
