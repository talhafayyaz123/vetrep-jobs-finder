import VTAbout from '@/components/PageComponents/VTAbout/VTAbout'
import React from 'react'
import { baseApiUrl } from '@/utils/config'
import { cookies } from 'next/headers'

//meta tags
export async function generateMetadata() {
	const cookieStore = cookies()
	const userid = cookieStore.get('userID')?.value
	const res = await fetch(`${baseApiUrl}/vet-rep/view-profile-data/${userid}/personal-information`, {
		cache: 'no-store'
	})

	const data = await res.json()

	return {
		title: data?.meta_title,
		description: data?.meta_description,
		keywords: data?.meta_keywords,
		author: 'GTechSources',
		alternates: {
			canonical: '/vt/about'
		},
		openGraph: {
			title: data?.meta_title,
			description: data?.meta_description,
			url: 'https://vetrepfinder.com/vt/about',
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

	const res = await fetch(`${baseApiUrl}/vet-rep/view-profile-data/${userid}/personal-information`, {
		method: 'GET',
		cache: 'no-store'
	})
	if (!res.ok) {
		throw new Error('Failed to fetch data')
	}
	const data = await res.json()
	return <VTAbout userDataProfile={data?.data?.user} category={data?.data} />
}

export default page
