import React from 'react'
import styles from './Comments.module.css'
import SvgImages from '@/components/UI/SvgImages/SvgImages'
import { imgApiUrl } from '@/utils/config'

const Comments = ({ allcomments }) => {
	return (
		<section className={styles.comment_wrapper}>
			<h5>Comments</h5>
			{allcomments?.map((comment, index) => {
				return (
					comment?.customer !== null && (
						<div className={styles.comment_card} key={index}>
							{/* image  */}
							{/* {comment?.customer?.vet_dvm_profile_image !== null || comment?.customer?.vet_dvm_profile_image !== undefined ? (
								<Image className='full-radius gray-border' src={`${imgApiUrl?.profileImg}/${comment?.customer?.vet_dvm_profile_image}`} alt={comment?.customer?.first_name} width={75} height={75} />
							) : (
								<svg xmlns='http://www.w3.org/2000/svg' width={75} fill='none' viewBox='0 0 24 24' strokeWidth={0.25} stroke='var(--primary)' className={styles.write_img}>
									<path strokeLinecap='round' strokeLinejoin='round' d='M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z' />
								</svg>
							)} */}
							<SvgImages ind={index} bUrl={imgApiUrl?.profileImg} logo={comment?.customer?.vet_dvm_profile_image} name={comment?.customer?.first_name} width={75} height={75}>
								<svg xmlns='http://www.w3.org/2000/svg' width={75} fill='none' viewBox='0 0 24 24' strokeWidth={0.25} stroke='var(--primary)' className={styles.write_img}>
									<path strokeLinecap='round' strokeLinejoin='round' d='M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z' />
								</svg>
							</SvgImages>

							{/* content */}
							<div className={styles.comment_text}>
								<span>
									{comment?.customer?.first_name} {comment?.customer?.last_name}
								</span>
								<p>{comment?.comment}</p>
							</div>
						</div>
					)
				)
			})}
		</section>
	)
}

export default Comments
