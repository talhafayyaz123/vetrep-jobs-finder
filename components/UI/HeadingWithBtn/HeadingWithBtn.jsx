import React from 'react'
import styles from './HeadingWithBtn.module.css'
import Link from 'next/link'

const HeadingWithBtn = ({ h_text, p_text, className, hrf }) => {
	return (
		<div className={styles.main_wrapper}>
			<div className={`${styles.h_text} ${className}`}>
				<h2 className='lite-black-color heading-s-mb'>{h_text}</h2>
				<p className='lite-gray-color'>{p_text}</p>
			</div>

			{hrf && (
				<Link href={hrf}>
					<button className={styles.btn}>
						<span>View All</span>

						<svg className='transition' xmlns='http://www.w3.org/2000/svg' width={3} fill='none' viewBox='0 0 24 24' strokeWidth={2} stroke='var(--black)'>
							<path strokeLinecap='round' strokeLinejoin='round' d='m8.25 4.5 7.5 7.5-7.5 7.5' />
						</svg>
					</button>
				</Link>
			)}
		</div>
	)
}

export default HeadingWithBtn
