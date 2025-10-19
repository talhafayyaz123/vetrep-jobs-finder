'use client'
import React, { useContext, useEffect, useRef, useState } from 'react'
import { Controller, useFieldArray, useForm } from 'react-hook-form'
import styles from './VTLocation.module.css'
import { GlobalProvider } from '@/context/AppProvider'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { DarkLoader, LiteLoader } from '@/components/Loader/Loader'
import { fetchSteps } from '@/actions/VT/stepsData'
import { Autocomplete, useLoadScript } from '@react-google-maps/api'

const VTLocation = ({ userData }) => {
	console.log('user data from loca', userData)
	const { locations, user_job_preference } = userData
	const [loading, setloading] = useState(false)
	const [autocomplete, setAutocomplete] = useState({})
	const [placesData, setplacesData] = useState({})
	const [isActive, setIsActive] = useState(false)
	const { loginUser, setuserNextStep } = useContext(GlobalProvider)
	const router = useRouter()
	const inputRef = useRef(null)
	const addressRef = useRef([])

	const {
		register,
		setValue,
		clearErrors,
		formState: { errors },
		handleSubmit,

		control
	} = useForm({
		defaultValues: {
			location: [
				{
					address: locations?.length > 0 ? locations[0]?.address : '',
					loc_city: locations?.length > 0 ? locations[0]?.current_city : '',
					loc_state: locations?.length > 0 ? locations[0]?.current_state : '',
					loc_country: locations?.length > 0 ? locations[0]?.current_country : '',
					loc_zip: locations?.length > 0 ? locations[0]?.zip_code : ''
				}
			]
		}
	})

	const {
		fields: locationFields,
		append: locationAppend,
		remove: locationRemove
	} = useFieldArray({
		control,
		name: 'location'
	})

	const scriptOptions = {
		googleMapsApiKey: 'AIzaSyC-r86tO9gWZxzRiELiw3DQYa2D3_o1CVk',
		libraries: ['places']
	}

	const { isLoaded, loadError } = useLoadScript(scriptOptions)

	const onSubmit = async (data) => {
		setloading(true)
		const { location } = data
		console.log('loaction form data', location)
		const formData = new FormData()
		formData.append('step', 'location')
		formData.append('user_id', loginUser?.id)
		location?.map((loc, i) => {
			const { address, loc_city, loc_state, loc_country, loc_zip } = loc
			return formData.append(`place[${i}][address]`, address), formData.append(`place[${i}][city]`, loc_city), formData.append(`place[${i}][state]`, loc_state), formData.append(`place[${i}][country]`, loc_country), formData.append(`place[${i}][zip_code]`, loc_zip)
		})

		const res = await fetchSteps(formData)
		if (res?.success) {
			router.push(`/dashboard`)
		}
		setloading(false)
	}

	useEffect(() => {
		if (locations?.length > 1) {
			locations?.map((place, i) => {
				return (
					i > 0 &&
					locationAppend(
						{ address: place?.address, loc_city: place?.current_city, loc_state: place?.current_state, loc_country: place?.current_country, loc_zip: place?.zip_code }
						// {
						// 	shouldFocus: false
						// }
					)
				)
			})
		}

		// if (locations?.length > 0) {
		locations?.map((place, i) => {
			setplacesData(() => ({
				[i]: {
					zip: place?.zip_code || '',
					country: place?.current_country || '',
					state: place?.current_state || '',
					city: place?.current_city || ''
					// lat: place?.lat(),
					// lng: place?.lng()
					// timeZone: place?.timeZone
				}
			}))
		})
		// }
	}, [])

	// nextstep
	useEffect(() => {
		setuserNextStep(user_job_preference?.next_step)
	}, [])

	// address funcs
	const onKeypress = (e) => {
		// On enter pressed
		if (e.key === 'Enter') {
			e.preventDefault()
			return false
		}
	}

	const onLoad = (autocompleteObj, i) => {
		setAutocomplete((prev) => ({ ...prev, [i]: autocompleteObj }))
	}

	// validate address
	const validateAddress = (ind) => {
		// console.log('places data from valid', placesData)
		if (placesData?.[ind]?.country === '' && placesData?.[ind]?.state === '' && placesData?.[ind]?.city === '' && placesData?.[ind]?.zip_code === '') {
			return 'Enter valid address'
		} else if (placesData?.[ind]?.state === '' && placesData?.[ind]?.city === '' && placesData?.[ind]?.zip === '') {
			return 'State, Zip code and City is missing'
		} else if (placesData?.[ind]?.city === '' && placesData?.[ind]?.zip_code === '') {
			return 'Zip code and City is missing'
		} else if (placesData?.[ind]?.zip_code === '') {
			return 'Zip code is missing'
		} else if (placesData?.[ind]?.city === '') {
			return 'City is missing'
		}
		// else if (placesData?.timeZone == '' || placesData?.timeZone === undefined) {
		// 	return 'enter valid address'
		// }
		else if (Object.keys(placesData)?.length === 0) {
			return 'Enter valid address'
		} else {
			return true
		}
	}

	const onPlaceChanged = async (i) => {
		if (autocomplete[i]) {
			const place = await autocomplete[i].getPlace()

			console.log('place', place)

			if (place?.address_components?.length > 0) {
				const timeZone = await fetch(`https://maps.googleapis.com/maps/api/timezone/json?key=${process.env.NEXT_PUBLIC_GOOGLE_PLACES_API_KEY}&location=${place?.geometry?.location.lat()},${place?.geometry?.location.lng()}&timestamp=${Math.round(new Date().getTime() / 1000)}`)
					.then((response) => response.json())
					.then((response) => {
						if (response.timeZoneId) {
							return response.timeZoneId
						} else {
							console.log('Select Proper Address')
						}
					})
					.catch((error) => {
						console.error('Error:', error)
					})

				const zip = place?.address_components?.filter((addr) => addr.types.includes('postal_code'))
				const country = place?.address_components?.filter((addr) => addr.types.includes('country'))
				const state = place?.address_components?.filter((addr) => addr.types.includes('administrative_area_level_1'))
				const city = place?.address_components?.filter((addr) => addr.types.includes('locality'))

				console.log(zip, country, state, city, timeZone)

				if (zip?.length > 0) {
					setValue(`location.${i}.loc_zip`, zip[0].long_name)
					clearErrors(`location.${i}.loc_zip`)
				} else setValue(`location.${i}.loc_zip`, '')

				if (country?.length > 0) {
					setValue(`location.${i}.loc_country`, country[0].long_name)
					clearErrors(`location.${i}.loc_country`)
				} else setValue(`location.${i}.loc_country`, '')

				if (state?.length > 0) {
					setValue(`location.${i}.loc_state`, state[0].long_name)
					clearErrors(`location.${i}.loc_state`)
				} else setValue(`location.${i}.loc_state`, '')

				if (city?.length > 0) {
					setValue(`location.${i}.loc_city`, city[0].long_name)
					clearErrors(`location.${i}.loc_city`)
				} else setValue(`location.${i}.loc_city`, '')

				setplacesData((prev) => ({
					...prev,
					[i]: {
						zip: zip || '',
						country: country || '',
						state: state || '',
						city: city || ''
						// lat: place.geometry.location.lat(),
						// lng: place.geometry.location.lng()
						// timeZone
					}
				}))

				if (zip?.length > 0 && country?.length > 0 && state?.length > 0 && city?.length > 0) {
					clearErrors(`location.${i}.address`)
				}
			}
		}
	}

	console.log('errors', errors)
	return (
		<>
			<LiteLoader className={`${loading ? 'show-bd' : 'hide-bd'} modal-bg transition`} />
			<form onSubmit={handleSubmit(onSubmit)}>
				{locationFields?.map((field, i) => {
					return (
						<div key={field?.id}>
							{i === 0 && (
								<div className={`${styles.heading} `} style={{ marginBottom: '1.5rem' }}>
									<h4 className='primary-color'>Location</h4>
									<p className='gray-color'>This helps match you with nearby jobs</p>
								</div>
							)}
							<div className={`${styles.fields_wrapper}`} style={{ marginTop: i === 0 ? '1.5rem' : '2.5rem' }}>
								<div ref={inputRef} className={`${styles.wrapper} ${styles.single_col}`}>
									<div className={styles.inner_wrapper}>
										<label htmlFor={`location.${i}.address`}>
											Address <span className='red-color'>*</span>
										</label>

										{errors?.location?.[i]?.address?.type === 'required' && (
											<div className={styles.error_msg} role='alert'>
												Required
											</div>
										)}

										{errors?.location?.[i] && (
											<div className={styles.error_msg} role='alert'>
												enter valid address
											</div>
										)}
									</div>

									<div ref={(el) => (addressRef[i] = el)}>
										<Controller
											control={control}
											name={`location.${i}.address`}
											rules={{
												validate: () => validateAddress(i)
											}}
											render={({ field: { onBlur } }) =>
												!isLoaded ? (
													<DarkLoader className={styles.input} />
												) : loadError ? (
													<div>{`Google Map script can't be loaded, please reload the page`}</div>
												) : (
													<Autocomplete fields={['']} onLoad={(autocompleteObj) => onLoad(autocompleteObj, i)} onPlaceChanged={() => onPlaceChanged(i)} onKeypress={onKeypress} tabIndex={0}>
														<input
															id={`location-${i}`}
															tabIndex={0}
															{...register(`location.${i}.address`, {
																required: true,
																onChange: (e) => (
																	setValue(`location.${i}.address`, e.target.value),
																	e.target.value.length === 0 &&
																		(setplacesData((prev) => ({
																			...prev,
																			[i]: {}
																		})),
																		setValue(`location.${i}.loc_country`, ''),
																		setValue(`location.${i}.loc_state`, ''),
																		setValue(`location.${i}.loc_city`, ''),
																		setValue(`location.${i}.loc_zip`, ''))
																)
															})}
															aria-invalid={errors?.location?.[i]?.address ? 'true' : 'false'}
															className={`${styles.input} ${errors?.location?.[i] ? 'input-error' : undefined}`}
															type='text'
															placeholder='Address'
															// onFocus={() => setIsActive(isActive)}
															// onBlur={() => setIsActive(false)}
														/>
													</Autocomplete>
												)
											}
										/>
									</div>
								</div>

								<div className={styles.wrapper}>
									<div className={styles.inner_wrapper}>
										<label htmlFor={`location.${i}.loc_country`}>
											Country:
											<span className='red-color'> *</span>
										</label>
										{errors?.location?.[i]?.loc_country && <div className={styles.error_msg}>Required</div>}
									</div>
									<input
										tabIndex={-1}
										readOnly
										{...register(`location.${i}.loc_country`, {
											required: true
										})}
										aria-invalid={errors?.location?.[i]?.loc_country ? 'true' : 'false'}
										className={` ${styles.input} ${errors?.location?.[i]?.loc_country ? 'input-error' : undefined}`}
										type='text'
										placeholder=''
									/>
								</div>
								<div className={styles.wrapper}>
									<div className={`${styles.inner_wrapper}`}>
										<label htmlFor={`location.${i}.loc_state`}>
											State:
											<span className='red-color'> *</span>
										</label>
										{errors?.location?.[i]?.loc_state && <div className={styles.error_msg}>Required</div>}
									</div>

									<input
										tabIndex={-1}
										readOnly
										{...register(`location.${i}.loc_state`, {
											required: true
										})}
										aria-invalid={errors?.location?.[i]?.loc_state ? 'true' : 'false'}
										className={`${styles.input} ${errors?.location?.[i]?.loc_state ? 'input-error' : undefined}`}
										type='text'
										placeholder=''
									/>
								</div>

								<div className={styles.wrapper}>
									<div className={styles.inner_wrapper}>
										<label htmlFor={`location.${i}.loc_city`}>
											City <span className='red-color'>*</span>
										</label>
										{errors?.location?.[i]?.loc_city?.type === 'required' && (
											<div className={styles.error_msg} role='alert'>
												Required
											</div>
										)}
									</div>

									<input
										tabIndex={-1}
										readOnly
										{...register(`location.${i}.loc_city`, {
											required: true
										})}
										aria-invalid={errors?.location?.[i]?.loc_city ? 'true' : 'false'}
										className={`${styles.input} ${errors?.location?.[i]?.loc_city ? 'input-error' : undefined}`}
										type='text'
										placeholder=''
									/>
								</div>

								<div className={styles.wrapper}>
									<div className={styles.inner_wrapper}>
										<label htmlFor={`location.${i}.loc_zip`}>
											Zip / Postal Code<span className='red-color'>*</span>
										</label>
										{errors?.location?.[i]?.loc_zip?.type === 'required' && (
											<div className={styles.error_msg} role='alert'>
												Required
											</div>
										)}
										{errors?.location?.[i]?.loc_zip?.message && (
											<div className={styles.error_msg} role='alert'>
												{errors?.location[i]?.loc_zip?.message}
											</div>
										)}
									</div>

									<input
										tabIndex={-1}
										readOnly
										{...register(`location.${i}.loc_zip`, {
											required: true
										})}
										name={`location.${i}.loc_zip`}
										aria-invalid={errors?.location?.[i]?.loc_zip ? 'true' : 'false'}
										className={`${styles.input} ${errors?.location?.[i]?.loc_zip ? 'input-error' : undefined}`}
										type='text'
										placeholder=''
									/>
								</div>

								{/*  */}
								<div className={`${styles.btns_wrapper} ${styles.single_col}`} style={{ justifyContent: i > 0 && i === locationFields?.length - 1 ? 'space-between' : 'center' }}>
									{i === locationFields?.length - 1 && (
										<button
											type='button'
											className={`${styles.btn_more} sml-btn primary-border primary-color white-bg rotate-svg`}
											onClick={() => {
												locationAppend({ address: '', loc_city: '', loc_state: '', loc_country: '', local_zip: '' })
												setIsActive(true)
												setTimeout(() => addressRef[locationFields?.length].querySelector('input').focus(), 100)
											}}
										>
											Add More
											<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={2} stroke='var(--primary)' className='transition'>
												<path strokeLinecap='round' strokeLinejoin='round' d='M12 4.5v15m7.5-7.5h-15' />
											</svg>
										</button>
									)}
									{i > 0 && (
										<button className={`${styles.delete} ${styles.btn_more} sml-btn red-color white-bg`} onClick={() => locationRemove(i)}>
											Remove{' '}
											<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={2} stroke='currentColor' className='size-6'>
												<path
													strokeLinecap='round'
													strokeLinejoin='round'
													d='m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0'
												/>
											</svg>
										</button>
									)}
								</div>
								{/*  */}
							</div>
						</div>
					)
				})}
				<div className={styles.btns_wrapper}>
					<Link href='/vt/qualifications'>
						<button type='button' className={`${styles.btn} ${styles.back_btn} white-btn orange-color`}>
							<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={3} stroke='var(--primary)' className='size-6'>
								<path strokeLinecap='round' strokeLinejoin='round' d='M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18' />
							</svg>
							Back
						</button>
					</Link>
					<button type='submit' className={`${styles.btn} blue-btn`}>
						Next
						<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={3} stroke='var(--white)'>
							<path strokeLinecap='round' strokeLinejoin='round' d='M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3' />
						</svg>
					</button>
				</div>
			</form>
		</>
	)
}

export default VTLocation
