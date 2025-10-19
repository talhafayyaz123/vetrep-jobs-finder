import React from 'react'
import styles from './RightCol.module.css'
const RightCol = ({ children, className = '' }) => {
	return (
		<div id='d-pages' className={`${styles.listing_wrapper} ${className}`} style={{ minHeight: '70vh' }}>
			{children}
		</div>
	)
}

export default RightCol
