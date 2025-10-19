'use client'
import React, { useEffect, useState } from 'react'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'
import BackToTop from '@/components/PageComponents/BackToTop/BackToTop'
import { usePathname } from 'next/navigation'
import { AppProvider } from '@/context/AppProvider'
import Offline from './Offline/Offline'

const LayoutWrapper = ({ children }) => {
	const pathname = usePathname()

	const [network, setnetwork] = useState(true)
	const [online, setonline] = useState(true)

	useEffect(() => {
		setonline(window.navigator.onLine)
	}, [])

	useEffect(() => {
		window.addEventListener('offline', () => {
			setonline(window.navigator.onLine)
			setnetwork(false)
		})

		window.addEventListener('online', () => {
			setonline(window.navigator.onLine)
			setnetwork(true)
		})

		//when page change move to top
		// window.scrollTo({ top: 0, behavior: 'smooth' })
		// console.log('route change')
	}, [pathname])
	return online && network ? (
		<AppProvider>
			{!pathname?.includes('/video-meeting') && <Navbar />}
			<main>
				{children}
				<BackToTop />
			</main>
			{!pathname?.includes('/video-meeting') && <Footer />}
		</AppProvider>
	) : (
		<Offline />
	)
}

export default LayoutWrapper
