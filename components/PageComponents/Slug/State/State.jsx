'use client'
import React from 'react'
import Hero from './Hero/Hero'
import JobsListingLayout from '@/components/UI/JobsListingLayout/JobsListingLayout'

const State = ({ data }) => {
	return (
		<>
			<Hero data={data?.state} />
			<JobsListingLayout data={data} />
		</>
	)
}

export default State
