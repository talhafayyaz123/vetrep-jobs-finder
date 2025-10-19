import React from 'react'
import styles from './SocialLinks.module.css'
import Link from 'next/link'
import SocialLinksBtn from '@/components/UI/SocialLinksBtn/SocialLinksBtn'

const SocialLinks = ({ data }) => {
	const { next_article_url, prev_article_url, blog_detail } = data

	return (
		<>
			<div className={styles.link_wrapper}>
				<SocialLinksBtn
					fcbook={`https://www.facebook.com/sharer/sharer.php?u=https://vetrepfinder.com/news/${blog_detail?.slug}`}
					twitter={`https://x.com/intent/tweet?url=https://vetrepfinder.com/news/${blog_detail?.slug}`}
					linkedin={`https://www.linkedin.com/shareArticle?mini=true&url=https://vetrepfinder.com/news/${blog_detail?.slug}`}
					// google={`https://vetrepfinder.com/news/${blog_detail?.slug}`}
				/>

				{/* <div className={styles.tags}>
					{blog_detail?.tags?.map((tag, i) => {
						return <span key={i}>{tag}</span>
					})}
				</div> */}
			</div>

			{/* pagination */}
			<div className={styles.pagination}>
				{prev_article_url && (
					<div className={styles.previous}>
						<>
							<Link href={`/news/${prev_article_url?.slug}`}>
								<svg xmlns='http://www.w3.org/2000/svg' width={15} fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='currentColor' className='size-6'>
									<path strokeLinecap='round' strokeLinejoin='round' d='M15.75 19.5 8.25 12l7.5-7.5' />
								</svg>
								Previous Post
							</Link>
							<p>{prev_article_url?.name?.length > 40 ? prev_article_url?.name?.slice(0, 40) + '...' : prev_article_url?.name}</p>
						</>
					</div>
				)}
				{next_article_url && (
					<div className={styles.next}>
						<>
							{' '}
							<Link href={`/news/${next_article_url?.slug}`}>
								Next Post{' '}
								<svg xmlns='http://www.w3.org/2000/svg' width={15} fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='currentColor' className='size-6'>
									<path strokeLinecap='round' strokeLinejoin='round' d='m8.25 4.5 7.5 7.5-7.5 7.5' />
								</svg>
							</Link>
							<p>{next_article_url?.name?.length > 40 ? next_article_url?.name?.slice(0, 40) + '...' : next_article_url?.name}</p>
						</>
					</div>
				)}
			</div>
		</>
	)
}

export default SocialLinks
