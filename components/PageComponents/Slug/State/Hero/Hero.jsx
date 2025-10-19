import React from 'react'
import styles from './Hero.module.css'
import weather from '@/public/state/weather.png'
import Image from 'next/image'
import { imgApiUrl } from '@/utils/config'

const Hero = ({ data }) => {
	return (
		<div className={`${styles.job_wrapper} `}>
			<Image priority placeholder='blur' blurDataURL={data?.banner_image} src={data?.banner_image} alt={data?.name} fill sizes='100vw' />

			<div className={`${styles.inner_sec} sec-container`}>
				<div className={styles.card_wrapper}>
					<div className={styles.weather}>
						<Image src={weather} alt={weather} width={50} height={50} priority />
						<span>34 C Partly Sunny</span>
					</div>

					<div className={styles.state_text}>
						<h1>Find Your Perfect Role in {data?.name}</h1>
						<p> VetRep Finder helps you discover on-demand veterinary sales job opportunities across the {data?.name} state. Easily find local sales roles suited to your schedule and expertise, all in one convenient platform.</p>
					</div>
				</div>
			</div>
		</div>
	)
}

export default Hero
