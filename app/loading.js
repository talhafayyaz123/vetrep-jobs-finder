'use client'
import { useEffect } from 'react'
import CategoryDetailLoader from '@/components/LoaderComponents/CategoryDetailLoader/CategoryDetailLoader'
import CategoryListLoader from '@/components/LoaderComponents/CategoryListLoader/CategoryListLoader'
import CompanyDetailLoader from '@/components/LoaderComponents/CompanyDetailLoader/CompanyDetailLoader'
import CompanyListingLoader from '@/components/LoaderComponents/CompanyListingLoader/CompanyListingLoader'
import DashboardLayoutLoader from '@/components/LoaderComponents/DashboardLayoutLoader/DashboardLayoutLoader'
import HomeLoader from '@/components/LoaderComponents/HomeLoader/HomeLoader'
import JobsDetailLoader from '@/components/LoaderComponents/JobsDetailLoader/JobsDetailLoader'
import JobsListingLoader from '@/components/LoaderComponents/JobsListingLoader/JobsListingLoader'
import NewsDetailLoader from '@/components/LoaderComponents/NewsDetailLoader/NewsDetailLoader'
import NewsListingLoader from '@/components/LoaderComponents/NewsListingLoader/NewsListingLoader'
import ProfileLayoutLoader from '@/components/LoaderComponents/ProfileLayoutLoader/ProfileLayoutLoader'
import StateDetailLoader from '@/components/LoaderComponents/StateDetailLoader/StateDetailLoader'
import StateListingLoader from '@/components/LoaderComponents/StateListingLoader/StateListingLoader'
import styles from './loading.module.css' // Import styles for the loader
import { usePathname } from 'next/navigation'
import AboutusLoader from '@/components/LoaderComponents/AboutusLoader/AboutusLoader'
import FAQsLoader from '@/components/LoaderComponents/FAQsLoader/FAQsLoader'
import TermsofUseLoader from '@/components/LoaderComponents/TermsofUseLoader/TermsofUseLoader'

export default function Loading() {
	const pathname = usePathname()

	useEffect(() => {
		window.scrollTo({ top: 0 })
	}, [pathname])

	return (
		<div className={styles.loadingContainer}>
			{pathname === `/` && <HomeLoader />}
			{pathname === `/vet-rep-jobs` && <JobsListingLoader />}
			{pathname === `/news` && <NewsListingLoader />}
			{pathname === `/all-states` && <StateListingLoader />}
			{pathname === `/categories` && <CategoryListLoader />}
			{pathname === `/companies` && <CompanyListingLoader />}
			{pathname === `/about-us` && <AboutusLoader />}
			{pathname === `/faqs` && <FAQsLoader />}
			{(pathname === `/terms-of-use` || pathname === `/privacy-policy`) && <TermsofUseLoader />}

			{/* detail pages */}
			{pathname?.includes('/vet-rep-jobs/') && <JobsDetailLoader />}
			{pathname?.includes('/news/') && <NewsDetailLoader />}
			{pathname?.includes('/all-states/') && <StateDetailLoader />}
			{pathname?.includes('/categories/') && <CategoryDetailLoader />}
			{pathname?.includes('/companies/') && <CompanyDetailLoader />}

			{/* profile */}
			{pathname?.includes('vt') && <ProfileLayoutLoader />}

			{/* dashboard  */}
			{pathname?.includes('dashboard') && <DashboardLayoutLoader />}
		</div>
	)
}
