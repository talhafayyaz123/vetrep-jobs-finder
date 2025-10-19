'use client'
import React, { useContext, useState } from 'react'
import { useForm } from 'react-hook-form'
import styles from './ChangePassword.module.css'
import Message from '@/components/UI/Message/Message'
import { LiteLoader } from '@/components/Loader/Loader'
import { GlobalProvider } from '@/context/AppProvider'
import DashboardHeading from '@/components/UI/Dashboard/DashboardHeading/DashboardHeading'
import { fetchPassword } from '@/actions/Dashboard/ChangePassword/changePassword'
import { useRouter } from 'next/navigation'
import { signOut } from 'next-auth/react'
// import MetaTags from '../../../UI/MetaTags/MetaTags'

const ChangePassword = () => {
	const [showPassword, setshowPassword] = useState('password')
	const [showPassword1, setshowPassword1] = useState('password')
	const [showCurrentPassword, setshowCurrentPassword] = useState('password')
	const [showCurrentEyeIcon, setshowCurrentEyeIcon] = useState(true)
	const [showEyeIcon, setshowEyeIcon] = useState(true)
	const [showEyeIcon1, setshowEyeIcon1] = useState(true)
	const [resMsg, setresMsg] = useState('')
	const [changeSuccess, setchangeSuccess] = useState(false)
	const [fromSubmit, setfromSubmit] = useState(false)
	const [changeError, setchangeError] = useState(false)
	const [btndisabled, setbtndisabled] = useState(false)
	const [loading, setloading] = useState(false)
	const [formSuccess, setformSuccess] = useState(false)

	const { loginUser, setloginUser, setactiveProvider, setredirectedToJobProfilePages } = useContext(GlobalProvider)
	const router = useRouter()

	const {
		register,
		formState: { errors },
		getValues,
		watch,
		handleSubmit,
		reset
	} = useForm()

	const onSubmit = async (data) => {
		const { currentPassword, newPassword, confirm_password } = data

		setbtndisabled(true)
		setloading(true)
		// function start
		const payload = {
			email: loginUser?.email,
			current_password: currentPassword,
			password: newPassword,
			confirm_password: confirm_password
		}
		const res = await fetchPassword(payload)

		// function ends
		setloading(false)
		setbtndisabled(false)
		setchangeSuccess(true)
		setresMsg(res?.message)
		setformSuccess(res?.success === true ? true : false)
		setfromSubmit(true)
		if (res?.success) {
			reset()
			setTimeout(() => {
				signOut({ redirect: false })
				setloginUser({})
				setactiveProvider(null)
				setredirectedToJobProfilePages(false)
				router?.push('/?auth=false')
			}, 1500)
		}
	}

	const showCurrentPasswordHandler = () => {
		setshowCurrentPassword(null)
		setshowCurrentEyeIcon(false)
	}

	const hideCurrentPasswordHandler = () => {
		setshowCurrentPassword('password')
		setshowCurrentEyeIcon(true)
	}

	const showPasswordHandler = () => {
		setshowPassword(null)
		setshowEyeIcon(false)
	}

	const hidePasswordHandler = () => {
		setshowPassword('password')
		setshowEyeIcon(true)
	}

	const showPasswordHandler1 = () => {
		setshowPassword1(null)
		setshowEyeIcon1(false)
	}

	const hidePasswordHandler1 = () => {
		setshowPassword1('password')
		setshowEyeIcon1(true)
	}

	return (
		<>
			{/* <MetaTags title={`Change Password - Dashboard -  DVM Central`} description={`Securely update your account's password hassle-free within the DVM Central dashboard for enhanced security.`} /> */}
			<DashboardHeading h_text1={'Change Password!'} />
			<div className={styles.form_main_wrapper}>
				{/* <h5>Change Password</h5> */}
				{fromSubmit && <Message className={styles.msg} resMsg={resMsg} formSuccess={formSuccess} />}

				{/* form */}
				<form onSubmit={handleSubmit(onSubmit)} className={styles.form_wrapper}>
					<div className={styles.wrapper}>
						<div className={styles.fields_wrapper}>
							<div className={styles.inner_wrapper}>
								<label htmlFor='currentPassword'>
									Current Password <span className='red-color'>*</span>
								</label>
								{errors.currentPassword?.type === 'required' && (
									<div className={styles.error_msg} role='alert'>
										Required
									</div>
								)}
							</div>

							<div className={styles.inner_wrapper}>
								<input
									{...register('currentPassword', { required: true })}
									aria-invalid={errors.currentPassword ? 'true' : 'false'}
									className={`${styles.input} ${errors.currentPassword ? 'input-error' : undefined} ${styles.password_input}`}
									type={showCurrentPassword}
									placeholder='Enter your current password'
								/>
								{showCurrentEyeIcon ? (
									<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='var(--blue-color)' className={styles.eye_icon} onClick={() => showCurrentPasswordHandler()}>
										<path d='M3.53 2.47a.75.75 0 00-1.06 1.06l18 18a.75.75 0 101.06-1.06l-18-18zM22.676 12.553a11.249 11.249 0 01-2.631 4.31l-3.099-3.099a5.25 5.25 0 00-6.71-6.71L7.759 4.577a11.217 11.217 0 014.242-.827c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113z' />
										<path d='M15.75 12c0 .18-.013.357-.037.53l-4.244-4.243A3.75 3.75 0 0115.75 12zM12.53 15.713l-4.243-4.244a3.75 3.75 0 004.243 4.243z' />
										<path d='M6.75 12c0-.619.107-1.213.304-1.764l-3.1-3.1a11.25 11.25 0 00-2.63 4.31c-.12.362-.12.752 0 1.114 1.489 4.467 5.704 7.69 10.675 7.69 1.5 0 2.933-.294 4.242-.827l-2.477-2.477A5.25 5.25 0 016.75 12z' />
									</svg>
								) : (
									<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='var(--blue-color)' className={styles.eye_icon} onClick={() => hideCurrentPasswordHandler()}>
										<path d='M12 15a3 3 0 100-6 3 3 0 000 6z' />
										<path
											fillRule='evenodd'
											d='M1.323 11.447C2.811 6.976 7.028 3.75 12.001 3.75c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113-1.487 4.471-5.705 7.697-10.677 7.697-4.97 0-9.186-3.223-10.675-7.69a1.762 1.762 0 010-1.113zM17.25 12a5.25 5.25 0 11-10.5 0 5.25 5.25 0 0110.5 0z'
											clipRule='evenodd'
										/>
									</svg>
								)}
							</div>
						</div>
					</div>

					<div className={styles.wrapper}>
						<div className={styles.fields_wrapper}>
							<div className={styles.inner_wrapper}>
								<label htmlFor='newPassword'>
									New Password <span className='red-color'>*</span>
								</label>
								{errors.newPassword?.type === 'required' && (
									<div className={styles.error_msg} role='alert'>
										Required
									</div>
								)}
								{errors.newPassword?.message && (
									<div className={styles.error_msg} role='alert'>
										{errors.newPassword?.message}
									</div>
								)}
							</div>

							<div className={styles.inner_wrapper}>
								<input
									{...register('newPassword', {
										required: true,
										minLength: { value: 8, message: 'Min 8 characters allowed' }
									})}
									aria-invalid={errors.newPassword ? 'true' : 'false'}
									className={`${styles.input} ${styles.password_input} ${errors.newPassword ? 'input-error' : undefined}`}
									type={showPassword}
									placeholder='Enter your new password'
								/>
								{showEyeIcon ? (
									<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='var(--blue-color)' className={styles.eye_icon} onClick={() => showPasswordHandler()}>
										<path d='M3.53 2.47a.75.75 0 00-1.06 1.06l18 18a.75.75 0 101.06-1.06l-18-18zM22.676 12.553a11.249 11.249 0 01-2.631 4.31l-3.099-3.099a5.25 5.25 0 00-6.71-6.71L7.759 4.577a11.217 11.217 0 014.242-.827c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113z' />
										<path d='M15.75 12c0 .18-.013.357-.037.53l-4.244-4.243A3.75 3.75 0 0115.75 12zM12.53 15.713l-4.243-4.244a3.75 3.75 0 004.243 4.243z' />
										<path d='M6.75 12c0-.619.107-1.213.304-1.764l-3.1-3.1a11.25 11.25 0 00-2.63 4.31c-.12.362-.12.752 0 1.114 1.489 4.467 5.704 7.69 10.675 7.69 1.5 0 2.933-.294 4.242-.827l-2.477-2.477A5.25 5.25 0 016.75 12z' />
									</svg>
								) : (
									<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='var(--blue-color)' className={styles.eye_icon} onClick={() => hidePasswordHandler()}>
										<path d='M12 15a3 3 0 100-6 3 3 0 000 6z' />
										<path
											fillRule='evenodd'
											d='M1.323 11.447C2.811 6.976 7.028 3.75 12.001 3.75c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113-1.487 4.471-5.705 7.697-10.677 7.697-4.97 0-9.186-3.223-10.675-7.69a1.762 1.762 0 010-1.113zM17.25 12a5.25 5.25 0 11-10.5 0 5.25 5.25 0 0110.5 0z'
											clipRule='evenodd'
										/>
									</svg>
								)}
							</div>
						</div>
					</div>

					<div className={styles.wrapper}>
						<div className={styles.fields_wrapper}>
							<div className={styles.inner_wrapper}>
								<label htmlFor='confirm_password'>
									Password Confirmation <span className='red-color'>*</span>
								</label>
								{errors.confirm_password?.type === 'required' && (
									<div className={styles.error_msg} role='alert'>
										Required
									</div>
								)}
								{errors.confirm_password?.message && (
									<div className={styles.error_msg} role='alert'>
										{errors.confirm_password?.message}
									</div>
								)}
								{watch('confirm_password') !== watch('newPassword') && getValues('confirm_password') ? (
									<div className={styles.error_msg} role='alert'>
										Password not matched
									</div>
								) : null}
							</div>

							<div className={styles.inner_wrapper}>
								<input
									{...register('confirm_password', { required: true })}
									aria-invalid={errors.confirm_password ? 'true' : 'false'}
									className={`${styles.input} ${styles.password_input} ${!errors.confirm_password && watch('confirm_password') === watch('newPassword') ? undefined : 'input-error'}`}
									type={showPassword1}
									placeholder='Enter your password'
								/>
								{showEyeIcon1 ? (
									<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='var(--blue-color)' className={styles.eye_icon} onClick={() => showPasswordHandler1()}>
										<path d='M3.53 2.47a.75.75 0 00-1.06 1.06l18 18a.75.75 0 101.06-1.06l-18-18zM22.676 12.553a11.249 11.249 0 01-2.631 4.31l-3.099-3.099a5.25 5.25 0 00-6.71-6.71L7.759 4.577a11.217 11.217 0 014.242-.827c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113z' />
										<path d='M15.75 12c0 .18-.013.357-.037.53l-4.244-4.243A3.75 3.75 0 0115.75 12zM12.53 15.713l-4.243-4.244a3.75 3.75 0 004.243 4.243z' />
										<path d='M6.75 12c0-.619.107-1.213.304-1.764l-3.1-3.1a11.25 11.25 0 00-2.63 4.31c-.12.362-.12.752 0 1.114 1.489 4.467 5.704 7.69 10.675 7.69 1.5 0 2.933-.294 4.242-.827l-2.477-2.477A5.25 5.25 0 016.75 12z' />
									</svg>
								) : (
									<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='var(--blue-color)' className={styles.eye_icon} onClick={() => hidePasswordHandler1()}>
										<path d='M12 15a3 3 0 100-6 3 3 0 000 6z' />
										<path
											fillRule='evenodd'
											d='M1.323 11.447C2.811 6.976 7.028 3.75 12.001 3.75c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113-1.487 4.471-5.705 7.697-10.677 7.697-4.97 0-9.186-3.223-10.675-7.69a1.762 1.762 0 010-1.113zM17.25 12a5.25 5.25 0 11-10.5 0 5.25 5.25 0 0110.5 0z'
											clipRule='evenodd'
										/>
									</svg>
								)}
							</div>
						</div>
					</div>

					<div className={styles.inner_wrapper}>
						<button disabled={btndisabled} type='submit' className={`${styles.btn} blue-btn`}>
							Update Password
							{loading && <LiteLoader className={styles.submit_loader} />}
						</button>
					</div>
				</form>
			</div>
		</>
	)
}

export default ChangePassword
