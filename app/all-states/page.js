import { baseApiUrl, imgApiUrl } from '@/utils/config'
import React from 'react'
import State from '@/components/PageComponents/State/State'

//meta tags
export async function generateMetadata() {
	const res = await fetch(`${baseApiUrl}/all-states`, {
		cache: 'no-store'
	})

	const data = await res.json()

	return {
		title: data?.meta_title,
		description: data?.meta_description,
		keywords: data?.meta_keywords,
		author: 'GTechSources',
		alternates: {
			canonical: '/all-states'
		},
		openGraph: {
			title: data?.meta_title,
			description: data?.meta_description,
			url: 'https://vetrepfinder.com/all-states',
			siteName: 'VetRepFinder',
			type: 'website',
			images: [
				{
					url: data?.all_data?.data[0]?.image ? `${imgApiUrl?.states?.img}/${data?.all_data?.data[0]?.image}` : `/vet-rep-logo.png`,
					width: 1200,
					height: 630
				}
			]
		}
	}
}

const page = async () => {
	const res = await fetch(`${baseApiUrl}/all-states`, {
		// method: 'GET',
		cache: 'no-store'
	})

	const data = await res.json()

	return <State data={data?.all_data ? data?.all_data : {}} />
}

export default page
