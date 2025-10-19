import FAQS from '@/components/PageComponents/FAQS/FAQS'
import { baseApiUrl } from '@/utils/config'
import React from 'react'

//meta faqs
export async function generateMetadata() {
	const res = await fetch(`${baseApiUrl}/seo-metas/faqs`, {
		cache: 'no-store'
	})

	const data = await res.json()

	return {
		title: data?.data?.meta_title,
		description: data?.data?.meta_description,
		keywords: data?.data?.meta_keywords,
		author: 'GTechSources',
		alternates: {
			canonical: '/faqs'
		},
		openGraph: {
			title: data?.data?.meta_title,
			description: data?.data?.meta_description,
			url: 'https://vetrepfinder.com/faqs',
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

const page = () => {
	return <FAQS />
}

export default page
