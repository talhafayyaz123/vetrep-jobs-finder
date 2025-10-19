import React from 'react'
import styles from './Hero.module.css'
import Image from 'next/image'
import { imgApiUrl } from '@/utils/config'
import SvgImages from '@/components/UI/SvgImages/SvgImages'

const Hero = ({ data }) => {
	const { heading_content, publish_date, comments_count, writer, image, name } = data

	return (
		<div>
			<section className='sec-container'>
				<div className='sec-mt'>
					<div className={styles.heading_wrapper}>
						<h1 className='lite-black-color heading-mb'>{heading_content}</h1>
						<ul className={styles.h_ul}>
							<li>
								{/* {writer !== null && writer?.image !== null ? (
									<Image src={`${imgApiUrl?.blogs?.writer}/${writer?.image}`} alt={writer?.name} width={50} height={50} priority />
								) : (
									<svg xmlns='http://www.w3.org/2000/svg' width={50} fill='none' viewBox='0 0 24 24' strokeWidth={0.25} stroke='var(--gray)' className={styles.write_img}>
										<path strokeLinecap='round' strokeLinejoin='round' d='M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z' />
									</svg>
								)} */}
								<SvgImages bUrl={imgApiUrl?.blogs?.writer} logo={writer?.image} name={writer?.name} width={50} height={50}>
									<svg xmlns='http://www.w3.org/2000/svg' width={50} fill='none' viewBox='0 0 24 24' strokeWidth={0.25} stroke='var(--gray)' className={styles.write_img}>
										<path strokeLinecap='round' strokeLinejoin='round' d='M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z' />
									</svg>
								</SvgImages>
								<span>{writer?.name}</span>
							</li>
							<li>{publish_date}</li>
							<li>
								{comments_count} Comment{comments_count > 1 && 's'}
							</li>
						</ul>
					</div>
				</div>
			</section>

			<section className='sec-container'>
				<div className={styles.img_wrapper}>
					<Image className='radius' priority src={`${imgApiUrl?.blogs?.blog}/${image}`} alt={name} fill sizes='100vw' />
				</div>
			</section>
		</div>
	)
}

export default Hero
