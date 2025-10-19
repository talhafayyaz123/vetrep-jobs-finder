'use client'
import React from 'react'
import JobsListingLayout from '@/components/UI/JobsListingLayout/JobsListingLayout'
import CompanyHero from './CompanyHero/CompanyHero'
import CompanyInfo from './CompanyInfo/CompanyInfo'

const CompanyDetail = ({ data }) => {
	return (
		<>
			<CompanyHero data={data?.company} />
			<CompanyInfo data={data?.company} />
			<JobsListingLayout data={data} />
		</>
	)
}

export default CompanyDetail
