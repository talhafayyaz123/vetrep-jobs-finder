import AboutUs from '@/components/PageComponents/AboutUs/AboutUs'
import { baseApiUrl } from '@/utils/config'
import React from 'react'

//meta tags about
export async function generateMetadata() {
	const res = await fetch(`${baseApiUrl}/seo-metas/about-us`, {
		cache: 'no-store'
	})

	const data = await res.json()

	return {
		title: data?.data?.meta_title,
		description: data?.data?.meta_description,
		keywords: data?.data?.meta_keywords,
		author: 'GTechSources',
		alternates: {
			canonical: '/about-us'
		},
		openGraph: {
			title: data?.data?.meta_title,
			description: data?.data?.meta_description,
			url: 'https://vetrepfinder.com/about-us',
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
	return (
		<>
			<AboutUs />
		</>
	)
}

export default page
