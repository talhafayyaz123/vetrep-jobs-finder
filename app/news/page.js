import News from '@/components/PageComponents/News/News'
import { baseApiUrl, imgApiUrl } from '@/utils/config'
import React from 'react'

//meta tags
export async function generateMetadata() {
	const res = await fetch(`${baseApiUrl}/news`, {
		cache: 'no-store'
	})

	const data = await res.json()

	return {
		title: data?.meta_title,
		description: data?.meta_description,
		keywords: data?.meta_keywords,
		author: 'GTechSources',
		alternates: {
			canonical: '/news'
		},
		openGraph: {
			title: data?.meta_title,
			description: data?.meta_description,
			url: 'https://vetrepfinder.com/news',
			siteName: 'VetRepFinder',
			type: 'website',
			images: [
				{
					url: data?.news?.data[0]?.image ? `${imgApiUrl?.recent_post?.blog}/${data?.news?.data[0]?.image}` : `/vet-rep-logo.png`,
					width: 1200,
					height: 630
				}
			]
		}
	}
}

const page = async () => {
	const res = await fetch(`${baseApiUrl}/news`, {
		// method: 'GET',
		cache: 'no-store'
	})

	const data = await res.json()

	return <News data={data?.news ? data?.news : {}} />
}

export default page
