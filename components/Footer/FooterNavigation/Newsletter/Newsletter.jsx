'use client'
import React, { useRef, useState } from 'react'
import styles from './Newsletter.module.css'
import Message from '@/components/UI/Message/Message'
import { LiteLoader } from '@/components/Loader/Loader'
import { subsEmail } from '@/actions/Newsletter/newsletter'

const Newsletter = () => {
	const [signupNewsLetterEmail, setsignupNewsLetterEmail] = useState('')
	const [btnDisabled, setbtnDisabled] = useState(false)
	const [loading, setLoading] = useState(false)
	const [showNewsletterResMsg, setshowNewsletterResMsg] = useState(false)
	const [newsLetterResMsg, setnewsLetterResMsg] = useState('')
	const [wrongEmail, setwrongEmail] = useState(false)
	const [emptyEmail, setemptyEmail] = useState(false)
	const newsletterInputRef = useRef(null)

	const signUpHandler = async (e) => {
		e.preventDefault()
		if (signupNewsLetterEmail.length < 1) {
			setemptyEmail(true)
			setwrongEmail(false)
			return
		}

		const emailValidation = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,3}$/i.test(signupNewsLetterEmail)
		if (!emailValidation) {
			setwrongEmail(true)
			setemptyEmail(false)
			return
		} else {
			setwrongEmail(false)
			setemptyEmail(false)
			setLoading(true)
			setbtnDisabled(true)

			const res = await subsEmail(signupNewsLetterEmail)

			setLoading(false)
			setbtnDisabled(false)
			setnewsLetterResMsg(res?.message)
			setshowNewsletterResMsg(true)
			setsignupNewsLetterEmail('')
			setTimeout(() => {
				setshowNewsletterResMsg(false)
			}, 3000)
			newsletterInputRef.current.value = ''
		}
	}

	return (
		<div className={styles.newsletters_wrapper}>
			<div className={styles.text_wrapper}>
				<h5 className='white-color'>Join Us On</h5>
				<p className='gray-color'>Stay ahead in veterinary sales—subscribe for updates. </p>
			</div>

			<form className={styles.newsletter_form}>
				{emptyEmail && <div className={`${styles.error} red-color`}>Email is required</div>}
				{wrongEmail && <div className={`${styles.error} red-color`}>Enter valid email</div>}
				{showNewsletterResMsg && <Message className={styles.res_msg} formSuccess={true} resMsg={newsLetterResMsg} />}
				<div className={`${styles.newsletters_input_wrapper} ${emptyEmail || wrongEmail ? 'check-box-error' : undefined}`}>
					<input ref={newsletterInputRef} type='email' placeholder='Email' onChange={(e) => setsignupNewsLetterEmail(e.target.value)} />
					<button type='submit' className={`${styles.subs_btn} primary-btn white-color`} onClick={(e) => signUpHandler(e)} disabled={btnDisabled} aria-label='submit'>
						<svg width={20} height={19} viewBox='0 0 16 17' fill='none' xmlns='http://www.w3.org/2000/svg' className='transition'>
							<path
								d='M12.0361 2.38176C11.9006 2.38176 11.7444 2.41822 11.5673 2.49114L0.786058 7.03801L0.817308 7.02239L0.692308 7.06926C0.598558 7.11093 0.515224 7.1578 0.442308 7.20989C0.317308 7.2828 0.218349 7.37655 0.145433 7.49114C0.0308494 7.66822 -0.0160256 7.85051 0.00480769 8.03801C0.0464744 8.31926 0.197516 8.55364 0.457933 8.74114C0.530849 8.79322 0.608974 8.84009 0.692308 8.88176L0.786058 8.91301L3.23918 9.74114L4.12981 12.663C4.21314 12.9338 4.3121 13.137 4.42668 13.2724C4.47877 13.3349 4.54127 13.3922 4.61418 13.4443L4.72356 13.4911H4.70793L4.78606 13.5068C4.90064 13.538 5.01522 13.5432 5.12981 13.5224C5.22356 13.512 5.30689 13.4859 5.37981 13.4443L5.48918 13.3818L6.94231 12.0536L9.36418 13.913L9.41106 13.9286C9.65064 14.0328 9.89543 14.0693 10.1454 14.038C10.3642 14.0068 10.5465 13.9338 10.6923 13.8193C10.8069 13.7255 10.9058 13.6161 10.9892 13.4911C11.0308 13.4182 11.0569 13.3609 11.0673 13.3193L11.0829 13.2724L12.9579 3.70989C13.01 3.44947 13.01 3.22551 12.9579 3.03801C12.9371 2.93384 12.8902 2.83489 12.8173 2.74114C12.7444 2.64739 12.6611 2.56926 12.5673 2.50676C12.4006 2.41301 12.2236 2.37134 12.0361 2.38176ZM11.9892 3.39739C11.9892 3.4078 11.9892 3.41822 11.9892 3.42864L10.1298 12.9755C10.109 12.9963 10.0881 13.0172 10.0673 13.038C10.0465 13.0588 10.0204 13.0693 9.98918 13.0693C9.95793 13.0693 9.90585 13.0536 9.83293 13.0224L6.87981 10.7568L5.09856 12.3818L5.47356 9.99114L10.3017 5.49114C10.385 5.4078 10.4319 5.35051 10.4423 5.31926C10.4527 5.28801 10.4527 5.27239 10.4423 5.27239H10.4267C10.4371 5.19947 10.4189 5.1578 10.372 5.14739C10.3251 5.13697 10.2704 5.14218 10.2079 5.16301L10.1298 5.19426L4.05168 8.97551V8.95989L1.11418 7.97551L11.9423 3.41301L11.9892 3.39739Z'
								fill='white'
							/>
						</svg>
						{loading && <LiteLoader className={styles.submit_loader} />}
					</button>
				</div>
			</form>
		</div>
	)
}

export default Newsletter
