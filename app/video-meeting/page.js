import VideoMeeting from '@/components/PageComponents/VideoMeeting/VideoMeeting'
import React from 'react'

//meta tags
// export async function generateMetadata() {
// 	return {
// 		title: '',
// 		description: '',
// 		keywords: '',
// 		author: 'GTechSources',
// 		alternates: {
// 			canonical: '/video-meeting'
// 		},
// 		openGraph: {
// 			title: '',
// 			description: '',
// 			url: 'https://vetrepfinder.com/video-meeting',
// 			siteName: 'VetRepFinder',
// 			type: 'website',
// 			images: [
// 				{
// 					url: `/vet-rep-logo.png`,
// 					width: 1200,
// 					height: 630
// 				}
// 			]
// 		}
// 	}
// }

const page = () => {
	return (
		<>
			<VideoMeeting />
		</>
	)
}

export default page
