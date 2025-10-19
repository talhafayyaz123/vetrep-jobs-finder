import React, { useContext, useState } from 'react'
import styles from './NewsForm.module.css'
import { useForm } from 'react-hook-form'
import { LiteLoader } from '@/components/Loader/Loader'
import Message from '@/components/UI/Message/Message'
import { GlobalProvider } from '@/context/AppProvider'
import { lockScroll, unlockScroll } from '@/utils/scrollLock'
import { fetchComments } from '@/actions/News/Comments/comments'

const NewsForm = ({ data, setallcomments }) => {
	const { loginUser, setshowLoginModal } = useContext(GlobalProvider)
	const { id } = data
	const [loading, setloading] = useState(false)
	const [btndisabled, setbtndisabled] = useState(false)
	const [submitmsg, setsubmitmsg] = useState('')
	const [showcommentResMsg, setshowcommentResMsg] = useState(false)

	const {
		register,
		formState: { errors },
		handleSubmit,
		reset
	} = useForm()

	const submitHandler = async (e) => {
		e.preventDefault()
		await handleSubmit(onSubmit)()
	}

	const onSubmit = async (data) => {
		const { subject, comment } = data
		setbtndisabled(true)
		setloading(true)

		const reqData = {
			customer_id: loginUser?.id,
			blog_id: id,
			name: `${loginUser?.first_name} ${loginUser?.last_name}`,
			email: loginUser?.email,
			subject,
			comment,
			job_comment_type: 'vet-rep-finder'
		}

		// comment api
		const res = await fetchComments(reqData)

		setsubmitmsg(res?.message)

		setloading(false)
		setbtndisabled(false)
		reset()
		setshowcommentResMsg(true)
		unlockScroll()

		setTimeout(() => {
			setshowcommentResMsg(false)
			setallcomments((comments) => [res?.comment, ...comments])
		}, 3000)
	}

	return (
		<section>
			<div className={styles.form_main_wrapper}>
				<h5>Leave your thought here</h5>

				<form className={styles.form_wrapper}>
					{/* <div className={styles.wrapper}>
						<div className={styles.fields_wrapper}>
							<div className={styles.inner_wrapper}>
								<label htmlFor='name'>
									Your Name <span>*</span>
								</label>
								{errors.name?.type === 'required' && (
									<div className={styles.error_msg} role='alert'>
										required
									</div>
								)}
								{errors.name?.message && (
									<div className={styles.error_msg} role='alert'>
										{errors.name?.message}
									</div>
								)}
							</div>

							<input
								{...register('name', {
									required: true,
									minLength: { value: 2, message: 'Min 2 characters' },
									maxLength: { value: 40, message: 'Max 40 characters' },
									pattern: {
										value: /^[\s]*[A-Za-z]+[A-Za-z\s]*$/,
										message: 'Enter valid name'
									}
								})}
								aria-invalid={errors.name ? 'true' : 'false'}
								className={`${styles.input} ${errors.name ? 'input-error' : undefined}`}
								minLength='2'
								maxLength='40'
								type='text'
								placeholder='Name'
							/>
						</div>

						<div className={styles.fields_wrapper}>
							<div className={styles.inner_wrapper}>
								<label htmlFor='email'>
									Contact Email <span>*</span>
								</label>
								{errors.email?.type === 'required' && (
									<div className={styles.error_msg} role='alert'>
										required
									</div>
								)}
								{errors.email?.message && (
									<div className={styles.error_msg} role='alert'>
										{errors.email?.message}
									</div>
								)}
							</div>

							<input
								{...register('email', {
									required: true,
									pattern: {
										value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
										message: 'Enter valid email'
									}
								})}
								aria-invalid={errors.email ? 'true' : 'false'}
								className={`${styles.input} ${errors.email ? 'input-error' : undefined}`}
								type='email'
								placeholder='Email'
							/>
						</div>
					</div> */}

					<div className={styles.fields_wrapper}>
						<div className={styles.inner_wrapper}>
							<label htmlFor='subject'>
								Subject <span>*</span>
							</label>
							{errors.subject?.type === 'required' && (
								<div className={styles.error_msg} role='alert'>
									Required
								</div>
							)}
							{errors.subject?.message && (
								<div className={styles.error_msg} role='alert'>
									{errors.subject?.message}
								</div>
							)}
						</div>

						<input
							{...register('subject', {
								required: true,
								minLength: { value: 2, message: 'Min 2 characters' },
								maxLength: { value: 40, message: 'Max 40 characters' },
								pattern: {
									value: /^[\s]*[A-Za-z]+[A-Za-z\s]*$/,
									message: 'Enter valid subject'
								}
							})}
							aria-invalid={errors.subject ? 'true' : 'false'}
							className={`${styles.input} ${errors.subject ? 'input-error' : undefined}`}
							minLength='2'
							maxLength='40'
							type='text'
							placeholder='Subject'
						/>
					</div>

					<div className={styles.fields_wrapper}>
						<div className={styles.inner_wrapper}>
							<label htmlFor='comment'>
								Your Message <span>*</span>
							</label>
							{errors.comment?.type === 'required' && (
								<div className={`${styles.error_msg} ${styles.msg_error_msg}`} role='alert'>
									Required
								</div>
							)}
							{errors.comment?.message && (
								<div className={styles.error_msg} role='alert'>
									{errors.comment?.message}
								</div>
							)}
						</div>

						<textarea
							{...register('comment', {
								required: true,
								minLength: { value: 2, message: 'Min 2 characters' },
								pattern: { value: /.*\S.*/, message: 'Enter something' }
							})}
							aria-invalid={errors.comment ? 'true' : 'false'}
							className={`${styles.textarea} ${errors.comment ? 'input-error' : undefined} transition`}
							min={2}
							placeholder='Message'
						/>
					</div>

					{showcommentResMsg && <Message className={styles.res_msg} formSuccess={true} resMsg={submitmsg} />}
					{loginUser?.id === undefined ? (
						<button type='button' className={`${styles.btn} white-color`} onClick={() => (setshowLoginModal(true), lockScroll())}>
							Login for Submit
						</button>
					) : (
						<button disabled={btndisabled} type='submit' className={`${styles.btn} white-color`} onClick={(e) => submitHandler(e)}>
							Submit
							{loading && <LiteLoader className={styles.submit_loader} />}
						</button>
					)}
				</form>
			</div>
		</section>
	)
}

export default NewsForm
