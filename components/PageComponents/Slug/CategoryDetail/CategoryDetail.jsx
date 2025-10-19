'use client'
import JobsListingLayout from '@/components/UI/JobsListingLayout/JobsListingLayout'
import React from 'react'
import styles from './CategoryDetail.module.css'

const CategoryDetail = ({ data }) => {
	return (
		<div>
			<section style={{ backgroundColor: 'var(--new-lite-white)' }}>
				<div className='sec-container'>
					<div className='sec-p'>
						<div className={styles.heading_wrapper}>
							<h1 className='lite-black-color'>{data?.category?.name}</h1>
						</div>
					</div>
				</div>
			</section>

			{/* jobs filter */}
			<JobsListingLayout data={data} />
		</div>
	)
}

export default CategoryDetail
