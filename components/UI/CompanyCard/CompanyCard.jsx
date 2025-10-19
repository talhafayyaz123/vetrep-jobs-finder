'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import styles from './CompanyCard.module.css'
import fLogo from '@/public/featured/NoImage.jpg'
import { imgApiUrl } from '@/utils/config'

const CompanyCard = ({ data, index, pageType }) => {
	const { id, name, logo, city, state, open_positions, slug } = data
	const [imgSrc, setimgSrc] = useState(`${imgApiUrl?.vendor?.logo}/${logo}`)
	return (
		<>
			<Link href={`/companies/${slug}`} className={`${styles.slider_card} transition`}>
				<div className={styles.info}>
					<Image priority={index === 0 && pageType === 'companies'} src={logo !== null ? imgSrc : fLogo} alt={name} width={90} height={90} onError={() => setimgSrc(fLogo)} />

					<h5 className='blue-color'>{name}</h5>

					<div className={styles.location}>
						<svg xmlns='http://www.w3.org/2000/svg' width={20} fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='currentColor' className='size-6'>
							<path strokeLinecap='round' strokeLinejoin='round' d='M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z' />
							<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z' />
						</svg>

						<span>
							{city}
							{state && ','} {state}
						</span>
					</div>
				</div>
				<button className={`${styles.position_btn} transition`}>
					{open_positions} Open Position{open_positions > 1 ? 's' : undefined}
				</button>
			</Link>
		</>
	)
}

export default CompanyCard
