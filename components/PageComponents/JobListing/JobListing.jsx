import JobsListingLayout from '@/components/UI/JobsListingLayout/JobsListingLayout'
import React from 'react'
import styles from './JobListing.module.css'

const JobListing = ({ data }) => {
	return (
		<div className={styles.jobs_listing}>
			<JobsListingLayout data={data} />
		</div>
	)
}

export default JobListing
