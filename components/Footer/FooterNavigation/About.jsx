import React from 'react'
import Link from 'next/link'
import styles from './FooterNavigation.module.css'

const BusinessDetail = () => {
	return (
		<div className={`${styles.about_links_container}`}>
			<h5 className='white-color'>About Us</h5>
			<div className={styles.about_links_wrapper}>
				<ul>
					<li>
						<Link href='#'>Job Page</Link>
					</li>

					<li>
						<Link href='#'>Job Page Alternative</Link>
					</li>
					<li>
						<Link href='#'>Resume Page</Link>
					</li>
				</ul>
			</div>
		</div>
	)
}

export default BusinessDetail
