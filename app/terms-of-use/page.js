import TermsAndConditions from '@/components/PageComponents/TermsAndConditions/TermsAndConditions'
import { baseApiUrl } from '@/utils/config'
import React from 'react'

//meta terms
export async function generateMetadata() {
	const res = await fetch(`${baseApiUrl}/seo-metas/terms-of-use`, {
		cache: 'no-store'
	})

	const data = await res.json()

	return {
		title: data?.data?.meta_title,
		description: data?.data?.meta_description,
		keywords: data?.data?.meta_keywords,
		author: 'GTechSources',
		alternates: {
			canonical: '/terms-of-use'
		},
		openGraph: {
			title: data?.data?.meta_title,
			description: data?.data?.meta_description,
			url: 'https://vetrepfinder.com/terms-of-use',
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
	return <TermsAndConditions />
}

export default page
