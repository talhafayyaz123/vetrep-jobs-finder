import React from 'react'
import Link from 'next/link'
import styles from './FooterNavigation.module.css'

const BuyWithConfidence = () => {
	return (
		<div className={`${styles.employe_links_container}`}>
			<h5 className='white-color'>For Employers</h5>
			<div className={styles.employe_links_wrapper}>
				<ul>
					<li>
						<Link href='#'>Browse Candidates</Link>
					</li>

					<li>
						<Link href='#'>Employer Dashboard</Link>
					</li>

					<li>
						<Link href='#'>Add Job</Link>
					</li>
					<li>
						<Link href='#'>Job Packages</Link>
					</li>
				</ul>
			</div>
		</div>
	)
}

export default BuyWithConfidence
