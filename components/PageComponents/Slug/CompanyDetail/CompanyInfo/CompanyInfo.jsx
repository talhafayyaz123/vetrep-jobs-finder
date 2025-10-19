import React from 'react'
import styles from './CompanyInfo.module.css'

const CompanyInfo = ({ data }) => {
	// console.log('data compnay', data)
	const { business_name, company_size, founded_in, sp_details } = data

	return (
		<section className='sec-container'>
			<div className={`${styles.comp_hero_wrapper} inner-sec-p`}>
				<div className={styles.comp_detail}>
					{sp_details && (
						<div className={styles.comp_detail_text}>
							<h5>Company Description</h5>
							<p>{sp_details}</p>
							{/* <div
								className='dynamic-data gray-color'
								dangerouslySetInnerHTML={{
									__html: description
								}}
							/> */}
						</div>
					)}
				</div>
				{(business_name || company_size || founded_in) && (
					<div className={styles.cmpny_profile}>
						{business_name && (
							<div className={styles.text_wrapper}>
								<p>Primary industry:</p>
								<span>{business_name}</span>
							</div>
						)}
						{company_size && (
							<div className={styles.text_wrapper}>
								<p>Company size:</p>
								<span>{company_size}</span>
							</div>
						)}
						{founded_in && (
							<div className={styles.text_wrapper}>
								<p>Founded in:</p>
								<span>{founded_in}</span>
							</div>
						)}
					</div>
				)}
			</div>
		</section>
	)
}

export default CompanyInfo
