'use client'
import React, { useState } from 'react'
import Hero from './Hero/Hero'
import styles from './NewsDetail.module.css'
import Description from './Description/Description'
import SocialLinks from './SocialLinks/SocialLinks'
import Comments from './Comments/Comments'
import NewsForm from './NewsForm/NewsForm'

const NewsDetail = ({ data }) => {
	const { blog_detail } = data
	const [allcomments, setallcomments] = useState(blog_detail?.comments)

	return (
		<>
			<Hero data={blog_detail} />

			<div className={styles.news_main_sec}>
				<Description data={blog_detail} />
				<SocialLinks data={data} />
				{blog_detail?.comments?.length > 0 && <Comments allcomments={allcomments} />}
				<NewsForm data={blog_detail} setallcomments={setallcomments} />
			</div>
		</>
	)
}

export default NewsDetail
