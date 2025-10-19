import Home from '@/components/PageComponents/Home/Home'
import { baseApiUrl } from '@/utils/config'

//meta tags
export async function generateMetadata() {
	const res = await fetch(`${baseApiUrl}/vet-rep-finder-home-page`, {
		method: 'GET',
		cache: 'no-store'
	})

	const data = await res.json()

	return {
		title: data?.meta_title,
		description: data?.meta_description,
		keywords: data?.meta_keywords,
		author: 'GTechSources',
		alternates: {
			canonical: '/'
		},
		openGraph: {
			title: data?.meta_title,
			description: data?.meta_description,
			url: 'https://vetrepfinder.com/',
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

export default async function home() {
	const res = await fetch(`${baseApiUrl}/vet-rep-finder-home-page`, {
		method: 'GET',
		cache: 'no-store'
	})

	if (!res.ok) {
		throw new Error('Failed to fetch data')
	}

	const data = await res.json()

	return <Home data={data ? data : {}} />
}
