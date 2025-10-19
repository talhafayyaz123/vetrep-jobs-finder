import PrivacyPolicy from '@/components/PageComponents/PrivacyPolicy/PrivacyPolicy'
import { baseApiUrl } from '@/utils/config'
import React from 'react'

//meta privacy
export async function generateMetadata() {
	const res = await fetch(`${baseApiUrl}/seo-metas/privacy-policy`, {
		cache: 'no-store'
	})

	const data = await res.json()

	return {
		title: data?.data?.meta_title,
		description: data?.data?.meta_description,
		keywords: data?.data?.meta_keywords,
		author: 'GTechSources',
		alternates: {
			canonical: '/privacy-policy'
		},
		openGraph: {
			title: data?.data?.meta_title,
			description: data?.data?.meta_description,
			url: 'https://vetrepfinder.com/privacy-policy',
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
	return <PrivacyPolicy />
}

export default page
