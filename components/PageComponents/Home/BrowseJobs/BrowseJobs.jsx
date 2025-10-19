import React from 'react'
import styles from './BrowseJobs.module.css'
import Link from 'next/link'

const BrowseJobs = ({ jobCategories, popularJobs, stateJobs, vendorJobs }) => {
	return (
		<section className='sec-container'>
			<div className='sec-m'>
				<div className={styles.heading_wrapper}>
					<h2 className='lite-black-color heading-mb'>Browse Jobs</h2>
					<p className='lite-gray-color'>Find your next opportunity in veterinary sales here</p>
				</div>

				<div className={styles.browser_wrapper}>
					{jobCategories?.length > 0 && (
						<div className={styles.browser_links_container}>
							<h5 className=''>Popular Job Categories</h5>
							<div className={styles.browser_links_wrapper}>
								<ul>
									{jobCategories?.slice(0, 5)?.map((category, index) => {
										return (
											<li key={index}>
												<Link href={`categories/${category?.slug}`}>{category?.name}</Link>
											</li>
										)
									})}
								</ul>
							</div>
						</div>
					)}

					{popularJobs?.length > 0 && (
						<div className={styles.browser_links_container}>
							<h5 className=''>Popular Job Titles</h5>
							<div className={styles.browser_links_wrapper}>
								<ul>
									{popularJobs?.slice(0, 5)?.map((job, index) => {
										return (
											<li key={index}>
												<Link href={`/vet-rep-jobs/${job?.slug}`}>{job?.title}</Link>
											</li>
										)
									})}
								</ul>
							</div>
						</div>
					)}

					{stateJobs?.length > 0 && (
						<div className={styles.browser_links_container}>
							<h5 className=''>Popular States</h5>
							<div className={styles.browser_links_wrapper}>
								<ul>
									{stateJobs?.slice(0, 5)?.map((job, index) => {
										return (
											<li key={index}>
												<Link href={`/all-states/${job?.slug}`}>{job?.name}</Link>
											</li>
										)
									})}
								</ul>
							</div>
						</div>
					)}

					{vendorJobs?.length > 0 && (
						<div className={styles.browser_links_container}>
							<h5 className=''>Popular Employers</h5>
							<div className={styles.browser_links_wrapper}>
								<ul>
									{vendorJobs?.slice(0, 5)?.map((employer, index) => {
										return (
											<li key={index}>
												<Link href={`companies/${employer?.slug}`}>{employer?.name}</Link>
											</li>
										)
									})}
								</ul>
							</div>
						</div>
					)}
				</div>
			</div>
		</section>
	)
}

export default BrowseJobs
