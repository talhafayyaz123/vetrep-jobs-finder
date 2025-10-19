import React from 'react'
import styles from './Rights.module.css'
import Image from 'next/image'
import facebook from '@/public/icons/facebook.png'
import twitter from '@/public/icons/twitter.png'
import linkedin from '@/public/icons/linkedin.png'
import instagram from '@/public/icons/instagram.png'
import youtube from '@/public/icons/youtube.png'
import logoTech from '@/public/icons/logotech.png'
import Link from 'next/link'

const Rights = () => {
	const date = new Date()

	return (
		<div className={styles.copy_right_container}>
			<div className={`${styles.copy_right_wrapper} sec-container`}>
				<p className={styles.tech_logo}>
					<span>Designed & Developed By</span>{' '}
					<Link href='https://tecsolpro.com/' target='_blank' rel='noreferrer'>
						<Image src={logoTech} alt='techlogo' width={110} height={30} />
					</Link>
				</p>
				<div className={styles.socail_links}>
					<Link href='https://www.facebook.com/VetRepFinder' target='_blank' rel='noreferrer'>
						<Image src={facebook} alt='facebook' width={30} height={30} />
					</Link>

					<Link href='https://x.com/vetrepfinder' target='_blank' rel='noreferrer'>
						<Image src={twitter} alt='twitter' width={30} height={30} />
					</Link>

					<Link href='https://www.instagram.com/vetrepfinder/' target='_blank' rel='noreferrer'>
						<Image src={instagram} alt='instagram' width={30} height={30} />
					</Link>

					<Link href='https://www.linkedin.com/company/vetrep-finder' target='_blank' rel='noreferrer'>
						<Image src={linkedin} alt='linkedin' width={30} height={30} />
					</Link>

					<Link href='https://www.youtube.com/@VetRepFinder' target='_blank' rel='noreferrer'>
						<Image src={youtube} alt='youtube' width={30} height={30} />
					</Link>
				</div>
			</div>
		</div>
	)
}

export default Rights
