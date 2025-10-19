'use client'
import React from 'react'
import styles from './JobDetail.module.css'
import JobCard from '@/components/UI/JobCard/JobCard'
import SocialLinksBtn from '@/components/UI/SocialLinksBtn/SocialLinksBtn'

const JobDetail = ({ data }) => {
	const { created_time, location, position_title, job_working_time, yearly_salary_range, description, slug, application_prefrences, minimum_education_level, required_experience_duration, required_experience_num, required_experience_title, yearly_salary, salary_type, salary, num_of_position } = data
	// jobDetail?.application_prefrences?.application_deadline
	console.log('detail page data', data)
	return (
		<div className={styles.job_detail_wrapper}>
			<div className={styles.job_name_card}>
				<JobCard pageType={'jobDetail'} data={data} salary={yearly_salary_range} jobPost={created_time} />
			</div>

			<div className={styles.job_description}>
				<h5>Job Details</h5>
				<div className={styles.job_desc_detail}>
					{created_time && (
						<div className={styles.desc_content}>
							<div className={styles.icon}>
								<svg xmlns='http://www.w3.org/2000/svg' width='30' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--blue-color)'>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										d='M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5'
									/>
								</svg>
							</div>

							<div className={styles.content}>
								<p>Date Posted:</p>
								<span>{created_time}</span>
							</div>
						</div>
					)}

					{application_prefrences?.application_deadline && (
						<div className={styles.desc_content}>
							<div className={styles.icon}>
								<svg xmlns='http://www.w3.org/2000/svg' width='30' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--blue-color)'>
									<path strokeLinecap='round' strokeLinejoin='round' d='M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z' />
								</svg>
							</div>
							<div className={styles.content}>
								<p>Last Date to Apply:</p>
								<span>{application_prefrences?.application_deadline}</span>
							</div>
						</div>
					)}

					{location && (
						<div className={styles.desc_content}>
							<div className={styles.icon}>
								<svg xmlns='http://www.w3.org/2000/svg' width='30' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--blue-color)'>
									<path strokeLinecap='round' strokeLinejoin='round' d='M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z' />
									<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z' />
								</svg>
							</div>
							<div className={styles.content}>
								<p>Location:</p>
								<span>{location}</span>
							</div>
						</div>
					)}

					{position_title && (
						<div className={styles.desc_content}>
							<div className={styles.icon}>
								<svg xmlns='http://www.w3.org/2000/svg' width='30' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--blue-color)'>
									<path strokeLinecap='round' strokeLinejoin='round' d='M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z' />
								</svg>
							</div>
							<div className={styles.content}>
								<p>Job Title:</p>
								<span>{position_title}</span>
							</div>
						</div>
					)}

					{job_working_time && (
						<div className={styles.desc_content}>
							<div className={styles.icon}>
								<svg xmlns='http://www.w3.org/2000/svg' width='30' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--blue-color)'>
									<path strokeLinecap='round' strokeLinejoin='round' d='M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z' />
								</svg>
							</div>
							<div className={styles.content}>
								<p>Hours:</p>
								<span>{job_working_time?.name}</span>
							</div>
						</div>
					)}

					{(salary || salary_type) && (
						<div className={styles.desc_content}>
							<div className={styles.icon}>
								<svg xmlns='http://www.w3.org/2000/svg' width='30' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--blue-color)'>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										d='M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.800 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z'
									/>
								</svg>
							</div>
							<div className={styles.content}>
								<p>Pay Terms:</p>
								<span>{`$${salary} ${salary_type == 7 ? 'Per hour' : salary_type == 8 ? 'Weekly' : 'Monthly'}`}</span>
							</div>
						</div>
					)}

					{yearly_salary && (
						<div className={styles.desc_content}>
							<div className={styles.icon}>
								<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--blue-color)'>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										d='M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z'
									/>
								</svg>
							</div>
							<div className={styles.content}>
								<p>Salary:</p>
								<span>{`$${yearly_salary} Per year `}</span>
								{/* $${salary} ${salary_type == 7 ? 'Per hour' : salary_type == 8 ? 'Weekly' : 'Monthly'} */}
							</div>
						</div>
					)}

					{(required_experience_title || required_experience_num || required_experience_duration) && (
						<div className={styles.desc_content}>
							<div className={styles.icon}>
								<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth='1.5' stroke='var(--blue-color)' className='size-6'>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										d='M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0M12 12.75h.008v.008H12v-.008Z'
									/>
								</svg>
							</div>
							<div className={styles.content}>
								<p>Experience:</p>
								<span>
									{required_experience_title && required_experience_title !== '' && `${required_experience_title},`}
									{required_experience_num && required_experience_num !== null && ` ${required_experience_num}`}
									{required_experience_duration && required_experience_duration !== ' ' && ` ${required_experience_duration}`}
								</span>
							</div>
						</div>
					)}

					{minimum_education_level && (
						<div className={styles.desc_content}>
							<div className={styles.icon}>
								<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth='1.5' stroke='var(--blue-color)' className='size-6'>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										d='M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25'
									/>
								</svg>
							</div>
							<div className={styles.content}>
								<p>Education:</p>
								<span>{minimum_education_level?.name}</span>
							</div>
						</div>
					)}

					{num_of_position && (
						<div className={styles.desc_content}>
							<div className={styles.icon}>
								<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='currentColor' className='size-6'>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										d='M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5'
									/>
								</svg>
							</div>
							<div className={`${styles.content} ${styles.position_content}`}>
								<p>Open Position{num_of_position > 1 ? 's' : undefined}:</p>
								<span>{num_of_position}</span>
							</div>
						</div>
					)}
				</div>
			</div>

			<div className={styles.job_detail_text}>
				<h5>Job Description</h5>
				<div
					className='dynamic-data gray-color'
					dangerouslySetInnerHTML={{
						__html: description
					}}
				/>
			</div>

			<SocialLinksBtn
				fcbook={`https://www.facebook.com/sharer/sharer.php?u=https://vetrepfinder.com/vet-rep-jobs/${slug}`}
				twitter={`https://x.com/intent/tweet?url=https://vetrepfinder.com/vet-rep-jobs/${slug}`}
				linkedin={`https://www.linkedin.com/shareArticle?mini=true&url=https://vetrepfinder.com/vet-rep-jobs/${slug}`}
				// google={`https://vetrepfinder.com/vet-rep-jobs/${slug}`}
			/>
		</div>
	)
}

export default JobDetail
