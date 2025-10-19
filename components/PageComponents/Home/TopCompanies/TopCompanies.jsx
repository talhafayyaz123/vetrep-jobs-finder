'use client'
import React from 'react'
import styles from './TopCompanies.module.css'
import { Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import CompanyCard from '@/components/UI/CompanyCard/CompanyCard'
import HeadingWithBtn from '@/components/UI/HeadingWithBtn/HeadingWithBtn'

const TopCompanies = ({ topCompanies }) => {
	return (
		<section className='sec-container'>
			<div className='sec-mt inner-sec-mb'>
				<HeadingWithBtn className={styles.heading_wrapper} hrf={'/companies'} h_text='Top Companies Registered' p_text='Showcasing the leading employers in veterinary sales' />

				<div className={`${styles.slider_wrapper} inner-sec-mt`}>
					<Swiper
						slidesPerView={1}
						slidesPerGroup={1}
						spaceBetween={20}
						className={'mySwiper'}
						pagination={{ type: 'bullets', clickable: true }}
						speed={1000}
						modules={[Pagination]}
						breakpoints={{
							1200: {
								slidesPerView: 4,
								slidesPerGroup: 4
							},
							992: {
								slidesPerView: 3,
								slidesPerGroup: 3
							},
							600: {
								slidesPerView: 2,
								slidesPerGroup: 2
							}
						}}
					>
						{topCompanies?.map((company) => {
							return (
								<SwiperSlide key={company?.id} className={styles.card}>
									<CompanyCard data={company} />
								</SwiperSlide>
							)
						})}
					</Swiper>
				</div>
			</div>
		</section>
	)
}

export default TopCompanies
