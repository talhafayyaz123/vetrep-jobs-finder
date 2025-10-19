'use server'

import { baseApiUrl } from '@/utils/config'

export const verifyEmail = async (reqdata) => {
	const res = await fetch(`${baseApiUrl}/email/resend`, {
		method: 'POST',
		headers: {
			'Content-Type': 'Application/json'
		},
		body: JSON.stringify(reqdata)
	})

	const data = await res.json()
	return data
}
