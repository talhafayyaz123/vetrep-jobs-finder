'use client'
import { fetchshortlistData } from '@/actions/GlobalProvider/shortlistData'
import { fetchSocialLogin } from '@/actions/GlobalProvider/socialLogin'
import { fetchUserData } from '@/actions/GlobalProvider/userData'
import { fetchUserStatus } from '@/actions/GlobalProvider/userStatus'
import { fetchwhishLength } from '@/actions/GlobalProvider/whishlistLength'
import usePreviousRoute from '@/utils/getPreviousRoute'
import signoutFunc from '@/utils/signout'
import { useSession } from 'next-auth/react'
import { usePathname, useRouter } from 'next/navigation'
import { createContext, useEffect, useState } from 'react'
import useLocalStorageState from 'use-local-storage-state'
import Cookies from 'js-cookie'

const GlobalProvider = createContext()

const AppProvider = ({ children }) => {
	const router = useRouter()
	const pathname = usePathname()

	// nextstep
	const [userNextStep, setuserNextStep] = useState()

	// wishlist
	const [wishListItemsLength, setwishListItemsLength] = useState(null)
	const [wishlistData, setwishlistData] = useState([])
	// user
	const [userData, setuserData] = useState({})
	const [userActive, setuserActive] = useState(true)

	// login
	const [gettingSocialLoginData, setgettingSocialLoginData] = useState(false)
	// const [loginUser, setloginUser] = useState({})
	const [loginUser, setloginUser] = useLocalStorageState('vet-rep-lu', {
		defaultValue: {}
	})
	// const [activeProvider, setactiveProvider] = useState(null)
	const [activeProvider, setactiveProvider] = useLocalStorageState('vet-rep-a-prov', {
		defaultValue: null
	})
	const [socialLoginErrorMsg, setsocialLoginErrorMsg] = useState(null)
	const { data: session } = useSession()

	const [showLoginModal, setshowLoginModal] = useState(false)

	const [redirectedToJobProfilePages, setredirectedToJobProfilePages] = useLocalStorageState('vrf-j-p-p', {
		defaultValue: false
	})

	// detecting user navigated with back or forward btn

	// prev url
	const prevUrl = usePreviousRoute()

	// get user data
	const getUserData = async () => {
		const res = await fetchUserData(loginUser?.id)

		res?.success && setuserData(res?.customer ? res?.customer : {})
	}

	// check user status func
	// const getUserStatus = async () => {
	// 	const res = await fetchUserStatus(loginUser?.email)

	// 	if (res?.active !== 1 || res?.allow_on_vet_rep_finder !== 1 || res?.soft_delete !== 0) {
	// 		setuserActive(false)
	// 		signoutFunc(router, '/?auth=false')
	// 		setredirectedToJobProfilePages(false)
	// 		setloginUser({})
	// 		setactiveProvider(null)
	// 	}
	// }

	// get wishlist items length
	const getwishlistItemsLength = async () => {
		const res = await fetchwhishLength(loginUser?.id)
		console.log('res from count', res)
		setwishListItemsLength(res?.success ? res?.wishlist_count : 0)
	}

	// wishlist
	const shortListedJobsData = async () => {
		const res = await fetchshortlistData(loginUser?.id)

		setwishlistData(res?.data?.data ? res?.data?.data : [])
	}

	useEffect(() => {
		if (loginUser?.id !== undefined) {
			getUserData()
			getwishlistItemsLength()
			shortListedJobsData()
			Cookies.set('userID', loginUser?.id)
			// check user status
			// let userStatusInterval = setInterval(() => {
			// 	getUserStatus()
			// }, 60000)
			// return () => clearInterval(userStatusInterval)
		}
	}, [loginUser?.id])

	// get social login user details
	const getsocialLoginUserData = async () => {
		setgettingSocialLoginData(true)
		const data = {
			first_name: session?.name?.lastIndexOf(' ') !== -1 ? session?.name?.slice(0, session?.name?.lastIndexOf(' ')) : session?.name,
			last_name: session?.name?.lastIndexOf(' ') !== -1 ? session?.name?.slice(session?.name?.lastIndexOf(' ')) : null,
			type: 'Web',
			id: session?.id,
			account_type: activeProvider,
			email: session?.email,
			type: 'vet_rep_finder'
		}

		const res = await fetchSocialLogin(data)

		if (res?.success) {
			setloginUser(res?.user)

			socialLoginErrorMsg !== null && setsocialLoginErrorMsg(null)
		} else {
			signOut({ redirect: false })
			setsocialLoginErrorMsg(res?.error)
			setactiveProvider(null)
			setredirectedToJobProfilePages(false)
			router.push('/')
		}
		setgettingSocialLoginData(false)
	}

	useEffect(() => {
		session && (activeProvider && JSON.parse(localStorage.getItem('vet-rep-lu'))?.id === undefined ? getsocialLoginUserData() : !activeProvider ? setloginUser(session?.user) : setloginUser(JSON.parse(localStorage.getItem('vet-rep-lu'))))
	}, [session, setactiveProvider, setloginUser])

	useEffect(() => {
		!redirectedToJobProfilePages && session?.user?.id && loginUser?.id && session?.user?.redirection && session?.user?.redirection_url !== 'profile-complete' && setTimeout(() => (router?.push(`/${session?.user?.redirection_url}`), setredirectedToJobProfilePages(true)), 1000)
	}, [session, loginUser, redirectedToJobProfilePages])

	// check back or forward btn is used
	const popStateFunc = () => {
		console.log('fun  from pop state')
		localStorage.setItem('vrf-ubf', JSON.stringify(1))
	}

	useEffect(() => {
		// if (typeof window !== 'undefined') window.scrollTo(0, 0)
		// history.scrollRestoration = 'manual'

		const userBF = JSON.parse(localStorage.getItem('vrf-ubf'))
		if (!userBF) {
			localStorage.setItem('vrf-ubf', JSON.stringify(0))
		}

		window.addEventListener('popstate', popStateFunc)
		// return () => window.removeEventListener('popstate', popStateFunc)
	}, [])

	useEffect(() => {
		setTimeout(() => {
			const userBF = JSON.parse(localStorage.getItem('vrf-ubf'))

			console.log('userBF', userBF)

			userBF == 1 && (router.refresh(pathname), localStorage.setItem('vrf-ubf', JSON.stringify(0)))
		}, 100)
	}, [pathname])

	//user location and ip time
	const [ipTime, setipTime] = useState(null)
	const [locationtime, setLocationTime] = useState(null)

	const requestLocation = () => {
		if (!navigator.geolocation) {
			return
		}

		navigator.geolocation.getCurrentPosition((position) => {
			getTimeIp(Number(position.coords.latitude), Number(position.coords.longitude))
		})
	}

	// Get Time Based on lat and long
	const getTimeIp = async (lat, lon) => {
		try {
			const response = await fetch(`https://timeapi.io/api/Time/current/coordinate?latitude=${lat}&longitude=${lon}`)
			const data = await response.json()
			setLocationTime(data)
		} catch (error) {
			console.error('Error fetching IP address time', error)
		}
	}

	// ip address
	const getClientIp = async () => {
		try {
			const response = await fetch('https://api.ipify.org?format=json')
			const data = await response.json()

			getTimeIpAddress(data?.ip)
		} catch (error) {
			console.error('Error fetching IP address:', error)
		}
	}

	// Get Time Based on IP
	const getTimeIpAddress = async (ip) => {
		try {
			const response = await fetch(`https://timeapi.io/api/time/current/ip?ipAddress=${ip}`)
			const data = await response.json()
			setipTime(data)
		} catch (error) {
			console.error('Error fetching IP address time:', error)
		}
	}

	useEffect(() => {
		requestLocation()
		getClientIp()
	}, [])

	return (
		<GlobalProvider.Provider
			value={{
				wishListItemsLength,
				setwishListItemsLength,
				userData,
				setuserData,
				userActive,
				setuserActive,
				prevUrl,
				setactiveProvider,
				loginUser,
				setloginUser,
				gettingSocialLoginData,
				socialLoginErrorMsg,
				setsocialLoginErrorMsg,
				showLoginModal,
				setshowLoginModal,
				wishlistData,
				setwishlistData,
				userNextStep,
				setuserNextStep,
				redirectedToJobProfilePages,
				setredirectedToJobProfilePages,
				getUserData,
				ipTime,
				locationtime
			}}
		>
			{children}
		</GlobalProvider.Provider>
	)
}

export { AppProvider, GlobalProvider }
