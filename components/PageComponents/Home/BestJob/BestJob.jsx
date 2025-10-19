import React from 'react'
import styles from './BestJob.module.css'
import bgImg from '@/public/bestJob/best_bg2.png'
import Image from 'next/image'

const BestJob = () => {
	return (
		<div className={`${styles.job_wrapper} sec-mb inner-sec-mt`}>
			<Image src={bgImg} alt='job header' fill sizes='100vw' />
			<div className={`${styles.inner_sec} sec-container`}>
				<div className={styles.card_wrapper}>
					<div className={styles.card1}>
						<div className={styles.Img}>
							<svg xmlns='http://www.w3.org/2000/svg' width={60} fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='currentColor' className='size-6'>
								<path strokeLinecap='round' strokeLinejoin='round' d='m15.75 15.75-2.489-2.489m0 0a3.375 3.375 0 1 0-4.773-4.773 3.375 3.375 0 0 0 4.774 4.774ZM21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z' />
							</svg>
						</div>
						<div className={styles.content}>
							<h5 className='white-color'>{`I'm an Employer`}</h5>
							<p className='white-color'>Find top-tier veterinary sales talent to drive your business forward</p>
						</div>
					</div>
					<div className={styles.card2}>
						<div className={styles.Img}>
							<svg xmlns='http://www.w3.org/2000/svg' width={60} fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='currentColor' className='size-6'>
								<path strokeLinecap='round' strokeLinejoin='round' d='m15.75 15.75-2.489-2.489m0 0a3.375 3.375 0 1 0-4.773-4.773 3.375 3.375 0 0 0 4.774 4.774ZM21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z' />
							</svg>
						</div>
						<div className={styles.content}>
							<h5 className='white-color'>{`I'm a Candidate`}</h5>
							<p className='white-color'>Discover your next big opportunity in veterinary sales</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

export default BestJob
