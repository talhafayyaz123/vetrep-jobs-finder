import React, { useState, useEffect, useContext } from 'react'
import styles from './WishlistIcon.module.css'
import { DarkLoader, SecondaryLoader } from '@/components/Loader/Loader'
import { GlobalProvider } from '@/context/AppProvider'
import { addWhishlist } from '@/actions/WhishlistIcon/addWhistlist'

const WishlistIcon = ({ id, type, currentData, setcurrentData, pageType }) => {
	const [addedtoWishlist, setaddedtoWishlist] = useState(false)
	const { setwishListItemsLength, wishListItemsLength, wishlistData, setwishlistData, loginUser } = useContext(GlobalProvider)
	const [loading, setloading] = useState(false)

	const addToWishlist = async (id) => {
		setloading(true)
		let data = {
			user_id: loginUser?.id,
			job_id: id
		}

		// add whishlist
		const res = await addWhishlist(data)
		if (res?.message?.includes('added')) {
			setwishListItemsLength((prev) => Number(prev) + 1)
			setwishlistData((prev) => [...prev, { job_id: id }])
		} else {
			const newData = wishlistData?.filter((data) => data?.job_id !== id)
			setwishlistData(newData)
			setwishListItemsLength((prev) => Number(prev) - 1)

			if (currentData && pageType === 'wishlist') {
				const newCurrentData = currentData?.filter((data) => data?.job_id !== id)
				setcurrentData(newCurrentData)
			}
		}

		setloading(false)
	}

	useEffect(() => {
		let findWishlistJob

		findWishlistJob = wishlistData?.find((job) => {
			return job?.job_id === id
		})
		setaddedtoWishlist(findWishlistJob !== undefined ? true : false)
	}, [wishListItemsLength, wishlistData, setaddedtoWishlist, addedtoWishlist, setwishListItemsLength, loginUser, currentData])

	return (
		loginUser?.id !== undefined &&
		(type == 'detail-icon' ? (
			addedtoWishlist ? (
				<button onClick={() => !loading && addToWishlist(id)} className={`${styles.added_bkmrk_btn} transition`} aria-label='add to whishlist'>
					{loading ? (
						<SecondaryLoader className={`${styles.loader} `} loaderType='sml' />
					) : (
						<svg xmlns='http://www.w3.org/2000/svg' width={20} fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--white)' className='size-6'>
							<path strokeLinecap='round' strokeLinejoin='round' d='M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z' />
						</svg>
					)}
				</button>
			) : (
				<button onClick={() => !loading && addToWishlist(id)} className={`${styles.bkmrk_btn} transition`} aria-label='remove to whishlist'>
					{loading ? (
						<DarkLoader className={`${styles.loader} `} loaderType='sml' />
					) : (
						<svg xmlns='http://www.w3.org/2000/svg' width={20} fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--blue-color)' className='size-6'>
							<path strokeLinecap='round' strokeLinejoin='round' d='M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z' />
						</svg>
					)}
				</button>
			)
		) : pageType === 'wishlist' || addedtoWishlist ? (
			<span onClick={() => !loading && addToWishlist(id)} className={`${styles.bkmrk_span} transition`}>
				{loading ? (
					<DarkLoader className={`${styles.loader} `} loaderType='sml' />
				) : (
					<svg xmlns='http://www.w3.org/2000/svg' width={15} fill='var(--blue-color)' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--blue-color)' className='size-6'>
						<path strokeLinecap='round' strokeLinejoin='round' d='M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z' />
					</svg>
				)}
			</span>
		) : (
			<span onClick={() => !loading && addToWishlist(id)} className={`${styles.bkmrk_span} transition`}>
				{loading ? (
					<DarkLoader className={`${styles.loader} `} loaderType='sml' />
				) : (
					<svg xmlns='http://www.w3.org/2000/svg' width={15} fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--gray-icon)' className='size-6'>
						<path strokeLinecap='round' strokeLinejoin='round' d='M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z' />
					</svg>
				)}
			</span>
		))
	)
}

export default WishlistIcon
