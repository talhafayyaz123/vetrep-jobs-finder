'use client'
import React, { useContext, useEffect, useState } from 'react'
import styles from './VTContact.module.css'
import { Controller, useForm } from 'react-hook-form'
import PhoneInput from 'react-phone-input-2'
import { GlobalProvider } from '@/context/AppProvider'
import { useRouter } from 'next/navigation'
import 'react-phone-input-2/lib/bootstrap.css'
import Link from 'next/link'
import { LiteLoader } from '@/components/Loader/Loader'
import { fetchSteps } from '@/actions/VT/stepsData'

const VTContact = ({ userData }) => {
	const { user, user_job_preference } = userData

	const [loading, setloading] = useState(false)
	const [userPhone, setuserPhone] = useState('')
	const { loginUser, setuserNextStep, setuserData } = useContext(GlobalProvider)

	const router = useRouter()

	const {
		register,
		setValue,

		formState: { errors },
		handleSubmit,

		control,

		reset,
		clearErrors
	} = useForm({
		defaultValues: {
			first_name: user?.first_name ? user?.first_name : '',
			last_name: user?.last_name ? user?.last_name : '',
			email: user?.email ? user?.email : '',

			summary: user?.summary ? user?.summary : ''
		}
	})

	useEffect(() => {
		setuserPhone(user?.phone ? user?.phone : '')
	}, [])

	const onSubmit = async (data) => {
		window.scrollTo({
			top: 0,
			left: 0,
			behavior: 'smooth'
		})

		setloading(true)
		const formData = new FormData()
		formData.append('step', 'contact-information')
		formData.append('user_id', loginUser?.id)
		formData.append('first_name', data?.first_name)
		formData.append('last_name', data?.last_name)
		formData.append('email', data?.email)
		formData.append('phone', document.querySelector('.custom_number input').value)
		formData.append('summary', data?.summary)

		const res = await fetchSteps(formData)
		if (res?.success) {
			setuserData((prev) => ({
				...prev,
				first_name: res?.user?.first_name,
				last_name: res?.user?.last_name
			}))
			reset()
			router.push('/vt/experience')
		}

		setloading(false)
	}

	// nextstep
	useEffect(() => {
		setuserNextStep(user_job_preference?.next_step)
	}, [])

	return (
		<>
			<LiteLoader className={`${loading ? 'show-bd' : 'hide-bd'} modal-bg transition`} />

			<form onSubmit={handleSubmit(onSubmit)}>
				<div className={`${styles.heading} `} style={{ marginBottom: '1.5rem' }}>
					<h4 className='primary-color'>Contact Information</h4>
					<p className='gray-color'>Add your contact information here</p>
				</div>

				<div className={styles.fields_wrapper}>
					{/* first name */}
					<div className={styles.wrapper}>
						<div className={styles.inner_wrapper}>
							<label className='black-color' htmlFor={`first_name`}>
								First Name<span className='red-color'>*</span>
							</label>
							{/* {errors?.contact !== undefined && ( */}
							<>
								{errors?.first_name?.type === 'required' && (
									<div className={styles.error_msg} role='alert'>
										Required
									</div>
								)}
								{errors?.first_name?.message && (
									<div className={styles.error_msg} role='alert'>
										{errors?.first_name?.message}
									</div>
								)}
							</>
							{/* )} */}
						</div>

						<input
							{...register(`first_name`, {
								required: true,
								minLength: { value: 2, message: 'Min 2 characters' },
								maxLength: { value: 40, message: 'Max 40 characters' },
								pattern: {
									value: /^[\s]*[A-Za-z]+[A-Za-z\s]*$/,
									message: 'Enter valid name'
								}
							})}
							aria-invalid={errors.first_name ? 'true' : 'false'}
							className={`${styles.input} ${errors?.first_name ? 'input-error' : undefined}`}
							minLength='2'
							maxLength='40'
							type='text'
							placeholder='First Name'
						/>
					</div>

					{/* last name */}
					<div className={styles.wrapper}>
						<div className={styles.inner_wrapper}>
							<label className='black-color' htmlFor={`last_name`}>
								Last Name<span className='red-color'>*</span>
							</label>
							{/* {errors?.contact !== undefined && ( */}
							<>
								{errors?.last_name?.type === 'required' && (
									<div className={styles.error_msg} role='alert'>
										Required
									</div>
								)}
								{errors?.last_name?.message && (
									<div className={styles.error_msg} role='alert'>
										{errors?.last_name?.message}
									</div>
								)}
							</>
							{/* )} */}
						</div>

						<input
							{...register(`last_name`, {
								required: true,
								minLength: { value: 2, message: 'Min 2 characters' },
								maxLength: { value: 40, message: 'Max 40 characters' },
								pattern: {
									value: /^[\s]*[A-Za-z]+[A-Za-z\s]*$/,
									message: 'Enter valid name'
								}
							})}
							aria-invalid={errors.last_name ? 'true' : 'false'}
							className={`${styles.input} ${errors?.last_name ? 'input-error' : undefined}`}
							minLength='2'
							maxLength='40'
							type='text'
							placeholder='Last Name'
						/>
					</div>

					{/* email */}
					<div className={styles.wrapper}>
						<div className={styles.inner_wrapper}>
							<label className='black-color' htmlFor={`email`}>
								Contact Email<span className='red-color'>*</span>
							</label>

							{
								<>
									{errors?.email?.type === 'required' && (
										<div className={styles.error_msg} role='alert'>
											Required
										</div>
									)}
									{errors?.email?.message && (
										<div className={styles.error_msg} role='alert'>
											{errors?.email?.message}
										</div>
									)}
								</>
							}
						</div>

						<input
							{...register(`email`, {
								required: true,
								pattern: {
									value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
									message: 'Enter valid email'
								}
							})}
							aria-invalid={errors.email ? 'true' : 'false'}
							className={`${styles.input} ${errors?.email ? 'input-error' : undefined}`}
							type='email'
							placeholder='Email'
						/>
					</div>

					{/* phone */}
					<div className={styles.wrapper}>
						<div className={styles.inner_wrapper}>
							<label className='black-color' htmlFor={`phone`}>
								Phone Number<span className='red-color'>*</span>
							</label>

							{errors?.phone && (
								<div className={styles.error_msg} role='alert'>
									{userPhone?.length === 0 ? 'Required' : 'Enter valid number'}
								</div>
							)}
						</div>

						<Controller
							control={control}
							name={`phone`}
							rules={{
								validate: () => userPhone?.length >= 10
							}}
							render={({ field: { onBlur } }) => (
								<PhoneInput
									style={{ marginTop: '1rem' }}
									enableSearch={true}
									className={`custom_number ${errors?.phone ? 'error_number' : undefined}`}
									searchPlaceholder={'Search country'}
									searchNotFound={'No country found...'}
									placeholder='+1(201) 555-5555'
									onPaste={(e) => e.preventDefault()}
									aria-invalid={errors?.phone ? 'true' : 'false'}
									value={userPhone}
									country='us'
									onBlur={onBlur}
									onChange={(phone) => {
										setuserPhone(phone), setValue(`phone`, phone)
										phone.length === 11 && clearErrors(`phone`)
									}}
								/>
							)}
						/>
					</div>

					{/* summary */}
					<div className={`${styles.wrapper} ${styles.single_col}`}>
						<div className={styles.inner_wrapper}>
							<label className='black-color' htmlFor={`summary`}>
								Summary <span className='red-color'>*</span>
							</label>
							{
								<>
									{errors?.summary?.type === 'required' && (
										<div className={styles.error_msg} role='alert'>
											Required
										</div>
									)}
									{errors?.summary?.message && (
										<div className={styles.error_msg} role='alert'>
											{errors?.summary?.message}
										</div>
									)}
								</>
							}
						</div>

						<textarea
							{...register(`summary`, {
								required: true,
								minLength: { value: 2, message: 'Min 2 characters' },
								pattern: {
									value: /.*\S.*/,
									message: 'Enter something'
								}
							})}
							aria-invalid={errors?.summary ? 'true' : 'false'}
							className={`${styles.textarea} ${errors?.summary ? 'input-error' : undefined} transition`}
							placeholder='Summary'
							minLength={2}
						/>
					</div>
					<div className={styles.btns_wrapper}>
						<Link href='/vt/about'>
							<button type='button' className={`${styles.btn} ${styles.back_btn} white-btn orange-color`}>
								<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={3} stroke='var(--primary)' className='size-6'>
									<path strokeLinecap='round' strokeLinejoin='round' d='M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18' />
								</svg>
								Back
							</button>
						</Link>
						<button type='submit' className={`${styles.btn} blue-btn`}>
							Next
							<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={3} stroke='var(--white)'>
								<path strokeLinecap='round' strokeLinejoin='round' d='M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3' />
							</svg>
						</button>
					</div>
				</div>
			</form>
		</>
	)
}

export default VTContact
