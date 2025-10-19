import HeadingWithBtn from '@/components/UI/HeadingWithBtn/HeadingWithBtn'
import React from 'react'
import styles from './CategoryJobs.module.css'
import CategoryCard from '@/components/UI/CategoryCard/CategoryCard'

const CategoryJobs = ({ data }) => {
	const { job_categories, today_jobs_count, jobs_count } = data

	return (
		<section className='sec-container'>
			<div className='sec-m'>
				<HeadingWithBtn h_text='Jobs by Category' p_text={`${jobs_count} jobs live ${today_jobs_count > 0 ? `- ${today_jobs_count} job${today_jobs_count > 1 ? 's' : ''} added today.` : ''}`} className={styles.job_heading} hrf={'/categories'} />
				<div className={styles.cards_wrapper}>
					{job_categories?.slice(0, 8)?.map((item, index) => {
						return <CategoryCard category={item} key={index} />
					})}
				</div>
			</div>
		</section>
	)
}

export default CategoryJobs
