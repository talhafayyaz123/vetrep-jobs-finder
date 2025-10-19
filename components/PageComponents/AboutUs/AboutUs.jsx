'use client'

import React from 'react'
import styles from './AboutUs.module.css'
import Image from 'next/image'
import about from '@/public/about/about.png'
import exit from '@/public/about/exit.png'
import exit2 from '@/public/about/exit2.png'
import purpose from '@/public/about/purpose.png'
import heroImg from '@/public/about/hero-banner.png'

const AboutUs = () => {
	return (
		<>
			<div className={styles.hero_banner}>
				<Image src={heroImg} priority alt='about hero' fill sizes='100vw' />
				<div className='sec-container'>
					<div className={styles.banner_heading}>
						<h1 className='white-color'>About VetRep Finder</h1>
					</div>
				</div>
			</div>
			{/* about sec */}
			<div className='sec-m'>
				<div className='sec-container'>
					<div className={styles.about_wrapper}>
						<div className={styles.about_img}>
							<Image src={about} alt='about' fill sizes='(max-width: 800px) 100vw, 50vw' />
						</div>
						<div className={styles.about_content}>
							<h4>About Us</h4>
							<p className='gray-color'>
								Welcome to VetRep Finder, a platform created exclusively for veterinary sales representatives and the employers who rely on them. Our mission is simple: to create meaningful connections between top-tier veterinary sales professionals and forward-thinking employers, whether for
								short-term projects, contract work, whether for short-term projects, contract work, or part-time positions.
							</p>
							<p className='gray-color'>
								In the highly specialized world of veterinary sales, finding the right opportunity—or the right talent—can be challenging. At VetRep Finder, we simplify that process by bridging the gap between skilled sales professionals and leading employers who share a commitment to driving the
								veterinary industry forward.
							</p>
						</div>
					</div>
				</div>
			</div>

			{/*exit sec  */}
			<div className='sec-m'>
				<div className='sec-container'>
					<div className={styles.about_wrapper}>
						<div className={styles.about_content}>
							<h4>Why We Exist</h4>
							<p className='gray-color'>
								The veterinary sales field is the cornerstone of animal healthcare, enabling clinics and hospitals to access the tools, technologies, and pharmaceuticals they need to deliver exceptional care. However, this field often operates in the background, with limited resources dedicated to
								connecting its workforce with tailored opportunities.
							</p>
							<p className='gray-color'>VetRep Finder was born from the realization that veterinary sales representatives deserve a dedicated platform that understands their unique challenges, celebrates their expertise, and connects them with employers who recognize their value.</p>
						</div>
						<div className={styles.exit_img}>
							<Image src={exit} alt='exit' fill sizes='(max-width: 800px) 100vw, 50vw' />
						</div>
					</div>
				</div>
			</div>

			{/*exit2  */}
			<div className='sec-m'>
				<div className='sec-container'>
					<div className={styles.about_wrapper}>
						<div className={styles.exit2_img}>
							<Image src={exit2} alt='exit2' fill sizes='(max-width: 800px) 100vw, 50vw' />
						</div>
						<div className={styles.about_content}>
							<h4>What We Offer</h4>
							<p className='gray-color'>
								<span className={styles.st_span}>Tailored Opportunities:</span> Every job listing on VetRep Finder is specific to veterinary sales. From entry-level roles to senior positions, we cater to professionals at all stages of their careers.
							</p>
							<p className='gray-color'>
								<span className={styles.st_span}>Industry Insights:</span> We provide resources to help sales reps stay ahead—whether it’s insights into market trends, strategies for navigating the sales landscape, or tips for building strong client relationships.
							</p>
							<p className='gray-color'>
								<span className={styles.st_span}>Employer-First Solutions:</span> For employers, VetRep Finder simplifies the hiring process by connecting them with experienced, motivated professionals who understand the nuances of veterinary sales.
							</p>
							<p className='gray-color'>
								<span className={styles.st_span}>Networking and Growth:</span> Beyond jobs, we foster a community where veterinary sales professionals can share knowledge, exchange ideas, and build relationships that last.
							</p>
						</div>
					</div>
				</div>
			</div>

			{/* purpose */}
			<div className='sec-m'>
				<div className='sec-container'>
					<div className={styles.about_wrapper}>
						<div className={styles.about_content}>
							<h4>Uniting Passion and Purpose</h4>
							<p className='gray-color'>Veterinary sales representatives are the backbone of innovation in animal healthcare. They bring cutting-edge products to market, educate veterinary teams, and build partnerships that improve care standards nationwide.</p>
							<p className='gray-color'>At VetRep Finder, we understand the challenges and opportunities in this profession. Our commitment is to provide a platform that not only simplifies connections but also recognizes and elevates the vital role sales representatives play in the ecosystem.</p>

							<p className='gray-color'>We’re dedicated to helping professionals grow their careers and enabling employers to build strong, adaptable teams—because every connection contributes to a stronger veterinary industry.</p>
						</div>
						<div className={styles.purpose_img}>
							<Image src={purpose} alt='about' fill sizes='(max-width: 800px) 100vw, 50vw' />
						</div>
					</div>
				</div>
			</div>
		</>
	)
}

export default AboutUs
