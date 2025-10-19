import VTExperience from '@/components/PageComponents/VTExperience/VTExperience'
import React from 'react'
import { baseApiUrl } from '@/utils/config'
import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'

//meta tags
export async function generateMetadata() {
	const cookieStore = cookies()
	const userid = cookieStore.get('userID')?.value

	const res = await fetch(`${baseApiUrl}/vet-rep/view-profile-data/${userid}/work-experience`, {
		cache: 'no-store'
	})

	const data = await res.json()

	return {
		title: data?.meta_title,
		description: data?.meta_description,
		keywords: data?.meta_keywords,
		author: 'GTechSources',
		alternates: {
			canonical: '/vt/experience'
		},
		openGraph: {
			title: data?.meta_title,
			description: data?.meta_description,
			url: 'https://vetrepfinder.com/vt/experience',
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

	const res = await fetch(`${baseApiUrl}/vet-rep/view-profile-data/${userid}/work-experience`, {
		method: 'GET',
		cache: 'no-store'
	})
	if (!res.ok) {
		throw new Error('Failed to fetch data')
	}
	const data = await res.json()

	if (data?.data?.user_job_preference === null) {
		redirect('/vt/about')
	} else if ((data?.data?.user_job_preference?.next_step === 'vt/contact' || data?.data?.user_job_preference?.next_step === 'vt/about') && res?.user_job_preference?.next_step !== 'profile-complete') {
		redirect(`/${data?.data?.user_job_preference?.next_step}`)
	}

	return <VTExperience userData={data?.data} />
}

export default page
