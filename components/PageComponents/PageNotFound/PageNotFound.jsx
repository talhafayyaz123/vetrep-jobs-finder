'use client'
import Link from 'next/link'
import React, { useEffect } from 'react'
import styles from './PageNotFound.module.css'
import Image from 'next/image'
import boy from '@/public/boy.png'
import { gsap } from 'gsap/dist/gsap'

const PageNotFound = () => {
	const animation = async () => {
		let errorTl = gsap.timeline()

		errorTl
			.set('.container', {
				autoAlpha: 1,
				delay: 0.5
			})

			.fromTo(
				'.content h1 span',
				{
					y: 50,
					autoAlpha: 0
				},
				{
					y: 0,
					autoAlpha: 1,
					stagger: 0.075,
					ease: 'back.out(5)'
				}
			)

			.fromTo(
				'.content h2',
				{
					y: 20,
					autoAlpha: 0
				},
				{
					y: 0,
					autoAlpha: 1
				},
				'<70%'
			)

			.fromTo(
				'.content a div',
				{
					y: 25,
					autoAlpha: 0
				},
				{
					y: 0,
					autoAlpha: 1
				},
				'<70%'
			)

			.fromTo(
				'.error span:first-of-type',
				{
					x: -100,
					autoAlpha: 0
				},
				{
					x: 0,
					autoAlpha: 1,
					ease: 'back.out(2)',
					duration: 1
				}
			)
			.fromTo(
				'.error span:nth-of-type(2)',
				{
					y: 100,
					autoAlpha: 0
				},
				{
					y: 0,
					autoAlpha: 1,
					// ease: 'back.out(2)',
					duration: 1
				},
				'<'
			)
			.fromTo(
				'.error span:last-of-type',
				{
					x: 100,
					autoAlpha: 0
				},
				{
					x: 0,
					autoAlpha: 1,
					ease: 'back.out(2)',
					duration: 1
				},
				'<'
			)

			.fromTo(
				'.boy',
				{
					y: -100,
					autoAlpha: 0
				},
				{
					y: 0,
					autoAlpha: 1,
					// ease: 'back.out(2)',
					duration: 1
				},
				'<'
			)
	}

	useEffect(() => {
		animation()
	}, [])

	return (
		<section className='sec-container'>
			<div className={`${styles.container} container sec-p`}>
				<div className={`content ${styles.content}`}>
					<h1>
						<span>!</span>
						<span className='blue-color'>O</span>
						<span>O</span>
						<span className='blue-color'>P</span>
						<span>S</span>
					</h1>
					<h2 className='gray-color'>The requested page cannot be found.</h2>

					<Link href={'/'}>
						<div>
							<button className='blue-btn'>Back To Home</button>
						</div>
					</Link>
				</div>
				<div className={`error ${styles.error}`}>
					<h2 className='gray-color'>
						<Image priority className={`boy ${styles.boy}`} src={boy} alt='404' />
						<span className='blue-color'>4</span>
						<span>0</span>
						<span className='blue-color'>4</span>
					</h2>
				</div>
			</div>
		</section>
	)
}

export default PageNotFound
