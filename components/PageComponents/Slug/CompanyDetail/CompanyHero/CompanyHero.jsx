import React from 'react'
import CompanyFollowCard from '@/components/UI/CompanyFollowCard/CompanyFollowCard'

const CompanyHero = ({ data }) => {
	return (
		<>
			<CompanyFollowCard data={data} pageType={'companyDetail'} />
		</>
	)
}

export default CompanyHero
