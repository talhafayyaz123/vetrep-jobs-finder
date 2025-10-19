import VTContact from '@/components/PageComponents/VTContact/VTContact'
import React from 'react'
import { baseApiUrl } from '@/utils/config'
import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'

//meta tags
export async function generateMetadata() {
	const cookieStore = cookies()
	const userid = cookieStore.get('userID')?.value

	const res = await fetch(`${baseApiUrl}/vet-rep/view-profile-data/${userid}/contact-information`, {
		cache: 'no-store'
	})

	const data = await res.json()

	return {
		title: data?.meta_title,
		description: data?.meta_description,
		keywords: data?.meta_keywords,
		author: 'GTechSources',
		alternates: {
			canonical: '/vt/contact'
		},
		openGraph: {
			title: data?.meta_title,
			description: data?.meta_description,
			url: 'https://vetrepfinder.com/vt/contact',
			siteName: 'VetRepFinder',
			type: 'website',
			images: [
				{
					url: `/vet-rep-logo.png`,
					width: 1200,
					height: 630
				}
			]
		}
	}
}

const page = async () => {
	const cookieStore = cookies()
	const userid = cookieStore.get('userID')?.value

	const res = await fetch(`${baseApiUrl}/vet-rep/view-profile-data/${userid}/contact-information`, {
		method: 'GET',
		cache: 'no-store'
	})

	if (res?.user_job_preference === null || res?.user_job_preference?.next_step === 'vt/about') {
		return {
			redirect: {
				destination: 'vt/about',
				permanent: false
			}
		}
	}

	if (!res.ok) {
		throw new Error('Failed to fetch data')
	}
	const data = await res.json()

	if (data?.data?.user_job_preference === null || data?.data?.user_job_preference?.next_step === 'vt/about') {
		redirect('/vt/about')
	}

	return <VTContact userData={data?.data} />
}

export default page
