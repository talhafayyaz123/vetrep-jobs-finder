'use client'
import React, { useEffect } from 'react'
import styles from './ErrorComponent.module.css'
import Image from 'next/image'
import boy from '@/public/boy.png'
import { gsap } from 'gsap/dist/gsap'

const ErrorComponent = () => {
	const animation = async () => {
		let errorTl = gsap.timeline()

		errorTl
			.set('.error-wrapper', {
				autoAlpha: 1,
				delay: 0.5
			})

			.fromTo(
				'.img-wrapper',
				{
					y: 50,
					// autoAlpha: 0,
					scaleY: 1.5,
					transformOrigin: 'top'
				},
				{
					y: 0,
					// autoAlpha: 1,
					ease: 'back(2)',
					duration: 1.25,
					scaleY: 1,
					transformOrigin: 'bottom'
				}
			)

			.fromTo(
				'.error-wrapper h1 span:not(.img-wrapper span)',
				{
					y: -50,
					autoAlpha: 0
				},
				{
					y: 0,
					autoAlpha: 1,
					stagger: {
						from: 'center',
						each: 0.05
					},
					ease: 'back.out(5)',
					duration: 1
				},
				'<'
			)

			.fromTo(
				'.error-wrapper h5 ',
				{
					y: 25,
					autoAlpha: 0
				},
				{
					y: 0,
					autoAlpha: 1
				}
			)
	}

	useEffect(() => {
		animation()
	}, [])

	return (
		<section className={`${styles.wrapper} error-wrapper sec-container`}>
			<div className='sec-m'>
				<h1>
					<span>E</span>
					<span>R</span>
					<span>R</span>
					<span>0</span>
					<span>R</span>
					<div className={`${styles.img_wrapper} img-wrapper`}>
						<Image priority src={boy} alt='Something went wrong' />
					</div>
				</h1>
				<h5 className='gray-color'>OOPS, it looks like, something went wrong...</h5>
			</div>
		</section>
	)
}

export default ErrorComponent
