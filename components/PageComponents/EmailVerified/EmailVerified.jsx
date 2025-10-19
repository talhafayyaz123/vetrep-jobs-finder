'use client'
import Image from 'next/image'
import React, { useEffect } from 'react'
import styles from './EmailVerified.module.css'
import emailIcon from '@/public/icons/email.svg'
import Link from 'next/link'
import { gsap } from 'gsap/dist/gsap'
import { useSearchParams } from 'next/navigation'

const EmailVerified = () => {
	const params = useSearchParams()
	console.log('params', params.get('type'))

	const animation = async () => {
		let errorTl = gsap.timeline()

		errorTl
			.set('.container', {
				autoAlpha: 1,
				delay: 0.5
			})

			.fromTo(
				'.img-wrapper',
				{
					y: 75,
					autoAlpha: 0
				},
				{
					y: 0,
					autoAlpha: 1,
					ease: 'back(2)',
					duration: 1
				},
				'70%'
			)

			.fromTo(
				'.container h1, .container h2, .container p, .container a div ',
				{
					y: 25,
					autoAlpha: 0
				},
				{
					y: 0,
					autoAlpha: 1,
					stagger: 0.2
				}
			)
	}

	useEffect(() => {
		animation()
	}, [])

	return (
		<section className='sec-p'>
			<div className={`${styles.container} sec-container container`}>
				<div className='img-wrapper'>
					<Image priority width={267} height={150} src={emailIcon} alt='Email verified' />
				</div>
				<h1 className='primary-color'>{`Congratulations!`}</h1>
				<h2>{`
				Welcome to VetRepFinder`}</h2>

				<p className='gray-color'>Your email has verified and you can sign-in now.</p>

				{params.get('type') === 'vendor' ? (
					<a href={process.env.NEXT_PUBLIC_APP_ENV === 'dev' ? 'https://dev.hiring.vetrepfinder.com/login' : process.env.NEXT_PUBLIC_APP_ENV === 'qa' ? 'https://qa.hiring.vetrepfinder.com/login' : 'https://hiring.vetrepfinder.com/login'} target='_blank' className={styles.btn}>
						<div>
							<button className='blue-btn'>Proceed to Sign In</button>
						</div>
					</a>
				) : (
					<Link href='/?auth=false' className={styles.btn}>
						<div>
							<button className='blue-btn'>Proceed to Sign In</button>
						</div>
					</Link>
				)}
			</div>
		</section>
	)
}

export default EmailVerified
