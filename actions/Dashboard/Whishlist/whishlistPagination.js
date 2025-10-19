'use server'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { baseApiUrl } from '@/utils/config'
import { getServerSession } from 'next-auth'

export const fetchWhishlist = async (page, id) => {
	const session = await getServerSession(authOptions)
	const res = await fetch(`${baseApiUrl}/vet-rep/applied-jobs-listing/${id}?page=${page}`, {
		method: 'GET',
		cache: 'no-store'
	})

	const data = await res.json()
	return data
}
