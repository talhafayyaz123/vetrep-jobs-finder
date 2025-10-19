import JobsListingLayout from '@/components/UI/JobsListingLayout/JobsListingLayout'
import { baseApiUrl, imgApiUrl } from '@/utils/config'
// import { getServerSession } from 'next-auth'
import React from 'react'
import { cookies } from 'next/headers'

//meta vetrepjob
export async function generateMetadata() {
	const res = await fetch(`${baseApiUrl}/seo-metas/vet-rep-jobs`, {
		cache: 'no-store'
	})

	const data = await res.json()

	return {
		title: data?.data?.meta_title,
		description: data?.data?.meta_description,
		keywords: data?.data?.meta_keywords,
		author: 'GTechSources',
		alternates: {
			canonical: '/vet-rep-jobs'
		},
		openGraph: {
			title: data?.data?.meta_title,
			description: data?.data?.meta_description,
			url: 'https://vetrepfinder.com/vet-rep-jobs',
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

const page = async (props) => {
	const searchParams = await props.searchParams
	const cookieStore = await cookies()
	const userid = cookieStore.get('userID')?.value
	const reqdata = {
		customer_id: userid,
		search: searchParams?.search,
		filter: {
			location: searchParams?.location
		}
	}

	const data = await fetch(`${baseApiUrl}/vet-rep-jobs-filter`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			cache: 'no-store'
		},
		body: JSON.stringify(reqdata)
	}).then((resp) => resp.json())

	return <JobsListingLayout data={data ? data : {}} searchParams={searchParams} />
}

export default page
