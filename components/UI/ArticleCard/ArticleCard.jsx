'use client'
import React, { useState } from 'react'
import styles from './ArticleCard.module.css'
import Link from 'next/link'
import { imgApiUrl } from '@/utils/config'
import NewsImg from '../NewsImg/NewsImg'

const ArticleCard = ({ post, className, index }) => {
	const { id, slug, name, short_content, image_thumbnail, comments_count, publish_date } = post
	const [imgSrc, setimgSrc] = useState(`${imgApiUrl?.recent_post?.blog}/${image_thumbnail}`)
	// const [imgSrc, setimgSrc] = useState(`${bUrl}/${logo}`)
	return (
		<div className={`${styles.card} ${className}`} key={id}>
			<Link href={`/news/${slug}`} className={styles.link_wrapper}>
				<NewsImg ind={index} name={name} imgthumb={image_thumbnail} imgSrc={imgSrc} setimgSrc={setimgSrc} />
				<div className={styles.content}>
					<ul>
						<li>{publish_date}</li>
						<li>{comments_count} Comment</li>
					</ul>

					<h5 className='lite-black-color'>{name}</h5>

					<p className='lite-gray-color'>{`${short_content?.substring(0, 70)}${short_content?.length > 70 ? '...' : ''}`}</p>

					<button>
						Read More
						<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='currentColor' className='size-6 transition'>
							<path strokeLinecap='round' strokeLinejoin='round' d='m8.25 4.5 7.5 7.5-7.5 7.5' />
						</svg>
					</button>
				</div>
			</Link>
		</div>
	)
}

export default ArticleCard
