import React from 'react'
import styles from './ListingLayout.module.css'
const ListingLayout = ({ children }) => {
	return (
		<section className='' style={{ height: '100%', minHeight: '70vh' }}>
			<div className='sec-container' style={{ minHeight: '70vh' }}>
				<div className={styles.listing_container} style={{ minHeight: '70vh' }}>
					{children}
				</div>
			</div>
		</section>
	)
}

export default ListingLayout
