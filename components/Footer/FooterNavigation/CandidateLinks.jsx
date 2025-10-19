import React from 'react'
import Link from 'next/link'
import styles from './FooterNavigation.module.css'

const CandidateLinks = () => {
	return (
		<div className={`${styles.category_links_container}`}>
			<h5 className='white-color'>For Candidates</h5>
			<div className={styles.category_links_wrapper}>
				<ul>
					<li>
						<Link href='/vet-rep-jobs'>Browse Jobs</Link>
					</li>
					<li>
						<Link href='/categories'>Browse Categories</Link>
					</li>

					<li>
						<Link href='/faqs'>FAQs</Link>
					</li>

					<li>
						<Link href='/about-us'>About</Link>
					</li>
					<li>
						<Link href='/terms-of-use'>Terms of Use</Link>
					</li>
					<li>
						<Link href='/privacy-policy'>Privacy Policy</Link>
					</li>
				</ul>
			</div>
		</div>
	)
}

export default CandidateLinks
