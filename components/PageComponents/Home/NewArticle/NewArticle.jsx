import React from 'react'
import styles from './NewArticle.module.css'
import ArticleCard from '@/components/UI/ArticleCard/ArticleCard'
import Link from 'next/link'

const NewArticle = ({ newPost }) => {
	return (
		<section className='sec-container'>
			<div className='sec-m'>
				<div className={styles.heading_wrapper}>
					<h2 className='lite-black-color heading-mb'>Recent News Articles</h2>
					<p className='lite-gray-color'>Stay informed with the latest updates and insights in veterinary sales</p>
				</div>

				<div className={`inner-sec-mt ${styles.article_wrapper}`}>
					{newPost?.map((post, i) => {
						return <ArticleCard className={i == 2 ? styles.last : undefined} key={i} post={post} index={i} />
					})}
				</div>

				<div className={`inner-sec-mt ${styles.view_btn}`}>
					<Link href='/news'>
						<button className='blue-btn'>View All</button>
					</Link>
				</div>
			</div>
		</section>
	)
}

export default NewArticle
