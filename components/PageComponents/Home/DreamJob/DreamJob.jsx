import React from 'react'
import bgImg from '@/public/dream-job/dream-job.png'
import styles from './DreamJob.module.css'
import Image from 'next/image'
import Link from 'next/link'

const DreamJob = () => {
	return (
		<div className={`${styles.job_wrapper} sec-m`}>
			<div className={styles.inner_sec_wrapper}>
				<Image src={bgImg} alt='dream job' fill sizes='100vw' />
				<div className={`${styles.inner_sec}`}>
					<div className={styles.content}>
						<h2>Your Dream Jobs Are Waiting</h2>
						{/* <p>Over 1 million interactions, 50,000 success stories Make yours now.</p> */}
					</div>

					<div className={styles.btn_wrapper}>
						<Link href='/vet-rep-jobs'>
							<button className={`${styles.search} transition`}>Search Job</button>
						</Link>
						{/* <Link href='#'>
							<button className={`${styles.apply} transition`}>Apply Job Now</button>
						</Link> */}
					</div>
				</div>
			</div>
		</div>
	)
}

export default DreamJob
