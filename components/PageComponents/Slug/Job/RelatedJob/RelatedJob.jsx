import React from 'react'
import styles from './RelatedJob.module.css'
import JobCard from '@/components/UI/JobCard/JobCard'

const RelatedJob = ({ data }) => {
	return (
		<section className='sec-container'>
			<div className='inner-sec-pb'>
				<div className={styles.heading_wrapper}>
					<h2 className='lite-black-color heading-mb'>Related Jobs</h2>
				</div>

				<div className={styles.related_job_wrapper}>
					{data?.map((item, i) => {
						return <JobCard key={i} data={item} />
					})}
				</div>
			</div>
		</section>
	)
}

export default RelatedJob
