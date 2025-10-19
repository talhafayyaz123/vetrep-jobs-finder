import './reset.css'
import './globals.css'
import { Jost } from 'next/font/google'
import LayoutWrapper from '@/components/LayoutWrapper/LayoutWrapper'
import AuthProvider from '@/components/AuthProvider'

const jost = Jost({
	subsets: ['latin'],
	variable: '--font-jost',
	weight: ['400', '500', '600', '700'] // Adjust weights as needed,
	// display: 'swap'
})

export const metadata = {
	metadataBase: 'https://www.vetrepfinder.com',
	icons: {
		icon: ['/favicon.ico?v=4'],
		apple: ['/apple-touch-icon.png?v=4'],
		shortcut: ['/apple-touch-icon.png']
	},
	// icons: {
	// 	icon: [
	// 		{
	// 			rel: 'icon',
	// 			type: 'image/ico',
	// 			url: 'favicon.ico'
	// 		},
	// 		{
	// 			rel: 'icon',
	// 			type: 'image/png',
	// 			sizes: '16x16',
	// 			url: 'favicon-16x16.png'
	// 		},
	// 		{
	// 			rel: 'icon',
	// 			type: 'image/png',
	// 			sizes: '32x32',
	// 			url: 'favicon-32x32.png'
	// 		},
	// 		{
	// 			rel: 'apple-touch-icon',
	// 			sizes: '180x180',
	// 			url: 'apple-touch-icon.png'
	// 		},
	// 		{
	// 			rel: 'icon',
	// 			type: 'image/png',
	// 			sizes: '192x192',
	// 			url: 'android-chrome-192x192.png'
	// 		},
	// 		{
	// 			rel: 'icon',
	// 			type: 'image/png',
	// 			sizes: '512x512',
	// 			url: 'android-chrome-512x512.png'
	// 		}
	// 	]
	// },

	manifest: 'site.webmanifest'
}

export default function RootLayout({ children }) {
	return (
		<html lang='en'>
			<body className={`${jost.variable}`}>
				<AuthProvider>
					<LayoutWrapper>{children}</LayoutWrapper>
				</AuthProvider>
			</body>
		</html>
	)
}
