'use client'
import React, { useEffect } from 'react'
import Hero from './Hero/Hero'
import BrowseJobs from './BrowseJobs/BrowseJobs'
import CategoryJobs from './CategoryJobs/CategoryJobs'
import FeaturedJob from './FeaturedJob/FeaturedJob'
import FeaturedStates from './FeaturedStates/FeaturedStates'
import DreamJob from './DreamJob/DreamJob'
import NewArticle from './NewArticle/NewArticle'
import BestJob from './BestJob/BestJob'
import TopCompanies from './TopCompanies/TopCompanies'
import { useSession } from 'next-auth/react'

// export const Metadata = {
// 	title: '',
// 	description: ''
// }

const Home = ({ data }) => {
	const { data: session } = useSession()

	return (
		<>
			<Hero data={data?.hero_section} candidate={data?.candidates_count} popularSrh={data?.popular_searches} />
			{data?.job_categories?.length > 0 && <CategoryJobs data={data} />}
			{data?.featured_jobs?.data?.length > 0 && <FeaturedJob data={data?.featured_jobs?.data} />}
			{data?.featured_states?.length > 0 && <FeaturedStates states={data?.featured_states} />}
			<DreamJob />
			{data?.recent_news_posts?.length > 0 && <NewArticle newPost={data?.recent_news_posts} />}
			{data?.top_companies?.length > 0 && <TopCompanies topCompanies={data?.top_companies} />}
			<BestJob />
			<BrowseJobs jobCategories={data?.job_categories} popularJobs={data?.popular_job_titles} stateJobs={data?.state_wise_jobs} vendorJobs={data?.popular_vendors} />
		</>
	)
}

export default Home
