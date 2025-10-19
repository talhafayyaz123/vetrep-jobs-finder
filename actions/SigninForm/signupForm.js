'use server'

import { baseApiUrl } from '@/utils/config'

export const registerForm = async (reqdata, userType) => {
	let res = await fetch(`${baseApiUrl}/${userType === 'applicant' ? 'register' : 'register-company'}`, {
		method: 'POST',
		headers: {
			'Content-Type': 'Application/json'
		},
		body: JSON.stringify(reqdata)
	})

	const data = await res.json()
	return data
}
