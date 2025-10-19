import React from 'react'
import styles from './CategoryCard.module.css'
import Link from 'next/link'
import { imgApiUrl } from '@/utils/config'
import SvgImages from '../SvgImages/SvgImages'

const CategoryCard = ({ category }) => {
	return (
		<Link href={`/categories/${category?.slug}`} key={category?.id} className='black-color'>
			<button className={`${styles.card} transition black-color`}>
				<div className={`${styles.icon_wrapper} transition`}>
					{/* {category?.icon !== null ? (
						<Image className='transition' src={`${imgApiUrl?.jobs?.icons}/${category?.icon}`} alt={`${category?.name} jobs`} width={30} height={30} />
					) : (
						<svg className={styles.category_svg} xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--black)'>
							<path
								strokeLinecap='round'
								strokeLinejoin='round'
								d='M2.25 7.125C2.25 6.504 2.754 6 3.375 6h6c.621 0 1.125.504 1.125 1.125v3.75c0 .621-.504 1.125-1.125 1.125h-6a1.125 1.125 0 0 1-1.125-1.125v-3.75ZM14.25 8.625c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125v8.25c0 .621-.504 1.125-1.125 1.125h-5.25a1.125 1.125 0 0 1-1.125-1.125v-8.25ZM3.75 16.125c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125v2.25c0 .621-.504 1.125-1.125 1.125h-5.25a1.125 1.125 0 0 1-1.125-1.125v-2.25Z'
							/>
						</svg>
					)} */}
					<SvgImages bUrl={imgApiUrl?.jobs?.icons} logo={category?.icon} name={category?.name} width={30} height={30}>
						<svg className={styles.category_svg} xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--black)'>
							<path
								strokeLinecap='round'
								strokeLinejoin='round'
								d='M2.25 7.125C2.25 6.504 2.754 6 3.375 6h6c.621 0 1.125.504 1.125 1.125v3.75c0 .621-.504 1.125-1.125 1.125h-6a1.125 1.125 0 0 1-1.125-1.125v-3.75ZM14.25 8.625c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125v8.25c0 .621-.504 1.125-1.125 1.125h-5.25a1.125 1.125 0 0 1-1.125-1.125v-8.25ZM3.75 16.125c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125v2.25c0 .621-.504 1.125-1.125 1.125h-5.25a1.125 1.125 0 0 1-1.125-1.125v-2.25Z'
							/>
						</svg>
					</SvgImages>
				</div>
				{category?.name}
			</button>
		</Link>
	)
}

export default CategoryCard
