'use client'
import styles from './VTAbout.module.css'
import React, { useContext, useEffect, useRef, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
// import DatePicker from 'react-date-picker'
import Calendar from 'react-calendar'
// import 'react-date-picker/dist/DatePicker.css'
import 'react-calendar/dist/Calendar.css'
import CustomSelectInput from '@/components/UI/CustomSelectInput/CustomSelectInput'
import Image from 'next/image'
import Modal from '@/components/UI/Modal/Modal'
import ImgUploadModal from './ImgUploadModal/ImgUploadModal'
import { GlobalProvider } from '@/context/AppProvider'
import { Autocomplete, useLoadScript } from '@react-google-maps/api'
import { DarkLoader, LiteLoader } from '@/components/Loader/Loader'
import { baseApiUrl, imgApiUrl } from '@/utils/config'
import { useRouter } from 'next/navigation'
import { scrollToData } from '@/utils/scrollTo'
import noImg from '@/public/no-profile-img.png'

let gsap, ScrollToPlugin

const date = new Date()
let maxYear = date.getFullYear() - 18,
	minYear = maxYear - 70,
	currentDate = date.getDate(),
	currentMonth = date.getMonth() + 1

const VTAbout = ({ userDataProfile, category }) => {
	const { categories_data, selected_categories, user_job_preference } = category
	const router = useRouter()

	const genderData = [
		{
			name: 'Male'
		},
		{
			name: 'Female'
		},
		{
			name: `Don’t want to specify`
		}
	]

	const [loading, setloading] = useState(false)

	const [picture, setpicture] = useState(userDataProfile?.vet_dvm_profile_image !== null ? { file: { name: userDataProfile?.vet_dvm_profile_image } } : 'Select an image')
	const [dobvalue, setdobvalue] = useState(userDataProfile?.dob !== null ? new Date(userDataProfile?.dob) : null)
	const [calendarShow, setcalendarShow] = useState(false)
	const [inputValue, setinputValue] = useState('DD/MM/YYYY')

	const [dobFocus, setdobFocus] = useState(false)
	const [introVideo, setintroVideo] = useState(userDataProfile?.intro_video ? userDataProfile?.intro_video : 'Select a video')

	const [genderDefaultOption, setgenderDefaultOption] = useState(userDataProfile?.gender !== null ? userDataProfile?.gender : 'Select an option')
	const [showGenderMenu, setshowGenderMenu] = useState(false)
	const [videoSrc, setvideoSrc] = useState(null)

	const [selectCategories, setselectCategories] = useState(selected_categories?.length > 0 ? selected_categories : [])
	const [showSelectCategory, setshowSelectCategory] = useState(false)
	const [modal, setmodal] = useState(false)

	const { loginUser, setuserNextStep, getUserData, userData } = useContext(GlobalProvider)

	const [autocomplete, setAutocomplete] = useState(null)
	const newImgUrl = userDataProfile?.registered_from === 'vet_rep_finder' || userDataProfile?.registered_from === null || userDataProfile?.photo_change_platform === 'vet_rep_finder' ? imgApiUrl.profileImg : imgApiUrl.dvmprofileImg
	const [imgSrc, setimgSrc] = useState(`${newImgUrl}/${picture?.file?.name}`)

	const [placesData, setplacesData] = useState({
		country: userDataProfile?.country_name ? userDataProfile?.country_name : '',
		countryShortName: userDataProfile?.country_short_name ? userDataProfile?.country_short_name : '',
		state: userDataProfile?.state_name ? userDataProfile?.state_name : '',
		stateShortName: userDataProfile?.state_short_name ? userDataProfile?.state_short_name : '',
		city: userDataProfile?.city ? userDataProfile?.city : '',
		zip_code: userDataProfile?.zip_code ? userDataProfile?.zip_code : '',
		lat: userDataProfile?.latitude ? userDataProfile?.latitude : '',
		lng: userDataProfile?.longitude ? userDataProfile?.longitude : '',
		timeZone: userDataProfile?.timezone ? userDataProfile?.timezone : ''
	})
	const [showTooltip, setshowTooltip] = useState(false)

	const videoRef = useRef(null)
	const datePickerRef = useRef(null)
	const deleteIconRef = useRef(null)

	const scriptOptions = {
		googleMapsApiKey: 'AIzaSyC-r86tO9gWZxzRiELiw3DQYa2D3_o1CVk',
		libraries: ['places']
	}
	const { isLoaded, loadError } = useLoadScript(scriptOptions)

	const {
		register,
		setValue,

		formState: { errors },
		handleSubmit,
		setError,
		control,
		getValues,
		clearErrors
	} = useForm({
		defaultValues: {
			dob: dobvalue,
			gender: genderDefaultOption,
			categories: selectCategories != null && selectCategories?.length > 0 ? selectCategories : 'Select Category',
			google_address: userDataProfile?.address !== null ? userDataProfile?.address : null,
			intro_video: introVideo,

			picture: userDataProfile?.vet_dvm_profile_image ? userDataProfile?.vet_dvm_profile_image : null
		}
	})

	const onSubmit = async (data) => {
		window.scrollTo({
			top: 0,
			left: 0,
			behavior: 'smooth'
		})

		const { gender, google_address, intro_video } = data
		setloading(true)

		const dob = dobvalue?.length === undefined ? `${dobvalue?.getFullYear()}-${dobvalue?.getMonth() + 1}-${dobvalue?.getDate()}` : userDataProfile?.dob,
			videoData = intro_video[0]?.name ? intro_video[0] : userDataProfile?.intro_video,
			pictureDate = picture?.canvas ? picture?.canvas : userDataProfile?.vet_dvm_profile_image

		// setformsubmit(false)
		const formData = new FormData()
		formData.append('step', 'personal-information')
		formData.append('user_id', loginUser?.id)
		formData.append('dob', dob)
		formData.append('timezone', placesData?.timeZone)
		formData.append('gender', gender)
		formData.append('latitude', placesData?.lat)
		formData.append('longitude', placesData?.lng)
		formData.append('country_name', placesData?.country)
		formData.append('country_short_name', placesData?.countryShortName)
		formData.append('city', placesData?.city)
		formData.append('state_name', placesData?.state)
		formData.append('zip_code', placesData?.zip_code)
		formData.append('state_short_name', placesData?.stateShortName)
		formData.append('address', google_address)
		formData.append('vet_dvm_profile_image', pictureDate)
		formData.append('base_64', picture?.canvas ? true : false)

		data?.intro_video?.length > 0 ? (videoData?.name ? formData.append('intro_video', videoData, videoData?.name) : formData.append('intro_video', videoData)) : formData.append('intro_video', 'null')

		// categories
		const categoryIds = selectCategories?.map((category) => category?.id).join(',')
		formData.append('categories', categoryIds)

		// setbtndisabled(true)
		// const res = await fetchSteps(formData)
		const res = await fetch(`${baseApiUrl}/vet-rep/profile-build`, {
			method: 'POST',
			body: formData
		}).then((resp) => resp.json())

		if (res?.success) {
			await getUserData()
			router.push('/vt/contact')
		}
		setloading(false)
	}

	// validate address
	const validateAddress = () => {
		// console.log('places data from valid', placesData)
		if (placesData?.country === '' && placesData?.state === '' && placesData?.city === '' && placesData?.zip_code === '') {
			return 'Enter valid address'
		} else if (placesData?.state === '' && placesData?.city === '' && placesData?.zip === '') {
			return 'State, Zip code and City is missing'
		} else if (placesData?.city === '' && placesData?.zip_code === '') {
			return 'Zip code and City is missing'
		} else if (placesData?.zip_code === '') {
			return 'Zip code is missing'
		} else if (placesData?.city === '') {
			return 'City is missing'
		} else if (placesData?.timeZone == '' || placesData?.timeZone === undefined) {
			return 'Enter valid address'
		} else if (Object.keys(placesData)?.length === 0) {
			return 'Enter valid address'
		} else {
			return true
		}
	}

	// validate dob
	const validateDOB = async (val) => {
		if (dobvalue === '' || dobvalue === null || dobvalue === undefined) {
			if (gsap === undefined) {
				gsap = (await import('gsap')).default
				ScrollToPlugin = (await import('gsap/dist/ScrollToPlugin')).default

				gsap.registerPlugin(ScrollToPlugin)
			}
			setError('dob')

			const el = document.querySelector('.dob-inputs')

			el.classList.add('dob_error')
			setTimeout(() => {
				scrollToData(gsap, el, 120, 0.01)
			}, 10)
			return 'Enter valid date'
		} else {
			setValue('dob', val)
			return true
		}
	}
	// validate video
	const validateVideo = (file) => {
		if (typeof file !== 'string' && file !== null && Object.keys(file)?.length > 0) {
			if (file[0]?.type !== 'video/mp4' && file[0]?.type !== 'video/mpeg' && file[0]?.name?.slice(-3) !== 'mkv' && file[0]?.type !== 'video/webm') {
				return 'Only .mp4, .mkv or .webm format is allowed.'
			} else if (file[0]?.size > 300000000) {
				return 'Max 300MB size is allowed.'
			}
		}
	}

	// close menus on click outside
	if (typeof window !== 'undefined') {
		document.body.addEventListener('mousedown', (e) => {
			// e.stopPropagation()

			if (!datePickerRef?.current?.contains(e.target)) {
				// setTimeout(() => {
				// 	if (datePickerRef.current) {
				// 		datePickerRef.current.closeCalendar()
				// 	}
				// }, 0)
				setdobFocus(false)
				setcalendarShow(false)
			}
		})
	}

	// google maps api
	const onLoad = (autocompleteObj) => {
		setAutocomplete(autocompleteObj)
	}

	const onPlaceChanged = async (type) => {
		setplacesData({})
		if (autocomplete) {
			const place = await autocomplete.getPlace()

			if (place?.address_components?.length > 0) {
				const timeZone = await fetch(`https://maps.googleapis.com/maps/api/timezone/json?key=AIzaSyC-r86tO9gWZxzRiELiw3DQYa2D3_o1CVk&location=${place?.geometry?.location.lat()},${place?.geometry?.location.lng()}&timestamp=${Math.round(new Date().getTime() / 1000)}`)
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

				setplacesData({
					zip_code: zip?.length > 0 ? zip[0].long_name : '',
					country: country?.length > 0 ? country[0].long_name : '',
					countryShortName: country?.length > 0 ? country[0]?.short_name : '',
					state: state?.length > 0 ? state[0].long_name : '',
					stateShortName: state?.length > 0 ? state[0]?.short_name : '',
					city: city?.length > 0 ? city[0].long_name : '',
					lat: place?.geometry?.location.lat(),
					lng: place?.geometry?.location.lng(),
					timeZone
				})

				if (zip?.length > 0 && country?.length > 0 && state?.length > 0 && city?.length > 0 && timeZone !== '' && timeZone !== null) {
					clearErrors('google_address')
				}
			}
		}
	}
	// date of birth

	function formatDate(dateString) {
		const date = new Date(dateString)

		// Extract the day, month, and year
		const day = String(date.getDate()).padStart(2, '0') // Add leading zero if needed
		const month = String(date.getMonth() + 1).padStart(2, '0') // Months are 0-indexed
		const year = date.getFullYear()

		return `${day}/${month}/${year}`
	}

	const dobChangeHanlder = (val) => {
		const formattedDate = formatDate(val)
		setdobvalue(val)
		setinputValue(formattedDate)
		clearErrors('dob')
		setcalendarShow(false)
	}

	useEffect(() => {
		const formattedDate = formatDate(dobvalue)
		setinputValue(dobvalue == null ? '' : formattedDate)
	}, [])

	const videoChangeHandler = (file) => {
		setvideoSrc(window?.URL?.createObjectURL(file))
	}

	useEffect(() => {
		videoRef?.current?.load()
	}, [videoSrc])

	useEffect(() => {
		setvideoSrc(userDataProfile?.intro_video !== null ? `${imgApiUrl.jobs.file}/${loginUser?.id}/${userDataProfile?.intro_video}` : null)
	}, [userDataProfile?.intro_video, loginUser?.id])

	const handleKeyDown = (event) => {
		if (event.key === 'Tab') {
			setTimeout(() => {
				document.querySelectorAll('.react-calendar button')?.forEach((button) => {
					return button.setAttribute('tabIndex', '-1')
				})
				if (datePickerRef.current) {
					// datePickerRef.current.closeCalendar()
					setcalendarShow(false)
				}
			}, 0)
		}
	}

	//  remove category
	const removeMulti = (id) => {
		const newcategories = selectCategories.filter((category) => category?.id !== id)
		setselectCategories(newcategories)
	}

	// nextstep
	useEffect(() => {
		setuserNextStep(user_job_preference?.next_step)
	}, [])

	const defaultStartDate = dobvalue == null ? new Date(`${maxYear}-${currentMonth > 9 ? currentMonth : `0${currentMonth}`}-${currentDate > 9 ? currentDate : `0${currentDate}`}`) : undefined
	return (
		<>
			<LiteLoader className={`${loading ? 'show-bd' : 'hide-bd'} modal-bg transition`} />
			<Modal modal={modal} setmodal={setmodal} modalType='crop'>
				{modal && <ImgUploadModal setmodal={setmodal} setpicture={setpicture} />}
			</Modal>

			<form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
				{/* personal */}
				<div className={styles.heading} style={{ marginBottom: '1.5rem' }}>
					<h4 className='primary-color'>Personal Information</h4>
					<p className='gray-color'>Add your personal information here</p>
				</div>
				<div className={`${styles.fields_wrapper}`}>
					{/* dob */}
					<div className={styles.wrapper}>
						<div className={styles.inner_wrapper}>
							<div style={{ lineHeight: '1.2' }}>
								Date of Birth<span className='red-color'> * </span>
							</div>

							{errors.dob && <div className={`dob-error-wrapper ${styles.error_msg}`}>Enter valid date</div>}
						</div>

						<div ref={datePickerRef} className={`${styles.dob_inputs} ${dobFocus ? 'react-focus' : undefined} dob-inputs ${errors.dob && document.querySelector('.dob-error-wrapper')?.innerHTML === 'Enter valid date' ? 'dob_error' : undefined}`} tabIndex={0} onFocus={setdobFocus}>
							<Controller
								control={control}
								name='dob'
								rules={{
									validate: (val) => validateDOB(val)
								}}
								render={({ field: { onBlur } }) => (
									<>
										{dobvalue !== null && (
											<div className={` ${styles.close_icon_wrapper}`}>
												<svg
													className={` transition ${styles.close_icon}`}
													xmlns='http://www.w3.org/2000/svg'
													fill='none'
													viewBox='0 0 24 24'
													strokeWidth={1.5}
													stroke='var(--red)'
													onClick={() => {
														setError('dob'), setdobvalue(null)
														setinputValue(''), setcalendarShow(false)
													}}
												>
													<path strokeLinecap='round' strokeLinejoin='round' d='M6 18L18 6M6 6l12 12' />
												</svg>
											</div>
										)}
										<svg className={`transition ${styles.calender_icon} ${dobvalue === null ? styles.cldrn_icon : undefined}`} xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--primary)' onClick={() => setcalendarShow(!calendarShow)}>
											<path
												strokeLinecap='round'
												strokeLinejoin='round'
												d='M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5m-9-6h.008v.008H12v-.008zM12 15h.008v.008H12V15zm0 2.25h.008v.008H12v-.008zM9.75 15h.008v.008H9.75V15zm0 2.25h.008v.008H9.75v-.008zM7.5 15h.008v.008H7.5V15zm0 2.25h.008v.008H7.5v-.008zm6.75-4.5h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V15zm0 2.25h.008v.008h-.008v-.008zm2.25-4.5h.008v.008H16.5v-.008zm0 2.25h.008v.008H16.5V15z'
											/>
										</svg>
										<input readOnly className={`${styles.input} ${styles.input_dob} ${errors?.dob ? 'input-error' : undefined}`} required value={inputValue} type='text' placeholder='DD/MM/YYYY' onClick={() => setcalendarShow(!calendarShow)} onChange={(e) => setinputValue(e.target.value)} />
									</>
								)}
							/>
							{calendarShow && (
								<Calendar
									// isRequired
									visibleLabelId='dob_label'
									calendarClassName={styles.calender}
									className={styles.datepicker}
									calendarAriaLabel='Select your date of birth'
									dayAriaLabel='Day'
									monthAriaLabel='Month'
									yearDropdownItemNumber={maxYear}
									minDate={new Date(`${currentMonth}/${currentDate}/${minYear}`)}
									maxDate={new Date(`${currentMonth}/${currentDate}/${maxYear}`)}
									onChange={dobChangeHanlder}
									defaultActiveStartDate={defaultStartDate}
									onKeyDown={handleKeyDown}
									value={dobvalue}
								/>
							)}
						</div>
					</div>
					{/* <Calendar onChange={dobChangeHanlder} value={dobvalue} /> */}
					{/* gender */}
					<div className={styles.wrapper} onBlur={() => setshowGenderMenu(false)} onFocus={() => setcalendarShow(false)}>
						<div className={styles.inner_wrapper}>
							<label className='black-color' htmlFor='gender'>
								Gender
								<span className='red-color'> *</span>
							</label>
							{errors.gender && (
								<div className={styles.error_msg} role='alert'>
									Required
								</div>
							)}
						</div>

						<Controller
							control={control}
							name='gender'
							rules={{
								validate: () => genderDefaultOption !== 'Select an option'
							}}
							render={({ field: { onBlur } }) => (
								<CustomSelectInput
									className={styles.custome_input}
									input_errors={errors.gender}
									isRequired
									visibleLabelId='gender_label'
									data={genderData}
									defaultOption={genderDefaultOption}
									name='gender'
									showSelectMenu={showGenderMenu}
									setshowSelectMenu={setshowGenderMenu}
									onBlur={onBlur}
									onChange={() => clearErrors('gender')}
									onClick={(e) => {
										setValue('gender', e.target.value), setgenderDefaultOption(e.target.value)
									}}
								/>
							)}
						/>
					</div>

					{/* multiple input select */}
					<div className={`${styles.wrapper} ${styles.single_col}`}>
						<div className={styles.wrapper}>
							<div className={styles.inner_wrapper}>
								<label className='black-color' htmlFor='categories'>
									Categories<span className='red-color'> *</span>
								</label>
								{errors.categories && (
									<div className={styles.error_msg} role='alert'>
										Required
									</div>
								)}
							</div>

							<Controller
								control={control}
								name='categories'
								rules={{
									validate: () => selectCategories != null && selectCategories?.length > 0
								}}
								render={({ field: { onBlur } }) => (
									<CustomSelectInput
										dataLoading={false}
										countriesLoading={false}
										input_errors={errors.categories}
										isRequired
										type='checkbox'
										checkedType='multi'
										visibleLabelId='category_label'
										data={categories_data}
										defaultOption={
											selectCategories?.length > 0
												? selectCategories?.map((name, index) => {
														return (
															<button
																onClick={(e) => {
																	e.stopPropagation()
																	showSelectCategory && setshowSelectCategory(true)
																}}
																type='button'
																key={index}
																className={`blue-color sml-btn ${styles.multiselect}`}
															>
																<span className={styles.multitext}>{name?.name}</span>
																<div
																	onClick={(e) => {
																		e.stopPropagation()
																		showSelectCategory && setshowSelectCategory(true)
																		removeMulti(name?.id)
																	}}
																	className={`${styles.remove_cat} blue-btn full-radius`}
																>
																	<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth='2' stroke='var(--white)'>
																		<path strokeLinecap='round' strokeLinejoin='round' d='M4.5 19.5l15-15m-15 0l15 15' />
																	</svg>
																</div>
															</button>
														)
												  })
												: 'Select Category'
										}
										name='categories'
										placeholder='Select Categories'
										showSelectMenu={showSelectCategory}
										setshowSelectMenu={setshowSelectCategory}
										setselectCategories={setselectCategories}
										selectCategories={selectCategories}
										onBlur={onBlur}
									/>
								)}
							/>
						</div>
					</div>

					{/* address */}
					<div className={`${styles.wrapper} ${styles.single_col}`}>
						<div className={styles.inner_wrapper}>
							<label htmlFor='google_address'>
								Address <span className='red-color'>*</span>{' '}
								{getValues('google_address')?.length > 0 && (
									<div className={styles.tooltip_wrapper} onMouseEnter={setshowTooltip} onMouseLeave={() => setshowTooltip(!showTooltip)}>
										<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--gray-icon)' className='w-6 h-6'>
											<path strokeLinecap='round' strokeLinejoin='round' d='m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z' />
										</svg>
										<div className={`${styles.tooltip} gray-border shadow transition black-color ${showTooltip ? styles.show_tooltip : undefined}`}>{getValues('google_address')}</div>
									</div>
								)}
							</label>

							{errors?.google_address?.type === 'required' && errors?.google_address?.message === '' && (
								<div className={styles.error_msg} role='alert'>
									Enter valid address
								</div>
							)}

							{errors?.google_address?.message && (
								<div className={styles.error_msg} role='alert'>
									{errors?.google_address?.message}
								</div>
							)}
						</div>

						<Controller
							control={control}
							name='google_address'
							render={({ field: { onBlur } }) =>
								!isLoaded ? (
									<DarkLoader className={styles.input} />
								) : loadError ? (
									<div>{`Google Map script can't be loaded, please reload the page`}</div>
								) : (
									<Autocomplete fields={['']} onLoad={onLoad} onPlaceChanged={onPlaceChanged}>
										<input
											{...register('google_address', {
												required: true,
												validate: (val) => validateAddress(val),
												onChange: (e) => (setplacesData({}), setValue('google_address', e.target.value))
											})}
											aria-invalid={errors?.google_address ? 'true' : 'false'}
											// defaultValue={userData?.address_type === 'google' && userData?.address1 ? userData?.address1 : ''}
											className={`${styles.input} ${errors?.google_address ? 'input-error' : undefined} address-input`}
											type='text'
											placeholder='Address'
										/>
									</Autocomplete>
								)
							}
						/>
					</div>

					{/* upload pic */}
					<div className={`${styles.heading} inner-sec-mt inner-sec-pt ${styles.single_col}`} style={{ borderTop: '1px solid var(--gray-border)' }}>
						<h4 className='primary-color'>Upload Profile Picture and Video</h4>
					</div>

					{/* <div className={styles.fields_wrapper}> */}
					{/* upload input */}
					<div className={`${styles.wrapper} ${styles.imgs_upload_wrapper} ${picture?.canvas === undefined && !picture?.file?.name ? styles.single_col : undefined}`}>
						<div className={styles.inner_wrapper}>
							<label className='black-color' htmlFor='picture'>
								Upload Picture<span className='red-color'>*</span>
							</label>

							{errors.picture?.message && (
								<div className={styles.error_msg} role='alert'>
									{errors?.picture?.message}
								</div>
							)}
						</div>

						<div className={`${styles.input} ${errors.picture ? 'input-error' : undefined}`} onClick={(e) => e.target !== deleteIconRef?.current && setmodal(true)}>
							<svg fill='var(--primary)' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'>
								<path d='M16.88 9.1A4 4 0 0 1 16 17H5a5 5 0 0 1-1-9.9V7a3 3 0 0 1 4.52-2.59A4.98 4.98 0 0 1 17 8c0 .38-.04.74-.12 1.1zM11 11h3l-4-4-4 4h3v3h2v-3z' />
							</svg>

							<span className='gray-color'>{picture?.file?.name ? (picture?.file?.name?.length > 25 ? picture?.file?.name?.substring(0, 25) + '...' + picture?.file?.type?.substring(6) : picture?.file?.name) : 'Select an image'}</span>

							<input
								readOnly
								{...register('picture', {
									required: false,
									validate: () => picture !== 'Select an image' || 'Required'
								})}
								className={styles.input}
								type='test'
								placeholder='png, jpg or webp etc files only'
							/>
						</div>
						<div className={`delete_icons ${styles.delete_btn}`} onClick={(e) => (setpicture('Select an image'), e.stopPropagation(), setValue('picture', ''), clearErrors('picture'))}>
							{picture !== 'Select an image' && (
								<svg ref={deleteIconRef} xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='red'>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										d='m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0'
									/>
								</svg>
							)}
						</div>
					</div>
					{/* uploaded img */}
					{(picture?.canvas || picture?.file?.name) && <Image className={styles.profile_img} src={picture?.canvas !== undefined ? picture?.canvas : imgSrc} width={100} height={100} alt='profile image' onError={() => setimgSrc(noImg)} />}
					{/* </div> */}

					{/* intro video */}
					<div className={`${styles.wrapper} ${styles.imgs_upload_wrapper} ${styles.single_col}`}>
						<div className={styles.inner_wrapper}>
							<label className='black-color' htmlFor='intro_video'>
								Upload your Intro Video (optional)
							</label>
							{errors.intro_video?.message && (
								<div className={styles.error_msg} role='alert'>
									{errors.intro_video?.message}
								</div>
							)}
						</div>
						<div className={`${styles.input} ${errors.intro_video ? 'input-error' : undefined}`}>
							<svg fill='var(--primary)' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'>
								<path d='M16.88 9.1A4 4 0 0 1 16 17H5a5 5 0 0 1-1-9.9V7a3 3 0 0 1 4.52-2.59A4.98 4.98 0 0 1 17 8c0 .38-.04.74-.12 1.1zM11 11h3l-4-4-4 4h3v3h2v-3z' />
							</svg>

							<span>{introVideo}</span>

							<input
								{...register('intro_video', {
									required: false,
									validate: (val) => validateVideo(val),
									onChange: (e) => (setintroVideo(e.target.files[0]?.name ? (e.target.files[0].name?.length > 35 ? e.target.files[0].name?.substring(0, 35) + '...' + e.target.files[0].type?.substring(6) : e.target.files[0].name) : 'Select a video'), videoChangeHandler(e.target.files[0]))
								})}
								className={styles.input}
								accept='video/mp4, .mkv, video/webm'
								type='file'
								placeholder='mp4, mkv or webm files only'
							/>
							<div className={`delete_icons ${styles.delete_video}`} onClick={() => (setintroVideo('Select a video'), setValue('intro_video', ''), clearErrors('intro_video'), setvideoSrc(null))}>
								{introVideo !== 'Select a video' && (
									<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='red'>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											d='m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0'
										/>
									</svg>
								)}
							</div>
						</div>
					</div>

					{videoSrc !== null && !errors?.intro_video && (
						<div className={`${styles.wrapper} ${styles.single_col} sml-shadow black-bg`}>
							<video ref={videoRef} className={styles.video} controls muted>
								<source src={videoSrc} />
							</video>
						</div>
					)}
				</div>

				{/*  */}
				{/* {formsubmit && !formSuccess && <Message className={styles.msg} formSuccess={formSuccess} resMsg={resMsg} />} */}

				{/* {fillAllFields && <div className={`red-color`}>Fill all fields.</div>} */}

				<button type='submit' className={`${styles.btn} blue-btn`}>
					Next
					<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={3} stroke='var(--white)'>
						<path strokeLinecap='round' strokeLinejoin='round' d='M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3' />
					</svg>
				</button>
			</form>
		</>
	)
}

export default VTAbout
