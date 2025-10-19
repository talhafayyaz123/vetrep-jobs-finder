'use client'
import React from 'react'
import Hero from './Hero/Hero'
import RelatedJob from './RelatedJob/RelatedJob'

const Job = ({ data }) => {
	console.log('hit again from job detail', data)
	return (
		<>
			<Hero data={data?.job_detail} />
			{data?.related_jobs?.length > 0 && <RelatedJob data={data?.related_jobs} />}
		</>
	)
}

export default Job
