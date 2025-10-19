'use client'
import React from 'react'
import styles from './FAQS.module.css'
import faqData from './data'
import Accordion from '@/components/UI/Accordion/Accordion'

const FAQS = () => {
	return (
		<>
			<section className={styles.hero}>
				<div className='sec-container'>
					{' '}
					<h1 className='sec-p'>FAQs</h1>
				</div>
			</section>
			<section className='sec-m'>
				<div className='sec-container'>
					<div className={styles.faq_wrapper}>
						<h2>Frequently Asked Questions</h2>
						{faqData?.map((faq, index) => {
							return (
								<div key={index}>
									{faq?.name && <h4>{faq?.name}</h4>}
									<Accordion index={index} question={faq.question}>
										<p style={{ margin: '1rem 0' }}>{faq.answer} </p>
									</Accordion>
								</div>
							)
						})}
					</div>
				</div>
			</section>
		</>
	)
}

export default FAQS
