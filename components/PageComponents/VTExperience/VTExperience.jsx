'use client'
import React, { useContext, useEffect, useState } from 'react'
import { Controller, useFieldArray, useForm } from 'react-hook-form'
import styles from './VTExperience.module.css'
import CustomCheckbox from '@/components/UI/CustomCheckbox/CustomCheckbox'
import { useRouter } from 'next/navigation'
import { GlobalProvider } from '@/context/AppProvider'
import { months, years } from '../../PageComponents/VTEducation/data'
import Link from 'next/link'
import { LiteLoader } from '@/components/Loader/Loader'
import { fetchSteps } from '@/actions/VT/stepsData'
// import DateSelect from './DateSelect/DateSelect'

const VTExperience = ({ userData }) => {
	const { works, user_job_preference } = userData
	const [loading, setloading] = useState(false)
	const [userExp, setuserExp] = useState(works[0]?.fresher === 'Y' ? 'fresh' : 'exp')
	const router = useRouter()

	const { loginUser, setuserNextStep } = useContext(GlobalProvider)

	const {
		register,
		setValue,
		watch,
		formState: { errors },
		handleSubmit,
		control,

		clearErrors
	} = useForm({
		defaultValues: {
			work: [
				{
					job_title: works?.length > 0 ? works[0]?.title : '',
					company: works?.length > 0 ? works[0]?.name : '',
					state: works?.length > 0 ? works[0]?.state : '',
					country: works?.length > 0 ? works[0]?.country : '',
					time_period: works?.length > 0 && works[0]?.current_status == 1 ? true : false,
					from_month: works?.length > 0 ? works[0]?.from_year?.slice(0, works[0]?.from_year?.lastIndexOf(' ')) : '',
					from_year: works?.length > 0 ? works[0]?.from_year?.slice(-4) : '',
					to_month: works?.length > 0 ? (works[0]?.current_status == 1 ? 'Present' : works[0]?.to_year?.slice(0, works[0]?.to_year?.lastIndexOf(' '))) : '',
					to_year: works?.length > 0 ? (works[0]?.current_status == 1 ? 'Present' : works[0]?.to_year?.slice(-4)) : '',
					description: works?.length > 0 ? works[0]?.description : ''
				}
			]
		}
	})

	const {
		fields: workFields,
		append: workAppend,
		remove: workRemove
	} = useFieldArray({
		control,
		name: 'work'
	})

	const onSubmit = async (data) => {
		window.scrollTo({
			top: 0,
			left: 0,
			behavior: 'smooth'
		})

		setloading(true)
		const { work } = data
		const formData = new FormData()
		formData.append('step', 'work-experience')
		formData.append('user_id', loginUser?.id)
		userExp === 'exp'
			? work?.map((work, i) => {
					const { job_title, company, state, country, time_period, from_month, from_year, to_month, to_year, description } = work
					return (
						formData.append(`work[${i}][title]`, job_title),
						formData.append(`work[${i}][name]`, company),
						formData.append(`work[${i}][state]`, state),
						formData.append(`work[${i}][country]`, country),
						formData.append(`work[${i}][current_status]`, time_period ? 1 : 0),
						formData.append(`work[${i}][from_year]`, `${from_month} ${from_year}`),
						formData.append(`work[${i}][to_year]`, time_period ? 'present' : `${to_month} ${to_year}`),
						formData.append(`work[${i}][description]`, description)
					)
			  })
			: formData.append(`work`, 'fresher')

		const res = await fetchSteps(formData)

		if (res?.success) {
			router.push('/vt/qualifications')
		}
		setloading(false)
	}

	const selectChangeHandler = (el, i) => {
		let clickedMenu = document.querySelectorAll(el)[i]

		clickedMenu.classList.remove(styles.show_select_menu)
		clickedMenu.style.zIndex = -1
	}

	// close menus on click outside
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
		let allCurrentlyWorkCheckboxes

		// work
		if (works?.length > 1) {
			works?.map((work, i) => {
				return (
					i > 0 &&
						workAppend(
							{
								job_title: work?.title,
								company: work?.name,
								state: work?.state,
								country: work?.country,
								time_period: works?.length > 0 && works[i]?.current_status == 1 ? true : false,
								from_month: work?.from_year?.slice(0, works[i]?.from_year?.lastIndexOf(' ')),
								from_year: work?.from_year?.slice(-4),
								to_month: works[i]?.current_status == 1 ? 'Present' : work?.to_year?.slice(0, works[i]?.to_year?.lastIndexOf(' ')),
								to_year: works[i]?.current_status == 1 ? 'Present' : work?.to_year?.slice(-4),
								description: work?.description
							},
							{
								shouldFocus: false
							}
						),
					setTimeout(() => {
						allCurrentlyWorkCheckboxes = document.querySelectorAll('.currently-work')
						work?.current_status == 1 && allCurrentlyWorkCheckboxes[i]?.querySelector('label span').classList.add('input-checked')
					}, 1000)
				)
			})
		}
	}, [])

	// nextstep
	useEffect(() => {
		setuserNextStep(user_job_preference?.next_step)
	}, [])

	const selectClickHandler = (el, i) => {
		const allMenuContainers = Array.from(document.querySelectorAll('.menu-container'))

		allMenuContainers?.map((container) => (container.style.zIndex = 1))

		let clickedMenu = document.querySelectorAll(el)[i]

		clickedMenu.parentElement.parentElement.style.zIndex = 5

		clickedMenu.classList.add(styles.show_select_menu)
		clickedMenu.style.zIndex = 1
	}

	//////////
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
		// console.log('fromMonth', fromMonth)
		if (parseInt(toYear, 10) === currentYear) {
			// console.log('first1')
			// console.log('toyear', toYear)
			if (fromYear < currentYear) {
				// console.log('first2')
				return months?.slice(0, currentMonth + 1)
			}
			// console.log('first3')
			const monthIndex = fromMonth ? fromMonth : 'January'
			const newMonth = months?.findIndex((month) => month?.name == monthIndex)
			return months?.slice(newMonth >= currentMonth + 1 ? 0 : newMonth, currentMonth + 1)
		}

		// if (!selectedFromYear || !selectedToYear) return months

		if (parseInt(toYear, 10) == parseInt(fromYear, 10)) {
			// console.log('first4')
			const monthIndex = fromMonth ? fromMonth : 'January'
			return months?.slice(months?.findIndex((month) => month?.name == monthIndex))
		}
		// console.log('first5')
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
				{workFields?.map((field, i) => {
					const { from_year, from_month, to_year, to_month } = field
					return (
						<div key={field?.id}>
							{i === 0 && (
								<>
									<div className={`${styles.heading} `} style={{ marginBottom: '1.5rem' }}>
										<h4 className='primary-color'>Work Experience</h4>
										<p className='gray-color'>Add your work experience</p>
									</div>
									<div className={styles.checkbox_wrapper}>
										<div className={styles.checkbox_container}>
											<CustomCheckbox type='radio' name={'expereinced'} labeltitle='Experienced' defaultChecked={userExp === 'exp' ? true : false} onClick={() => setuserExp('exp')} className={styles.check_label} />
											<CustomCheckbox type='radio' name={'expereinced'} labeltitle='Fresher' defaultChecked={userExp === 'fresh' ? true : false} onClick={() => setuserExp('fresh')} className={styles.check_label} />
										</div>
									</div>
								</>
							)}

							{userExp === 'exp' && (
								<div className={`${styles.fields_wrapper}`} style={{ marginTop: i === 0 ? '1.5rem' : '3.5rem' }}>
									{/* job title */}
									<div className={styles.wrapper}>
										<div className={styles.inner_wrapper}>
											<label className='black-color' htmlFor={`work.${i}.job_title`}>
												Job Title<span className='red-color'>*</span>
											</label>
											{errors?.work !== undefined && (
												<>
													{errors?.work[i]?.job_title?.type === 'required' && (
														<div className={styles.error_msg} role='alert'>
															required
														</div>
													)}
													{errors?.work[i]?.job_title?.message && (
														<div className={styles.error_msg} role='alert'>
															{errors?.work[i]?.job_title?.message}
														</div>
													)}
												</>
											)}
										</div>

										<input
											className={`${styles.input} ${errors?.work !== undefined && errors?.work[i]?.job_title ? 'input-error' : undefined}`}
											{...register(`work.${i}.job_title`, {
												required: true,
												onChange: (e) => setValue(`work.${i}.job_title`, e.target.value)
											})}
											aria-invalid={errors?.work !== undefined && errors?.work[i]?.job_title ? 'true' : 'false'}
											type='text'
											placeholder='Job title'
											name={`work.${i}.job_title`}
										/>
									</div>

									{/* company */}
									<div className={styles.wrapper}>
										<div className={styles.inner_wrapper}>
											<label className='black-color' htmlFor={`work.${i}.company`}>
												Company<span className='red-color'>*</span>
											</label>
											{errors?.work !== undefined && (
												<>
													{errors?.work[i]?.company?.type === 'required' && (
														<div className={styles.error_msg} role='alert'>
															required
														</div>
													)}
													{errors?.work[i]?.company?.message && (
														<div className={styles.error_msg} role='alert'>
															{errors?.work[i]?.company?.message}
														</div>
													)}
												</>
											)}
										</div>

										<input
											className={`${styles.input} ${errors?.work !== undefined && errors?.work[i]?.company ? 'input-error' : undefined}`}
											{...register(`work.${i}.company`, {
												required: true,
												onChange: (e) => setValue(`work.${i}.company`, e.target.value)
											})}
											aria-invalid={errors?.work !== undefined && errors?.work[i]?.company ? 'true' : 'false'}
											type='text'
											placeholder='Company'
											name={`work.${i}.company`}
										/>
									</div>

									{/* state */}
									<div className={styles.wrapper}>
										<div className={styles.inner_wrapper}>
											<label className='black-color' htmlFor={`work.${i}.state`}>
												State<span className='red-color'>*</span>
											</label>
											{errors?.work !== undefined && (
												<>
													{errors?.work[i]?.state?.type === 'required' && (
														<div className={styles.error_msg} role='alert'>
															required
														</div>
													)}
													{errors?.work[i]?.state?.message && (
														<div className={styles.error_msg} role='alert'>
															{errors?.work[i]?.state?.message}
														</div>
													)}
												</>
											)}
										</div>

										<input
											className={`${styles.input} ${errors?.work !== undefined && errors?.work[i]?.state ? 'input-error' : undefined}`}
											{...register(`work.${i}.state`, {
												required: true,
												onChange: (e) => setValue(`work.${i}.state`, e.target.value)
											})}
											aria-invalid={errors?.work !== undefined && errors?.work[i]?.state ? 'true' : 'false'}
											type='text'
											placeholder='State'
											name={`work.${i}.state`}
										/>
									</div>

									{/* country */}
									<div className={styles.wrapper}>
										<div className={styles.inner_wrapper}>
											<label className='black-color' htmlFor={`work.${i}.country`}>
												Country<span className='red-color'>*</span>
											</label>
											{errors?.work !== undefined && (
												<>
													{errors?.work[i]?.country?.type === 'required' && (
														<div className={styles.error_msg} role='alert'>
															required
														</div>
													)}
													{errors?.work[i]?.country?.message && (
														<div className={styles.error_msg} role='alert'>
															{errors?.work[i]?.country?.message}
														</div>
													)}
												</>
											)}
										</div>

										<input
											className={`${styles.input} ${errors?.work !== undefined && errors?.work[i]?.country ? 'input-error' : undefined}`}
											{...register(`work.${i}.country`, {
												required: true,
												onChange: (e) => setValue(`work.${i}.country`, e.target.value)
											})}
											aria-invalid={errors?.work !== undefined && errors?.work[i]?.country ? 'true' : 'false'}
											type='text'
											placeholder='Country'
											name={`work.${i}.country`}
										/>
									</div>

									{/* currently work here */}
									<div className={`${styles.wrapper} ${styles.single_col}`}>
										<div className={styles.inner_wrapper}>
											<label className='black-color semibold-text' htmlFor={`work.${i}.time_period`} style={{ fontSize: 'var(--h4)', marginTop: '0.75rem' }}>
												Time Period
											</label>
										</div>

										<div className='currently-work'>
											<Controller
												control={control}
												name={`work.${i}.time_period`}
												render={({ field: { onBlur } }) => (
													<CustomCheckbox
														type='checkbox'
														defaultChecked={works[i]?.current_status == 1 ? true : false}
														labeltitle='I currently work here'
														name='work-here'
														className={styles.check_label}
														onChange={(e) => {
															e.target.parentElement.querySelector('span').classList.contains('input-checked') && e.target.parentElement.querySelector('span').classList.remove('input-checked')

															if (e.target.checked) {
																setValue(`work.${i}.time_period`, true)
																setValue(`work.${i}.to_month`, 'Present')
																setValue(`work.${i}.to_year`, 'Present')
																settimeCheck(false)
																clearErrors(`work.${i}.to_year`)
																clearErrors(`work.${i}.to_month`)
															} else {
																setValue(`work.${i}.time_period`, false)
																setValue(`work.${i}.to_month`, 'Select month')
																setValue(`work.${i}.to_year`, 'Select year')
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
									<div className={`${styles.wrapper} menu-container`}>
										<div className={styles.inner_wrapper}>
											<label className='black-color' htmlFor={`work.${i}.from_year`}>
												From<span className='red-color'>*</span>
											</label>
											<label className={`${styles.year} black-color`} htmlFor={`work.${i}.from_year`}>
												<span>year</span>
											</label>
											{errors?.work !== undefined && (
												<>
													{errors?.work[i]?.from_year?.type === 'required' && (
														<div className={styles.error_msg} role='alert'>
															required
														</div>
													)}
													{errors?.work[i]?.from_year?.message && (
														<div className={styles.error_msg} role='alert'>
															{errors?.work[i]?.from_year?.message}
														</div>
													)}
												</>
											)}
										</div>

										<div className={`${styles.list_container} ${errors?.work !== undefined && errors?.work[i]?.from_year ? 'input-error' : undefined} gray-border list-container custom-select-container`} tabIndex={0}>
											<div className={`white-bg ${styles.val_wrapper}`} onClick={() => selectClickHandler('.fr_year_list', i)}>
												<div className={`${styles.input_wrapper} gray-color month-val white-bg`}>
													<input
														readOnly
														className={styles.input}
														{...register(`work.${i}.from_year`, {
															required: true
														})}
														aria-invalid={errors?.work !== undefined && errors?.work[i]?.from_year ? 'true' : 'false'}
														type='text'
														placeholder='Select year'
														name={`work.${i}.from_year`}
													/>
												</div>
												{years !== undefined && years?.length > 0 && (
													<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--gray-icon)'>
														<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5' />
													</svg>
												)}
											</div>

											{years?.length > 0 && (
												<div className={`${styles.list_wrapper} fr_year_list gray-border shadow transition `}>
													{years.map((year, ind) => {
														return (
															<CustomCheckbox
																defaultChecked={works[i]?.from_year?.slice(-4) == year?.name ? true : false}
																className={`input custom-select`}
																key={ind}
																type='radio'
																labeltitle={year?.name}
																value={year?.name}
																title={year?.name}
																name={`work.${i}.from_year`}
																onChange={(e) => {
																	const selectedYearValue = e.target.value
																	if (((works[i]?.current_status == 0 || works[i]?.current_status == undefined) && timeCheck == null) || timeCheck) {
																		// only for to month
																		const selectFrom = selectedFromYear[i] == undefined ? from_year : selectedFromYear[i]
																		const selectTo = selectedYearValue ? selectedYearValue : to_year
																		const selectFMonth = selectedFromMonth[i] == undefined ? from_month : selectedFromMonth[i]
																		const selectTMonth = selectedToMonth[i] == undefined ? to_month : selectedToMonth[i]
																		const fromIndex = months?.findIndex((month) => month?.name == selectFMonth)
																		const ToIndex = months?.findIndex((month) => month?.name == selectTMonth)
																		if (selectFrom == selectTo) {
																			if (fromIndex > ToIndex) {
																				handleToMonthChange(i, '')
																				handleToMonthCheck(i, i)
																				setValue(`work.${i}.to_month`, '')
																			}
																		}

																		// to year and to month
																		const selectCheck = selectedToYear[i] == undefined ? selectedYearValue > to_year : selectedYearValue > selectedToYear[i]
																		if (selectCheck) {
																			setValue(`work.${i}.to_year`, 'Select year')
																			handleToYearChange(i, '')
																			setactiveIndexYear(i)
																			//
																			setValue(`work.${i}.to_month`, 'Select month')
																			handleToMonthChange(i, '')
																			handleToMonthCheck(i, i)
																		}
																	}
																	// from month
																	if (selectedYearValue == currentYear) {
																		handleFromMonthChange(i, '')
																		setValue(`work.${i}.from_month`, '')
																		handleFromMonthCheck(i, i)
																	}
																	handleFromYearChange(i, selectedYearValue)
																	handleYearChange(i, selectedYearValue)
																	setSelectedMonth('')
																	setValue(`work.${i}.from_year`, selectedYearValue)
																	clearErrors(`work.${i}.from_year`)
																	selectChangeHandler('.fr_year_list', i)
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
									<div className={`${styles.wrapper} menu-container`}>
										<div className={styles.inner_wrapper}>
											<label className={`${styles.year} black-color`} htmlFor={`work.${i}.from_month`}>
												<span>month</span>
											</label>
											{errors?.work !== undefined && (
												<>
													{errors?.work[i]?.from_month?.type === 'required' && (
														<div className={styles.error_msg} role='alert'>
															required
														</div>
													)}
													{errors?.work[i]?.from_month?.message && (
														<div className={styles.error_msg} role='alert'>
															{errors?.work[i]?.from_month?.message}
														</div>
													)}
												</>
											)}
										</div>

										<div className={`${styles.list_container} ${errors?.work !== undefined && errors?.work[i]?.from_month ? 'input-error' : undefined} gray-border list-container custom-select-container`} tabIndex={0}>
											<div className={`white-bg ${styles.val_wrapper} ${!(activeIndex == i || from_year || selectedFromYear[i]) ? styles.input_exp_date : undefined}`} onClick={!(activeIndex == i || from_year || selectedFromYear[i]) ? null : () => selectClickHandler('.fr_month_list', i)}>
												<div className={`${styles.input_wrapper} gray-color month-val white-bg`}>
													<input
														readOnly
														className={`${styles.input} ${!(activeIndex == i || from_year || selectedFromYear[i]) ? styles.input_exp_date : undefined}`}
														{...register(`work.${i}.from_month`, {
															required: true
														})}
														aria-invalid={errors?.work !== undefined && errors?.work[i]?.from_month ? 'true' : 'false'}
														type='text'
														placeholder='Select month'
														name={`work.${i}.from_month`}
														disabled={activeIndex == i || from_year || selectedFromYear[i] ? false : true}
													/>
												</div>
												{months !== undefined && months?.length > 0 && (
													<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--gray-icon)'>
														<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5' />
													</svg>
												)}
											</div>

											{getFilteredMonths(selectedYear?.length > 0 ? selectedYear[i] : from_year)?.length > 0 && (
												<div className={`${styles.list_wrapper} fr_month_list gray-border shadow transition`}>
													{getFilteredMonths(selectedYear?.length > 0 ? selectedYear[i] : from_year)?.map((month, ind) => (
														<CustomCheckbox
															checked={monthcheck[i] == i || monthchecktwo[i] == i ? selectedFromMonth[i] == month?.name : works[i]?.from_year?.slice(0, works[i]?.from_year?.lastIndexOf(' ')) == month?.name}
															className={`input custom-select`}
															key={ind}
															type='radio'
															labeltitle={month.name}
															value={month.name}
															title={month.name}
															name={`work.${i}.from_month`}
															onChange={(e) => {
																const selectedMonthValue = e.target.value
																handleFromMonthChange(i, selectedMonthValue)
																const selectFrom = selectedFromYear[i] == undefined ? from_year : selectedFromYear[i]
																const selectTo = selectedToYear[i] == undefined ? to_year : selectedToYear[i]
																const selectFMonth = selectedMonthValue ? selectedMonthValue : from_month
																const selectTMonth = selectedToMonth[i] == undefined ? to_month : selectedToMonth[i]
																const fromIndex = months?.findIndex((month) => month?.name == selectFMonth)
																const ToIndex = months?.findIndex((month) => month?.name == selectTMonth)

																if (selectFrom == selectTo) {
																	if (fromIndex > ToIndex) {
																		handleToMonthChange(i, '')
																		handleToMonthCheck(i, i)
																		setValue(`work.${i}.to_month`, '')
																	}
																}
																setSelectedMonth(selectedMonthValue)
																setValue(`work.${i}.from_month`, selectedMonthValue)
																clearErrors(`work.${i}.from_month`)
																selectChangeHandler('.fr_month_list', i)
																handleFromMonthCheck2(i, i)
															}}
														/>
													))}
												</div>
											)}
										</div>
									</div>

									{/* to year */}
									<div className={`${styles.wrapper} menu-container`}>
										<div className={styles.inner_wrapper}>
											<label className='black-color' htmlFor={`work.${i}.to_year`}>
												To<span className='red-color'>*</span>
											</label>
											{errors?.work !== undefined && (
												<>
													{errors?.work[i]?.to_year?.type === 'required' && (
														<div className={styles.error_msg} role='alert'>
															required
														</div>
													)}
													{errors?.work[i]?.to_year?.message && (
														<div className={styles.error_msg} role='alert'>
															{errors?.work[i]?.to_year?.message}
														</div>
													)}
												</>
											)}
										</div>

										<div className={`${styles.list_container} ${errors?.work !== undefined && errors?.work[i]?.to_year ? 'input-error' : undefined} gray-border list-container custom-select-container`} tabIndex={0}>
											<div
												className={`white-bg ${styles.val_wrapper} ${!(activeIndex == i || from_year || selectedFromYear[i]) ? styles.input_exp_date : undefined}`}
												onClick={!(activeIndex == i || from_year || selectedFromYear[i]) ? null : () => !watch(`work.${i}.time_period`) && selectClickHandler('.to_year_list', i)}
											>
												<div className={`${styles.input_wrapper}  gray-color month-val white-bg`}>
													<input
														readOnly
														className={`${styles.input} ${!(activeIndex == i || from_year || selectedFromYear[i]) ? styles.input_exp_date : undefined}`}
														{...register(`work.${i}.to_year`, {
															required: true,
															validate: (val) => val !== 'Select year' || 'required'
														})}
														aria-invalid={errors?.work !== undefined && errors?.work[i]?.to_year ? 'true' : 'false'}
														type='text'
														placeholder='Select year'
														name={`work.${i}.to_year`}
														disabled={activeIndex == i || from_year || selectedFromYear[i] ? false : true}
													/>
												</div>
												{years !== undefined && years?.length > 0 && (
													<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--gray-icon)'>
														<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5' />
													</svg>
												)}
											</div>

											{getFilteredToYears(from_year, selectedFromYear[i])?.length > 0 && (
												<div className={`${styles.list_wrapper} to_year_list gray-border shadow transition `}>
													{getFilteredToYears(from_year, selectedFromYear[i])?.map((year, ind) => (
														<CustomCheckbox
															checked={activeIndexYear == i ? false : yearchecktwo[i] == i ? selectedToYear[i] == year?.name : works[i]?.to_year?.slice(-4) == year?.name}
															className={`input custom-select`}
															key={ind}
															type='radio'
															labeltitle={year.name}
															value={year.name}
															title={year.name}
															name={`work.${i}.to_year`}
															onChange={(e) => {
																const selectedYearValue = e.target.value
																handleToYearChange(i, selectedYearValue)

																if (selectedYearValue == currentYear) {
																	handleToMonthChange(i, '')
																	handleToMonthCheck(i, i)
																	setValue(`work.${i}.to_month`, '')
																}
																const selectFrom = selectedFromYear[i] == undefined ? from_year : selectedFromYear[i]
																const selectTo = selectedYearValue ? selectedYearValue : to_year
																const selectFMonth = selectedFromMonth[i] == undefined ? from_month : selectedFromMonth[i]
																const selectTMonth = selectedToMonth[i] == undefined ? to_month : selectedToMonth[i]
																const fromIndex = months?.findIndex((month) => month?.name == selectFMonth)
																const ToIndex = months?.findIndex((month) => month?.name == selectTMonth)
																if (selectFrom == selectTo) {
																	if (fromIndex > ToIndex) {
																		handleToMonthChange(i, '')
																		handleToMonthCheck(i, i)
																		setValue(`work.${i}.to_month`, '')
																	}
																}
																setValue(`work.${i}.to_year`, selectedYearValue)
																clearErrors(`work.${i}.to_year`)
																selectChangeHandler('.to_year_list', i)
																handleToYearCheck2(i, i)
																setactiveIndexYear(null)
															}}
														/>
													))}
												</div>
											)}
										</div>
									</div>

									{/* to month */}
									<div className={`${styles.wrapper} menu-container`}>
										<div className={styles.inner_wrapper}>
											<label className={`${styles.year} black-color`} htmlFor={`work.${i}.to_month`}>
												<span>month</span>
											</label>
											{errors?.work !== undefined && (
												<>
													{errors?.work[i]?.to_month?.type === 'required' && (
														<div className={styles.error_msg} role='alert'>
															required
														</div>
													)}
													{errors?.work[i]?.to_month?.message && (
														<div className={styles.error_msg} role='alert'>
															{errors?.work[i]?.to_month?.message}
														</div>
													)}
												</>
											)}
										</div>

										<div className={`${styles.list_container} ${errors?.work !== undefined && errors?.work[i]?.to_month ? 'input-error' : undefined} gray-border list-container custom-select-container`} tabIndex={0}>
											<div
												className={`white-bg ${styles.val_wrapper} ${!(activeIndex == i || from_year || selectedFromYear[i]) ? styles.input_exp_date : undefined}`}
												onClick={!(activeIndex == i || from_year || selectedFromYear[i]) ? null : () => !watch(`work.${i}.time_period`) && selectClickHandler('.to_month_list', i)}
											>
												<div className={`${styles.input_wrapper} gray-color month-val white-bg`}>
													<input
														readOnly
														className={`${styles.input} ${!(activeIndex == i || from_year || selectedFromYear[i]) ? styles.input_exp_date : undefined}`}
														{...register(`work.${i}.to_month`, {
															required: true,
															validate: (val) => val !== 'Select month' || 'required'
														})}
														aria-invalid={errors?.work !== undefined && errors?.work[i]?.to_month ? 'true' : 'false'}
														type='text'
														placeholder='Select month'
														name={`work.${i}.to_month`}
														disabled={activeIndex == i || from_year || selectedFromYear[i] ? false : true}
													/>
												</div>
												{months !== undefined && months?.length > 0 && (
													<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--gray-icon)'>
														<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5' />
													</svg>
												)}
											</div>

											{/* {getFilteredToMonths()?.length > 0 && ( */}
											<div className={`${styles.list_wrapper} to_month_list gray-border shadow transition `}>
												{getFilteredToMonths(selectedFromYear[i] || from_year, selectedFromMonth[i] == '' ? 'January' : selectedFromMonth[i] || from_month, selectedToYear[i] || to_year)?.map((month, ind) => (
													<CustomCheckbox
														checked={monthTocheck[i] == i || monthTochecktwo[i] == i ? selectedToMonth[i] == month?.name : works[i]?.to_year?.slice(0, works[i]?.to_year?.lastIndexOf(' ')) === month?.name}
														className={`input custom-select`}
														key={ind}
														type='radio'
														labeltitle={month.name}
														value={month.name}
														title={month.name}
														name={`work.${i}.to_month`}
														onChange={(e) => {
															console.log('selectedFromMonth[i]', selectedFromMonth[i])
															const selectedMonthValue = e.target.value
															handleToMonthChange(i, selectedMonthValue)
															setValue(`work.${i}.to_month`, selectedMonthValue)
															clearErrors(`work.${i}.to_month`)
															selectChangeHandler('.to_month_list', i)
															handleToMonthCheck2(i, i)
														}}
													/>
												))}
											</div>
											{/* )} */}
										</div>
									</div>

									{/* description */}
									<div className={`${styles.wrapper} ${styles.single_col}`}>
										<div className={styles.inner_wrapper}>
											<label className='black-color' htmlFor={`work.${i}.description`}>
												Description<span className='red-color'>*</span>
											</label>
											{errors?.work !== undefined && (
												<>
													{errors?.work[i]?.description?.type === 'required' && (
														<div className={styles.error_msg} role='alert'>
															required
														</div>
													)}
													{errors?.work[i]?.description?.message && (
														<div className={styles.error_msg} role='alert'>
															{errors?.work[i]?.description?.message}
														</div>
													)}
												</>
											)}
										</div>

										<textarea
											{...register(`work.${i}.description`, {
												required: true,
												minLength: { value: 2, message: 'Min 2 characters' },
												pattern: {
													value: /.*\S.*/,
													message: 'Enter something'
												}
											})}
											aria-invalid={errors?.work !== undefined && errors?.work[i]?.description ? 'true' : 'false'}
											className={`${styles.textarea} ${errors?.work !== undefined && errors?.work[i]?.description ? 'input-error' : undefined} transition`}
											placeholder='Description'
											minLength={2}
										/>
									</div>

									<div className={`${styles.btns_wrapper} ${styles.single_col}`} style={{ justifyContent: i > 0 && i === workFields?.length - 1 ? 'space-between' : 'center' }}>
										{i === workFields?.length - 1 && (
											<button
												type='button'
												className={`${styles.btn_more} sml-btn primary-border primary-color white-bg rotate-svg`}
												onClick={() => workAppend({ job_title: '', company: '', state: '', country: '', time_period: false, from_month: '', from_year: '', to_month: '', to_year: '', description: '' })}
											>
												Add More
												<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={2} stroke='var(--primary)' className='transition'>
													<path strokeLinecap='round' strokeLinejoin='round' d='M12 4.5v15m7.5-7.5h-15' />
												</svg>
											</button>
										)}
										{i > 0 && (
											<button className={`${styles.delete} ${styles.btn_more} sml-btn red-color white-bg`} onClick={() => workRemove(i)}>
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
							)}
						</div>
					)
				})}
				<div className={styles.btns_wrapper}>
					<Link href='/vt/contact'>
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

export default VTExperience
