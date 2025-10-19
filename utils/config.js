const baseApiUrl = process.env.NEXT_PUBLIC_APP_ENV === 'dev' ? process.env.NEXT_PUBLIC_DEV_BASE_URL : process.env.NEXT_PUBLIC_APP_ENV === 'qa' ? process.env.NEXT_PUBLIC_QA_BASE_URL : process.env.NEXT_PUBLIC_LIVE_BASE_URL

const imgBaseUrl = process.env.NEXT_PUBLIC_APP_ENV === 'dev' ? process.env.NEXT_PUBLIC_DEV_IMG_URL : process.env.NEXT_PUBLIC_APP_ENV === 'qa' ? process.env.NEXT_PUBLIC_QA_IMG_URL : process.env.NEXT_PUBLIC_LIVE_IMG_URL

// const jobsImgBaseUrl = process.env.NEXT_PUBLIC_JOBS_BASE_URL

const dvmImgBaseUrl = process.env.NEXT_PUBLIC_APP_ENV === 'dev' ? 'https://dev.web.dvmcentral.com' : 'https://web.dvmcentral.com'

// const baseApiUrl = process.env.NEXT_PUBLIC_LIVE_BASE_URL

// const imgBaseUrl = process.env.NEXT_PUBLIC_LIVE_IMG_URL

// const dvmImgBaseUrl = process.env.NEXT_PUBLIC_LIVE_DVM_IMG_URL
// const dvmImgBaseUrl = 'https://web.dvmcentral.com'

const imgApiUrl = {
	vendor: {
		header_banner: `${imgBaseUrl}/up_data/vendors/header_image`,
		logo: `${imgBaseUrl}/up_data/vendors/logo`,
		services: `${imgBaseUrl}/up_data/vendors/services`
	},

	profileImg: `${imgBaseUrl}/storage`,
	dvmprofileImg: `${dvmImgBaseUrl}/storage`,
	reviews: {
		img: `${imgBaseUrl}/up_data/reviews/images`,
		video: `${imgBaseUrl}/up_data/reviews/videos`
	},
	blogs: {
		blog: `${dvmImgBaseUrl}/up_data/blog`,
		writer: `${dvmImgBaseUrl}/up_data/blog/writer`
	},
	users: `${imgBaseUrl}/up_data/users`,

	jobs: {
		file: `${imgBaseUrl}/up_data/jobs/user`,
		icons: `${imgBaseUrl}/up_data/jobs/category_icons`
	},
	recent_post: {
		blog: `${dvmImgBaseUrl}/up_data/blog`
	},
	states: {
		img: `${imgBaseUrl}/up_data/states`
	},
	news: {
		img: `${imgBaseUrl}/`
	}
}
export { baseApiUrl, imgApiUrl }
