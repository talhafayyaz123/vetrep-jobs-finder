import React from 'react'
import styles from './FeaturedJob.module.css'
import Link from 'next/link'
import JobCard from '@/components/UI/JobCard/JobCard'

const FeaturedJob = ({ data }) => {
	return (
		<section className='sec-container'>
			<div className='sec-m'>
				<div className={styles.heading_wrapper}>
					<h2 className='lite-black-color heading-mb'>Featured Jobs</h2>
					<p className='lite-gray-color'>Highlighting top roles in veterinary sales just for you</p>
				</div>

				<div className={`inner-sec-mt ${styles.featured_wrapper}`}>
					{data?.length > 0 &&
						data?.map((data, i) => {
							return <JobCard className={i == 8 ? styles.last : undefined} key={i} data={data} pageType='home' />
						})}
				</div>

				<div className={`inner-sec-mt ${styles.view_btn}`}>
					<Link href='/vet-rep-jobs'>
						<button className='blue-btn'>View All</button>
					</Link>
				</div>
			</div>
		</section>
	)
}

export default FeaturedJob
