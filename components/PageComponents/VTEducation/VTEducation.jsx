'use client'
import React, { useContext, useEffect, useState } from 'react'
import { Controller, useFieldArray, useForm } from 'react-hook-form'
import styles from './VTEducation.module.css'
import CustomCheckbox from '@/components/UI/CustomCheckbox/CustomCheckbox'
import { months, years } from './data'
import { GlobalProvider } from '@/context/AppProvider'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { LiteLoader } from '@/components/Loader/Loader'
import { fetchSteps } from '@/actions/VT/stepsData'

const VTEducation = ({ userData }) => {
	const { educations, user_job_preference } = userData
	const [loading, setloading] = useState(false)
	const { loginUser, setuserNextStep } = useContext(GlobalProvider)

	const router = useRouter()

	const {
		register,
		setValue,
		watch,
		formState: { errors },
		handleSubmit,
		setError,
		control,
		getValues,
		clearErrors
	} = useForm({
		defaultValues: {
			education: [
				{
					education_level: educations?.length > 0 ? educations[0]?.education_level : '',
					study_field: educations?.length > 0 ? educations[0]?.title : '',
					school_name: educations?.length > 0 ? educations[0]?.name : '',
					school_country: educations?.length > 0 ? educations[0]?.country : '',
					school_city: educations?.length > 0 ? educations[0]?.city : '',
					school_state: educations?.length > 0 ? educations[0]?.state : '',
					school_time_period: educations?.length > 0 && educations[0]?.current_status == 1 ? true : false,
					school_from_month: educations?.length > 0 ? educations[0]?.from_year?.slice(0, educations[0]?.from_year?.lastIndexOf(' ')) : '',
					school_from_year: educations?.length > 0 ? educations[0]?.from_year?.slice(-4) : '',
					school_to_month: educations?.length > 0 ? (educations[0]?.current_status == 1 ? 'Present' : educations[0]?.to_year?.slice(0, educations[0]?.to_year?.lastIndexOf(' '))) : '',
					school_to_year: educations?.length > 0 ? (educations[0]?.current_status == 1 ? 'Present' : educations[0]?.to_year?.slice(-4)) : ''
				}
			]
		}
	})

	const {
		fields: educationFields,
		append: educationAppend,
		remove: educationRemove
	} = useFieldArray({
		control,
		name: 'education'
	})

	const onSubmit = async (data) => {
		window.scrollTo({
			top: 0,
			left: 0,
			behavior: 'smooth'
		})

		setloading(true)
		const { education } = data

		const formData = new FormData()
		formData.append('step', 'education-experience')
		formData.append('user_id', loginUser?.id)
		education?.map((edu, i) => {
			const { education_level, study_field, school_name, school_country, school_city, school_state, school_time_period, school_from_month, school_from_year, school_to_month, school_to_year } = edu
			return (
				formData.append(`education[${i}][education_level]`, education_level),
				formData.append(`education[${i}][school_name]`, school_name),
				formData.append(`education[${i}][study_field]`, study_field),
				formData.append(`education[${i}][city]`, school_city),
				formData.append(`education[${i}][state]`, school_state),
				formData.append(`education[${i}][country]`, school_country),
				formData.append(`education[${i}][current_status]`, school_time_period ? 1 : 0),
				formData.append(`education[${i}][from_year]`, `${school_from_month} ${school_from_year}`),
				formData.append(`education[${i}][to_year]`, school_time_period ? 'present' : `${school_to_month} ${school_to_year}`)
			)
		})

		const res = await fetchSteps(formData)

		if (res?.success) {
			router.push('/vt/location')
		}
		setloading(false)
	}

	const selectClickHandler = (el, i) => {
		const allMenuContainers = Array.from(document.querySelectorAll('.menu-container'))

		allMenuContainers?.map((container) => (container.style.zIndex = 1))

		let clickedMenu = document.querySelectorAll(el)[i]

		clickedMenu.parentElement.parentElement.style.zIndex = 5

		clickedMenu.classList.add(styles.show_select_menu)
		clickedMenu.style.zIndex = 1
	}

	const selectChangeHandler = (el, i) => {
		let clickedMenu = document.querySelectorAll(el)[i]

		clickedMenu.classList.remove(styles.show_select_menu)
		clickedMenu.style.zIndex = -1
	}

	if (typeof window !== 'undefined') {
		document.body.addEventListener('mousedown', (e) => {
			// e.stopPropagation()

			const allMenuRef = Array.from(document.querySelectorAll('.fr_month_list, .to_month_list, .fr_year_list, .to_year_list, .sch_fr_month_list, .sch_fr_year_list, .sch_to_month_list, .sch_to_year_list'))
			allMenuRef.map((ref) => {
				if (!ref?.contains(e.target) && ref?.classList.contains(styles.show_select_menu)) {
					ref.classList.remove(styles.show_select_menu)
				}
			})
		})
	}

	useEffect(() => {
		let allCurrentlyEnrollCheckboxes
		// education
		if (educations?.length > 1) {
			educations?.map((edu, i) => {
				return (
					i > 0 &&
						educationAppend(
							{
								education_level: edu?.education_level,
								study_field: edu?.title,
								school_name: edu?.name,
								school_country: edu?.country,
								school_city: edu?.city,
								school_state: edu?.state,
								school_time_period: educations?.length > 0 && educations[i]?.current_status == 1 ? true : false,
								school_from_month: edu?.from_year?.slice(0, educations[i]?.from_year?.lastIndexOf(' ')),
								school_from_year: edu?.from_year?.slice(-4),
								school_to_month: educations[i]?.current_status == 1 ? 'Present' : edu?.to_year?.slice(0, edu[i]?.to_year?.lastIndexOf(' ')),
								school_to_year: educations[i]?.current_status == 1 ? 'Present' : edu?.to_year?.slice(-4)
							},
							{
								shouldFocus: false
							}
						),
					setTimeout(() => {
						allCurrentlyEnrollCheckboxes = document.querySelectorAll('.currenlty-enroll')
						edu?.current_status === 1 && allCurrentlyEnrollCheckboxes[i]?.querySelector('span').classList.add('input-checked')
					}, 1000)
				)
			})
		}
	}, [])

	// nextstep
	useEffect(() => {
		setuserNextStep(user_job_preference?.next_step)
	}, [])

	//
	const currentDate = new Date()
	const currentYear = currentDate.getFullYear()
	const currentMonth = currentDate.getMonth()

	// for selected dates
	const [activeIndexYear, setactiveIndexYear] = useState(null)
	const [monthcheck, setmonthcheck] = useState([])
	const [monthchecktwo, setmonthchecktwo] = useState([])
	//
	const [monthTocheck, setmonthTocheck] = useState([])
	const [monthTochecktwo, setmonthTochecktwo] = useState([])

	const [yearchecktwo, setyearchecktwo] = useState([])
	const [activeIndex, setactiveIndex] = useState(null)
	const [selectedFromYear, setSelectedFromYear] = useState([])
	const [selectedFromMonth, setSelectedFromMonth] = useState([])
	const [selectedToYear, setSelectedToYear] = useState([])
	const [selectedToMonth, setSelectedToMonth] = useState([])
	const [selectedYear, setSelectedYear] = useState([])
	const [selectedMonth, setSelectedMonth] = useState('')
	const [timeCheck, settimeCheck] = useState(null)

	const getFilteredMonths = (year) => {
		if (parseInt(year, 10) === currentYear) {
			return months?.slice(0, currentMonth + 1)
		}
		return months
	}

	const getFilteredToYears = (toYear, fryear) => {
		if (!fryear) return years?.filter((year) => parseInt(year?.name, 10) >= parseInt(toYear, 10))
		return years?.filter((year) => parseInt(year?.name, 10) >= parseInt(fryear, 10))
	}

	const getFilteredToMonths = (fromYear, fromMonth, toYear) => {
		if (parseInt(toYear, 10) === currentYear) {
			if (fromYear < currentYear) {
				return months?.slice(0, currentMonth + 1)
			}
			const monthIndex = fromMonth ? fromMonth : 'January'
			const newMonth = months?.findIndex((month) => month?.name == monthIndex)
			return months?.slice(newMonth >= currentMonth + 1 ? 0 : newMonth, currentMonth + 1)
		}

		// if (!selectedFromYear || !selectedToYear) return months

		if (parseInt(toYear, 10) == parseInt(fromYear, 10)) {
			const monthIndex = fromMonth ? fromMonth : 'January'
			return months?.slice(months?.findIndex((month) => month?.name == monthIndex))
		}
		return months
	}

	const handleYearChange = (index, value) => {
		setSelectedYear((prev) => {
			const updatedYears = [...prev]
			updatedYears[index] = value || ''
			return updatedYears
		})
	}

	const handleFromYearChange = (index, value) => {
		setSelectedFromYear((prev) => {
			const updatedFromYears = [...prev]
			updatedFromYears[index] = value || ''
			return updatedFromYears
		})
	}

	const handleFromMonthChange = (index, value) => {
		setSelectedFromMonth((prev) => {
			const updatedFromYears = [...prev]
			updatedFromYears[index] = value || ''
			return updatedFromYears
		})
	}

	const handleToYearChange = (index, value) => {
		setSelectedToYear((prev) => {
			const updatedToYears = [...prev]
			updatedToYears[index] = value || ''
			return updatedToYears
		})
	}

	const handleToMonthChange = (index, value) => {
		setSelectedToMonth((prev) => {
			const updatedToYears = [...prev]
			updatedToYears[index] = value || ''
			return updatedToYears
		})
	}

	const handleFromMonthCheck = (index, value) => {
		setmonthcheck((prev) => {
			const updatedFromCheck = [...prev]
			updatedFromCheck[index] = value || ''
			return updatedFromCheck
		})
	}

	const handleFromMonthCheck2 = (index, value) => {
		setmonthchecktwo((prev) => {
			const updatedFromCheck = [...prev]
			updatedFromCheck[index] = value || ''
			return updatedFromCheck
		})
	}

	const handleToYearCheck2 = (index, value) => {
		setyearchecktwo((prev) => {
			const updatedFromCheck = [...prev]
			updatedFromCheck[index] = value || ''
			return updatedFromCheck
		})
	}

	const handleToMonthCheck = (index, value) => {
		setmonthTocheck((prev) => {
			const updatedToCheck = [...prev]
			updatedToCheck[index] = value || ''
			return updatedToCheck
		})
	}

	const handleToMonthCheck2 = (index, value) => {
		setmonthTochecktwo((prev) => {
			const updatedToCheck = [...prev]
			updatedToCheck[index] = value || ''
			return updatedToCheck
		})
	}

	return (
		<>
			<LiteLoader className={`${loading ? 'show-bd' : 'hide-bd'} modal-bg transition`} />
			<form onSubmit={handleSubmit(onSubmit)}>
				{educationFields?.map((field, i) => {
					const { school_from_year, school_from_month, school_to_year, school_to_month } = field

					return (
						<div key={field?.id}>
							{i === 0 && (
								<div className={`${styles.heading} `} style={{ marginBottom: '1.5rem' }}>
									<h4 className='primary-color'>Education Experience</h4>
									<p className='gray-color'>Add your education experience</p>
								</div>
							)}
							<div className={`${styles.fields_wrapper}`} style={{ marginTop: i === 0 ? '1.5rem' : '2.5rem' }}>
								{/* Level of Education */}
								<div className={styles.wrapper}>
									<div className={styles.inner_wrapper}>
										<label className='black-color' htmlFor={`education.${i}.education_level`}>
											Level of Education<span className='red-color'>*</span>
										</label>
										{errors?.education !== undefined && (
											<>
												{errors?.education[i]?.education_level?.type === 'required' && (
													<div className={styles.error_msg} role='alert'>
														required
													</div>
												)}
												{errors?.education[i]?.education_level?.message && (
													<div className={styles.error_msg} role='alert'>
														{errors?.education[i]?.education_level?.message}
													</div>
												)}
											</>
										)}
									</div>

									<input
										className={`${styles.input} ${errors?.education !== undefined && errors?.education[i]?.education_level ? 'input-error' : undefined}`}
										{...register(`education.${i}.education_level`, {
											required: true,
											onChange: (e) => setValue(`education.${i}.education_level`, e.target.value)
										})}
										aria-invalid={errors?.education !== undefined && errors?.education[i]?.education_level ? 'true' : 'false'}
										type='text'
										placeholder='Level of Education'
										name={`education.${i}.education_level`}
									/>
								</div>

								{/* Fideld of Study */}
								<div className={styles.wrapper}>
									<div className={styles.inner_wrapper}>
										<label className='black-color' htmlFor={`education.${i}.study_field`}>
											Field of Study<span className='red-color'>*</span>
										</label>
										{errors?.education !== undefined && (
											<>
												{errors?.education[i]?.study_field?.type === 'required' && (
													<div className={styles.error_msg} role='alert'>
														required
													</div>
												)}
												{errors?.education[i]?.study_field?.message && (
													<div className={styles.error_msg} role='alert'>
														{errors?.education[i]?.study_field?.message}
													</div>
												)}
											</>
										)}
									</div>

									<input
										className={`${styles.input} ${errors?.education !== undefined && errors?.education[i]?.study_field ? 'input-error' : undefined}`}
										{...register(`education.${i}.study_field`, {
											required: true,
											onChange: (e) => setValue(`education.${i}.study_field`, e.target.value)
										})}
										aria-invalid={errors?.education !== undefined && errors?.education[i]?.study_field ? 'true' : 'false'}
										type='text'
										placeholder='Fideld of Study'
										name={`education.${i}.study_field`}
									/>
								</div>

								{/* School Name */}
								<div className={styles.wrapper}>
									<div className={styles.inner_wrapper}>
										<label className='black-color' htmlFor={`education.${i}.school_name`}>
											School Name<span className='red-color'>*</span>
										</label>
										{errors?.education !== undefined && (
											<>
												{errors?.education[i]?.school_name?.type === 'required' && (
													<div className={styles.error_msg} role='alert'>
														required
													</div>
												)}
												{errors?.education[i]?.school_name?.message && (
													<div className={styles.error_msg} role='alert'>
														{errors?.education[i]?.school_name?.message}
													</div>
												)}
											</>
										)}
									</div>

									<input
										className={`${styles.input} ${errors?.education !== undefined && errors?.education[i]?.school_name ? 'input-error' : undefined}`}
										{...register(`education.${i}.school_name`, {
											required: true,
											onChange: (e) => setValue(`education.${i}.school_name`, e.target.value)
										})}
										aria-invalid={errors?.education !== undefined && errors?.education[i]?.school_name ? 'true' : 'false'}
										type='text'
										placeholder='School Name'
										name={`education.${i}.school_name`}
									/>
								</div>

								{/* city */}
								<div className={styles.wrapper}>
									<div className={styles.inner_wrapper}>
										<label className='black-color' htmlFor={`education.${i}.school_city`}>
											City<span className='red-color'>*</span>
										</label>
										{errors?.education !== undefined && (
											<>
												{errors?.education[i]?.school_city?.type === 'required' && (
													<div className={styles.error_msg} role='alert'>
														required
													</div>
												)}
												{errors?.education[i]?.school_city?.message && (
													<div className={styles.error_msg} role='alert'>
														{errors?.education[i]?.school_city?.message}
													</div>
												)}
											</>
										)}
									</div>

									<input
										className={`${styles.input} ${errors?.education !== undefined && errors?.education[i]?.school_city ? 'input-error' : undefined}`}
										{...register(`education.${i}.school_city`, {
											required: true,
											onChange: (e) => setValue(`education.${i}.school_city`, e.target.value)
										})}
										aria-invalid={errors?.education !== undefined && errors?.education[i]?.school_city ? 'true' : 'false'}
										type='text'
										placeholder='City'
										name={`education.${i}.school_city`}
									/>
								</div>

								{/* state */}
								<div className={styles.wrapper}>
									<div className={styles.inner_wrapper}>
										<label className='black-color' htmlFor={`education.${i}.school_state`}>
											State<span className='red-color'>*</span>
										</label>
										{errors?.education !== undefined && (
											<>
												{errors?.education[i]?.school_state?.type === 'required' && (
													<div className={styles.error_msg} role='alert'>
														required
													</div>
												)}
												{errors?.education[i]?.school_state?.message && (
													<div className={styles.error_msg} role='alert'>
														{errors?.education[i]?.school_state?.message}
													</div>
												)}
											</>
										)}
									</div>

									<input
										className={`${styles.input} ${errors?.education !== undefined && errors?.education[i]?.school_state ? 'input-error' : undefined}`}
										{...register(`education.${i}.school_state`, {
											required: true,
											onChange: (e) => setValue(`education.${i}.school_state`, e.target.value)
										})}
										aria-invalid={errors?.education !== undefined && errors?.education[i]?.school_state ? 'true' : 'false'}
										type='text'
										placeholder='State'
										name={`education.${i}.school_state`}
									/>
								</div>

								{/* country */}
								<div className={styles.wrapper}>
									<div className={styles.inner_wrapper}>
										<label className='black-color' htmlFor={`education.${i}.school_country`}>
											Country<span className='red-color'>*</span>
										</label>
										{errors?.education !== undefined && (
											<>
												{errors?.education[i]?.school_country?.type === 'required' && (
													<div className={styles.error_msg} role='alert'>
														required
													</div>
												)}
												{errors?.education[i]?.school_country?.message && (
													<div className={styles.error_msg} role='alert'>
														{errors?.education[i]?.school_country?.message}
													</div>
												)}
											</>
										)}
									</div>

									<input
										className={`${styles.input} ${errors?.education !== undefined && errors?.education[i]?.school_country ? 'input-error' : undefined}`}
										{...register(`education.${i}.school_country`, {
											required: true,
											onChange: (e) => setValue(`education.${i}.school_country`, e.target.value)
										})}
										aria-invalid={errors?.education !== undefined && errors?.education[i]?.school_country ? 'true' : 'false'}
										type='text'
										placeholder='Country'
										name={`education.${i}.school_country`}
									/>
								</div>

								{/* currently study here */}
								<div className={`${styles.wrapper} ${styles.single_col}`}>
									<div className={styles.inner_wrapper}>
										<label className='black-color semibold-text' htmlFor={`education.${i}.school_time_period`} style={{ fontSize: 'var(--h4)', marginTop: '0.75rem' }}>
											Time Period
										</label>
									</div>
									<div className='currenlty-enroll'>
										<Controller
											control={control}
											name={`education.${i}.school_time_period`}
											render={({ field: { onBlur } }) => (
												<CustomCheckbox
													defaultChecked={educations[i]?.current_status == 1 ? true : false}
													type='checkbox'
													labeltitle='Currently Enrolled here'
													name='work-here'
													className={styles.check_label}
													onChange={(e) => {
														e.target.parentElement.querySelector('span').classList.contains('input-checked') && e.target.parentElement.querySelector('span').classList.remove('input-checked')

														if (e.target.checked) {
															setValue(`education.${i}.school_time_period`, true)
															setValue(`education.${i}.school_to_month`, 'Present')
															setValue(`education.${i}.school_to_year`, 'Present')
															settimeCheck(false)
															clearErrors(`education.${i}.school_to_year`)
															clearErrors(`education.${i}.school_to_month`)
														} else {
															setValue(`education.${i}.school_time_period`, false)
															setValue(`education.${i}.school_to_month`, 'Select month')
															setValue(`education.${i}.school_to_year`, 'Select year')
															settimeCheck(true)
															handleToYearChange(i, '')
															handleToYearCheck2(i, '')
															setactiveIndexYear(i)
															handleToMonthChange(i, '')
															handleToMonthCheck(i, i)
														}
													}}
												/>
											)}
										/>
									</div>
								</div>

								{/* from year */}
								<div className={`${styles.wrapper} ${errors?.education !== undefined && errors?.education[i]?.school_to_year ? styles.hide_label : undefined} menu-container`}>
									<div className={styles.inner_wrapper}>
										<label className='black-color' htmlFor={`education.${i}.school_from_year`}>
											From<span className='red-color'>*</span>
										</label>
										{errors?.education !== undefined && (
											<>
												{errors?.education[i]?.school_from_year?.type === 'required' && (
													<div className={styles.error_msg} role='alert'>
														required
													</div>
												)}
												{errors?.education[i]?.school_from_year?.message && (
													<div className={styles.error_msg} role='alert'>
														{errors?.education[i]?.school_from_year?.message}
													</div>
												)}
											</>
										)}
									</div>

									<div className={`${styles.list_container} ${errors?.education !== undefined && errors?.education[i]?.school_from_year ? 'input-error' : undefined} gray-border list-container custom-select-container`} tabIndex={0}>
										<div className={`white-bg ${styles.val_wrapper}`} onClick={() => selectClickHandler('.sch_fr_year_list', i)}>
											<div className={`${styles.input_wrapper} gray-color month-val white-bg`}>
												<input
													readOnly
													className={`${styles.input}`}
													{...register(`education.${i}.school_from_year`, {
														required: true
													})}
													aria-invalid={errors?.education !== undefined && errors?.education[i]?.school_from_year ? 'true' : 'false'}
													type='text'
													placeholder='Select year'
													name={`education.${i}.school_from_year`}
												/>
											</div>
											{years !== undefined && years?.length > 0 && (
												<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--gray-icon)'>
													<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5' />
												</svg>
											)}
										</div>

										{years?.length > 0 && (
											<div className={`${styles.list_wrapper} sch_fr_year_list gray-border shadow transition `}>
												{years?.map((year, ind) => {
													return (
														<CustomCheckbox
															defaultChecked={educations[i]?.from_year?.slice(-4) == year?.name ? true : false}
															className={`input custom-select`}
															key={ind}
															type='radio'
															labeltitle={year?.name}
															value={year?.name}
															title={year?.name}
															name={`education.${i}.school_from_year`}
															onChange={(e) => {
																const selectedYearValue = e.target.value
																if (((educations[i]?.current_status == 0 || educations[i]?.current_status == undefined) && timeCheck == null) || timeCheck) {
																	// only for to month
																	const selectFrom = selectedFromYear[i] == undefined ? school_from_year : selectedFromYear[i]
																	const selectTo = selectedYearValue ? selectedYearValue : school_to_year
																	const selectFMonth = selectedFromMonth[i] == undefined ? school_from_month : selectedFromMonth[i]
																	const selectTMonth = selectedToMonth[i] == undefined ? school_to_month : selectedToMonth[i]
																	const fromIndex = months?.findIndex((month) => month?.name == selectFMonth)
																	const ToIndex = months?.findIndex((month) => month?.name == selectTMonth)
																	if (selectFrom == selectTo) {
																		if (fromIndex > ToIndex) {
																			handleToMonthChange(i, '')
																			handleToMonthCheck(i, i)
																			setValue(`work.${i}.to_month`, 'Select month')
																		}
																	}
																	const selectCheck = selectedToYear[i] == undefined ? selectedYearValue > school_to_year : selectedYearValue > selectedToYear[i]
																	// const selectCheckMonth = selectedToYear[i] == undefined ? selectedYearValue == school_to_year : selectedYearValue == selectedToYear[i]
																	// console.log('selectCheck', selectCheck)
																	// if (selectCheckMonth) {
																	// 	setValue(`work.${i}.to_month`, 'Select month')
																	// 	handleToMonthChange(i, '')
																	// 	handleToMonthCheck(i, i)
																	// }
																	if (selectCheck) {
																		setValue(`education.${i}.school_to_year`, 'Select year')
																		handleToYearChange(i, '')
																		setactiveIndexYear(i)
																		//
																		setValue(`education.${i}.school_to_month`, 'Select month')
																		handleToMonthChange(i, '')
																		handleToMonthCheck(i, i)
																	}
																}
																if (selectedYearValue == currentYear) {
																	handleFromMonthChange(i, '')
																	setValue(`education.${i}.school_from_month`, '')
																	handleFromMonthCheck(i, i)
																}
																handleFromYearChange(i, selectedYearValue)
																handleYearChange(i, selectedYearValue)
																setSelectedMonth('')
																setValue(`education.${i}.school_from_year`, selectedYearValue)
																clearErrors(`education.${i}.school_from_year`)
																selectChangeHandler('.sch_fr_year_list', i)
																// handleFromMonthCheck(i, i)
																setactiveIndex(i)
															}}
														/>
													)
												})}
											</div>
										)}
									</div>
								</div>

								{/* from month */}
								<div className={`${styles.wrapper} ${styles.year} menu-container`}>
									<div className={styles.inner_wrapper}>
										<label htmlFor={`education.${i}.school_from_month`}>
											<span>month</span>
										</label>
										{errors?.education !== undefined && (
											<>
												{errors?.education[i]?.school_from_month?.type === 'required' && (
													<div className={styles.error_msg} role='alert'>
														required
													</div>
												)}
												{errors?.education[i]?.school_from_month?.message && (
													<div className={styles.error_msg} role='alert'>
														{errors?.education[i]?.school_from_month?.message}
													</div>
												)}
											</>
										)}
									</div>

									<div className={`${styles.list_container} ${errors?.education !== undefined && errors?.education[i]?.school_from_month ? 'input-error' : undefined} gray-border list-container custom-select-container`} tabIndex={0}>
										<div
											className={`white-bg ${styles.val_wrapper} ${!(activeIndex == i || school_from_year || selectedFromYear[i]) ? styles.input_exp_date : undefined}`}
											onClick={!(activeIndex == i || school_from_year || selectedFromYear[i]) ? null : () => selectClickHandler('.sch_fr_month_list', i)}
										>
											<div className={`${styles.input_wrapper} gray-color month-val white-bg`}>
												<input
													readOnly
													className={`${styles.input} ${!(activeIndex == i || school_from_year || selectedFromYear[i]) ? styles.input_exp_date : undefined}`}
													{...register(`education.${i}.school_from_month`, {
														required: true
													})}
													aria-invalid={errors?.education !== undefined && errors?.education[i]?.school_from_month ? 'true' : 'false'}
													type='text'
													placeholder='Select month'
													name={`education.${i}.school_from_month`}
													disabled={activeIndex == i || school_from_year || selectedFromYear[i] ? false : true}
												/>
											</div>
											{months !== undefined && months?.length > 0 && (
												<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--gray-icon)'>
													<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5' />
												</svg>
											)}
										</div>

										{getFilteredMonths(selectedYear !== '' ? selectedYear : school_from_year)?.length > 0 && (
											<div className={`${styles.list_wrapper} sch_fr_month_list gray-border shadow transition `}>
												{getFilteredMonths(selectedYear?.length > 0 ? selectedYear[i] : school_from_year)?.map((month, ind) => {
													return (
														<CustomCheckbox
															checked={monthcheck[i] == i || monthchecktwo[i] == i ? selectedFromMonth[i] == month?.name : educations[i]?.from_year?.slice(0, educations[i]?.from_year?.lastIndexOf(' ')) == month?.name}
															className={`input custom-select`}
															key={ind}
															type='radio'
															labeltitle={month?.name}
															value={month?.name}
															title={month?.name}
															name={`education.${i}.school_from_month`}
															onChange={(e) => {
																const selectedMonthValue = e.target.value
																handleFromMonthChange(i, selectedMonthValue)
																const selectFrom = selectedFromYear[i] == undefined ? school_from_year : selectedFromYear[i]
																const selectTo = selectedToYear[i] == undefined ? school_to_year : selectedToYear[i]
																const selectFMonth = selectedMonthValue ? selectedMonthValue : school_from_month
																const selectTMonth = selectedToMonth[i] == undefined ? school_to_month : selectedToMonth[i]
																const fromIndex = months?.findIndex((month) => month?.name == selectFMonth)
																const ToIndex = months?.findIndex((month) => month?.name == selectTMonth)
																if (selectFrom == selectTo) {
																	if (fromIndex > ToIndex) {
																		handleToMonthChange(i, '')
																		handleToMonthCheck(i, i)
																		setValue(`education.${i}.school_to_month`, '')
																	}
																}
																setSelectedMonth(selectedMonthValue)
																setValue(`education.${i}.school_from_month`, selectedMonthValue)
																clearErrors(`education.${i}.school_from_month`)
																selectChangeHandler('.sch_fr_month_list', i)
																handleFromMonthCheck2(i, i)
															}}
														/>
													)
												})}
											</div>
										)}
									</div>
								</div>

								{/* to year */}
								<div className={`${styles.wrapper}  ${errors?.education !== undefined && errors?.education[i]?.school_to_year ? styles.hide_label : undefined} menu-container`}>
									<div className={styles.inner_wrapper}>
										<label className='black-color' htmlFor={`education.${i}.school_to_year`}>
											To<span className='red-color'>*</span>
										</label>
										{errors?.education !== undefined && (
											<>
												{errors?.education[i]?.school_to_year?.type === 'required' && (
													<div className={styles.error_msg} role='alert'>
														required
													</div>
												)}
												{errors?.education[i]?.school_to_year?.message && (
													<div className={styles.error_msg} role='alert'>
														{errors?.education[i]?.school_to_year?.message}
													</div>
												)}
											</>
										)}
									</div>

									<div className={`${styles.list_container} ${errors?.education !== undefined && errors?.education[i]?.school_to_year ? 'input-error' : undefined} gray-border list-container custom-select-container`} tabIndex={0}>
										<div
											className={`white-bg ${styles.val_wrapper} ${!(activeIndex == i || school_from_year || selectedFromYear[i]) ? styles.input_exp_date : undefined}`}
											onClick={!(activeIndex == i || school_from_year || selectedFromYear[i]) ? null : () => !watch(`education.${i}.school_time_period`) && selectClickHandler('.sch_to_year_list', i)}
										>
											<div className={`${styles.input_wrapper} gray-color month-val white-bg`}>
												<input
													readOnly
													className={`${styles.input} ${!(activeIndex == i || school_from_year || selectedFromYear[i]) ? styles.input_exp_date : undefined}`}
													{...register(`education.${i}.school_to_year`, {
														required: true,
														validate: (val) => val !== 'Select year' || 'required'
													})}
													aria-invalid={errors?.education !== undefined && errors?.education[i]?.school_to_year ? 'true' : 'false'}
													type='text'
													placeholder='Select year'
													name={`education.${i}.school_to_year`}
													disabled={activeIndex == i || school_from_year || selectedFromYear[i] ? false : true}
												/>
											</div>
											{years !== undefined && years?.length > 0 && (
												<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--gray-icon)'>
													<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5' />
												</svg>
											)}
										</div>

										{getFilteredToYears(school_from_year, selectedFromYear[i])?.length > 0 && (
											<div className={`${styles.list_wrapper} sch_to_year_list gray-border shadow transition `}>
												{getFilteredToYears(school_from_year, selectedFromYear[i])?.map((year, ind) => {
													return (
														<CustomCheckbox
															checked={activeIndexYear == i ? false : yearchecktwo[i] == i ? selectedToYear[i] == year?.name : educations[i]?.to_year?.slice(-4) == year?.name}
															className={`input custom-select`}
															key={ind}
															type='radio'
															labeltitle={year?.name}
															value={year?.name}
															title={year?.name}
															name={`education.${i}.school_to_year`}
															onChange={(e) => {
																const selectedYearValue = e.target.value
																handleToYearChange(i, selectedYearValue)
																if (selectedYearValue == currentYear) {
																	handleToMonthChange(i, '')
																	handleToMonthCheck(i, i)
																	setValue(`education.${i}.school_to_month`, '')
																}
																const selectFrom = selectedFromYear[i] == undefined ? school_from_year : selectedFromYear[i]
																const selectTo = selectedYearValue ? selectedYearValue : school_to_year
																const selectFMonth = selectedFromMonth[i] == undefined ? school_from_month : selectedFromMonth[i]
																const selectTMonth = selectedToMonth[i] == undefined ? school_to_month : selectedToMonth[i]
																const fromIndex = months?.findIndex((month) => month?.name == selectFMonth)
																const ToIndex = months?.findIndex((month) => month?.name == selectTMonth)
																if (selectFrom == selectTo) {
																	if (fromIndex > ToIndex) {
																		handleToMonthChange(i, '')
																		handleToMonthCheck(i, i)
																		setValue(`education.${i}.school_to_month`, '')
																	}
																}
																setValue(`education.${i}.school_to_year`, selectedYearValue)
																clearErrors(`education.${i}.school_to_year`)
																selectChangeHandler('.sch_to_year_list', i)
																handleToYearCheck2(i, i)
																setactiveIndexYear(null)
															}}
														/>
													)
												})}
											</div>
										)}
									</div>

									{/* <input
											className={`${styles.input} ${errors?.education !== undefined && errors?.education[i]?.school_to_year ? 'input-error' : undefined}`}
											{...register(`education.${i}.school_to_year`, {
												required: true,
												onChange: (e) => setValue(`education.${i}.school_to_year`, e.target.value)
											})}
											aria-invalid={errors?.education !== undefined && errors?.education[i]?.school_to_year ? 'true' : 'false'}
											type='text'
											placeholder='Year'
											name={`education.${i}.school_to_year`}
										/> */}
								</div>

								{/* to month */}
								<div className={`${styles.wrapper} ${styles.year} menu-container`}>
									<div className={styles.inner_wrapper}>
										<label htmlFor={`education.${i}.school_to_month`}>
											<span>month</span>
										</label>
										{errors?.education !== undefined && (
											<>
												{errors?.education[i]?.school_to_month?.type === 'required' && (
													<div className={styles.error_msg} role='alert'>
														required
													</div>
												)}
												{errors?.education[i]?.school_to_month?.message && (
													<div className={styles.error_msg} role='alert'>
														{errors?.education[i]?.school_to_month?.message}
													</div>
												)}
											</>
										)}
									</div>

									<div className={`${styles.list_container} ${errors?.education !== undefined && errors?.education[i]?.school_to_month ? 'input-error' : undefined} gray-border list-container custom-select-container`} tabIndex={0}>
										<div
											className={`white-bg ${styles.val_wrapper} ${!(activeIndex == i || school_from_year || selectedFromYear[i]) ? styles.input_exp_date : undefined}`}
											onClick={!(activeIndex == i || school_from_year || selectedFromYear[i]) ? null : () => !watch(`education.${i}.school_time_period`) && selectClickHandler('.sch_to_month_list', i)}
										>
											<div className={`${styles.input_wrapper} gray-color month-val white-bg`}>
												<input
													readOnly
													className={`${styles.input} ${!(activeIndex == i || school_from_year || selectedFromYear[i]) ? styles.input_exp_date : undefined}`}
													{...register(`education.${i}.school_to_month`, {
														required: true,
														validate: (val) => val !== 'Select month' || 'required'
													})}
													aria-invalid={errors?.education !== undefined && errors?.education[i]?.school_to_month ? 'true' : 'false'}
													type='text'
													placeholder='Select month'
													name={`education.${i}.school_to_month`}
													disabled={activeIndex == i || school_from_year || selectedFromYear[i] ? false : true}
												/>
											</div>
											{months !== undefined && months?.length > 0 && (
												<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--gray-icon)'>
													<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5' />
												</svg>
											)}
										</div>

										{/* {getFilteredToMonths()?.length > 0 && ( */}
										<div className={`${styles.list_wrapper} sch_to_month_list gray-border shadow transition `}>
											{getFilteredToMonths(selectedFromYear[i] || school_from_year, selectedFromMonth[i] == '' ? 'January' : selectedFromMonth[i] || school_from_month, selectedToYear[i] || school_to_year)?.map((month, ind) => {
												return (
													<CustomCheckbox
														checked={monthTocheck[i] == i || monthTochecktwo[i] == i ? selectedToMonth[i] == month.name : educations[i]?.to_year?.slice(0, educations[i]?.to_year?.lastIndexOf(' ')) === month?.name}
														className={`input custom-select`}
														key={ind}
														type='radio'
														labeltitle={month?.name}
														value={month?.name}
														title={month?.name}
														name={`education.${i}.school_to_month`}
														onChange={(e) => {
															const selectedMonthValue = e.target.value
															handleToMonthChange(i, selectedMonthValue)
															setValue(`education.${i}.school_to_month`, selectedMonthValue)
															clearErrors(`education.${i}.school_to_month`)
															selectChangeHandler('.sch_to_month_list', i)
															handleToMonthCheck2(i, i)
														}}
													/>
												)
											})}
										</div>
										{/* )} */}
									</div>
								</div>

								<div className={`${styles.btns_wrapper} ${styles.single_col}`} style={{ justifyContent: i > 0 && i === educationFields?.length - 1 ? 'space-between' : 'center' }}>
									{i === educationFields?.length - 1 && (
										<button
											type='button'
											className={`${styles.btn_more} sml-btn primary-border primary-color white-bg rotate-svg`}
											onClick={() => educationAppend({ education_level: '', study_field: '', school_name: '', school_country: '', school_city: '', school_state: '', school_time_period: false, school_from_month: '', school_from_year: '', school_to_month: '', school_to_year: '' })}
										>
											Add More
											<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={2} stroke='var(--primary)' className='transition'>
												<path strokeLinecap='round' strokeLinejoin='round' d='M12 4.5v15m7.5-7.5h-15' />
											</svg>
										</button>
									)}
									{i > 0 && (
										<button className={`${styles.delete} ${styles.btn_more} sml-btn red-color white-bg`} onClick={() => educationRemove(i)}>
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
							</div>
						</div>
					)
				})}
				<div className={styles.btns_wrapper}>
					<Link href='/vt/experience'>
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

export default VTEducation
