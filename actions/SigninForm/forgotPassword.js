'use server'

import { baseApiUrl } from '@/utils/config'

export const forgotPass = async (reqdata) => {
	const res = await fetch(`${baseApiUrl}/reset-password`, {
		method: 'POST',
		headers: {
			'Content-Type': 'Application/json'
		},
		body: JSON.stringify(reqdata)
	})

	const data = await res.json()
	return data
}
