import PageNotFound from '@/components/PageComponents/PageNotFound/PageNotFound'
import NewsDetail from '@/components/PageComponents/Slug/NewsDetail/NewsDetail'
import CategoryDetail from '@/components/PageComponents/Slug/CategoryDetail/CategoryDetail'
import CompanyDetail from '@/components/PageComponents/Slug/CompanyDetail/CompanyDetail'
import Job from '@/components/PageComponents/Slug/Job/Job'
import State from '@/components/PageComponents/Slug/State/State'
import BreadCrumb from '@/components/UI/BreadCrumb/BreadCrumb'
import { baseApiUrl, imgApiUrl } from '@/utils/config'
import React from 'react'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'

export async function generateMetadata(props, parent) {
	const params = await props.params
	const { slug } = params
	const res = await fetch(`${baseApiUrl}/${slug.join('/')}`, {
		method: 'GET',
		cache: 'no-store'
	})

	// const data = await res.json()
	const response = await res.json()
	const data = response ? response : {}

	// optionally access and extend (rather than replace) parent metadata
	const previousImages = (await parent).openGraph?.images || []

	return {
		title: data?.page_type === 'job_detail' ? data?.job_detail?.meta_title : data?.page_type === 'news' ? data?.blog_detail?.meta_title : data?.meta_title,
		description: data?.page_type === 'job_detail' ? data?.job_detail?.meta_description : data?.page_type === 'news' ? data?.blog_detail?.meta_description : data?.meta_description,
		keywords: data?.page_type === 'job_detail' ? data?.job_detail?.meta_keywords : data?.page_type === 'news' ? data?.blog_detail?.meta_keywords : data?.meta_keywords,
		author: 'GTechSources',
		alternates: {
			canonical: slug.join('/')
		},

		openGraph: {
			title: data?.page_type === 'job_detail' ? data?.job_detail?.meta_title : data?.page_type === 'news' ? data?.blog_detail?.meta_title : data?.meta_title,
			description: data?.page_type === 'job_detail' ? data?.job_detail?.meta_description : data?.page_type === 'news' ? data?.blog_detail?.meta_description : data?.meta_description,
			url: slug.join('/'),
			siteName: 'VetRepFinder',
			type: 'website',
			images: [
				data?.page_type === 'job_detail'
					? `${imgApiUrl?.vendor?.logo}/${data?.job_detail?.vendor?.logo}`
					: data?.page_type === 'state'
					? `${imgApiUrl?.states?.img}/${data?.state?.banner_image}`
					: data?.page_type === 'category'
					? `${imgApiUrl?.jobs?.icons}/${data?.category?.icon}`
					: data?.page_type === 'company'
					? `${imgApiUrl?.vendor?.logo}/${data?.company?.logo}`
					: data?.page_type === 'news'
					? `${imgApiUrl?.blogs?.blog}/${data?.blog_detail?.image}`
					: `/vet-rep-logo.png`,
				...previousImages
			]
		}
	}
}

const page = async (props) => {
	const params = await props.params
	const session = await getServerSession(authOptions)
	const { slug } = params
	const res = await fetch(`${baseApiUrl}/${slug.join('/')}`, {
		method: 'GET',
		cache: 'no-store',
		headers: {
			type: session?.user?.id
		}
	})

	if (!res.ok) {
		throw new Error('Failed to fetch data')
	}

	// const data = await res.json()
	const response = await res.json()
	const data = response ? response : {}

	return (
		<>
			<BreadCrumb pageType={data?.page_type} breadcrumbsData={data?.breadcrumbs} />
			{data?.page_type == 'job_detail' ? (
				<Job data={data} />
			) : data?.page_type === 'state' ? (
				<State data={data} />
			) : data?.page_type == 'category' ? (
				<CategoryDetail data={data} />
			) : data?.page_type == 'company' ? (
				<CompanyDetail data={data} />
			) : data?.page_type == 'news' ? (
				<NewsDetail data={data} />
			) : (
				<PageNotFound />
			)}
		</>
	)
}

export default page
