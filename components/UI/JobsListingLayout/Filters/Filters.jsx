'use client'
import React, { useEffect, useRef, useState } from 'react'
import styles from './Filters.module.css'
import CustomCheckbox from '../../CustomCheckbox/CustomCheckbox'
import { DarkLoader } from '@/components/Loader/Loader'
import InputRange from 'react-input-range'
import 'react-input-range/lib/css/index.css'

const Filters = ({
	locationShow,
	setselectedTag,
	selectedTag,
	selectedOption,
	setselectedOption,
	className,
	filters,
	setfilterChange,
	searchLoading,
	setsearchActive,
	keyWord,
	setkeyWord,
	postCode,
	setpostCode,
	setselectedCategory,
	setjobTags,
	jobDate,
	setjobDate,
	jobType,
	setjobType,
	jobExperience,
	setjobExperience,
	locationLoading,
	setlocationActive,
	setselectedState,
	setselectedStateOption,
	selectedStateOption,
	categoryShow,
	salaryRange,
	setsalaryRange,
	setsalaryRangeValueTrack,
	setselectedSalary,
	selectedSalaryOption,
	setselectedSalaryOption
}) => {
	const [showDropdown, setShowDropdown] = useState(false)
	const [showStateDropdown, setShowStateDropdown] = useState(false)
	const [showSalaryDropdown, setShowSalaryDropdown] = useState(false)
	const sortWrapper = useRef(null)
	const sortStateWrapper = useRef(null)
	const sortSalaryWrapper = useRef(null)
	const salaryList = ['per hour', 'weekly', 'monthly']

	const selectStateHandler = (name) => {
		if (name == 'clear') {
			setselectedState('')
			setselectedStateOption('Choose a state')
		} else {
			setselectedState(name)
			setselectedStateOption(name)
		}

		setShowStateDropdown(false)
		setfilterChange(true)
		setsearchActive(false)
		setlocationActive(false)
	}

	const selectOptionHandler = (e) => {
		if (e == 'clear') {
			setselectedCategory('')
			setselectedOption('Choose a category')
		} else {
			setselectedCategory(e?.id)
			setselectedOption(e?.name)
		}
		setShowDropdown(false)
		setfilterChange(true)
		setsearchActive(false)
		setlocationActive(false)
	}

	const selectSalaryHandler = (name) => {
		if (name == 'clear') {
			setselectedSalary('')
			setselectedSalaryOption('Choose a salary type')
			setsalaryRange(null)
			setsalaryRangeValueTrack(null)
		} else {
			setselectedSalary(name)
			setselectedSalaryOption(name)
			if (name == 'per hour') {
				setsalaryRange({ min: filters.min_per_hour, max: filters.max_per_hour })
			} else if (name == 'weekly') {
				setsalaryRange({ min: filters.min_per_week, max: filters.max_per_week })
			} else {
				setsalaryRange({ min: filters.min_per_month, max: filters.max_per_month })
			}
		}
		setShowSalaryDropdown(false)
		setfilterChange(true)
		setsearchActive(false)
		setlocationActive(false)
	}

	const dateClickHandler = (date) => {
		setjobDate(date)
		setfilterChange(true)
		setsearchActive(false)
		setlocationActive(false)
	}

	const tagClickHandler = (tag) => {
		setselectedTag(selectedTag == tag ? '' : tag)
		setjobTags((prev) => (prev === tag ? '' : tag))

		setfilterChange(true)
		setsearchActive(false)
		setlocationActive(false)
	}

	const jobTypeClickHandler = (type) => {
		setjobType(type)
		setfilterChange(true)
		setsearchActive(false)
		setlocationActive(false)
	}

	const experienceClickHandler = (expe) => {
		setjobExperience(expe)
		setfilterChange(true)
		setsearchActive(false)
		setlocationActive(false)
	}

	//dropdown hide
	if (typeof window !== 'undefined') {
		document.body.addEventListener('mousedown', (e) => {
			if (showDropdown) {
				if (!sortWrapper?.current?.contains(e.target)) {
					// e.stopPropagation()
					setShowDropdown(false)
				}
			} else if (showStateDropdown) {
				// e.stopPropagation()
				if (!sortStateWrapper?.current?.contains(e.target)) {
					setShowStateDropdown(false)
				}
			} else if (showSalaryDropdown) {
				// e.stopPropagation()
				if (!sortSalaryWrapper?.current?.contains(e.target)) {
					setShowSalaryDropdown(false)
				}
			} else return
		})
	}

	const [newRange, setnewRange] = useState({ min: 0, max: 0 })
	useEffect(() => {
		if (!filters) return // Prevent errors if filters are undefined
		let newSalaryRange = { min: 0, max: 0 }
		if (selectedSalaryOption === 'per hour') {
			newSalaryRange = { min: filters?.min_per_hour, max: filters?.max_per_hour }
		} else if (selectedSalaryOption === 'weekly') {
			newSalaryRange = { min: filters?.min_per_week, max: filters?.max_per_week }
		} else {
			newSalaryRange = { min: filters?.min_per_month, max: filters?.max_per_month }
		}

		setnewRange(newSalaryRange)
	}, [selectedSalaryOption, filters])

	return (
		<>
			<div className={`${className}`}>
				{/* search filter */}
				<div className={styles.search_wrapper}>
					<h5>Search by Keywords</h5>
					<div className={styles.search_input_wrapper}>
						<input
							type='search'
							placeholder='Job title, keywords, or company'
							value={keyWord}
							onChange={(e) => {
								setkeyWord(e.target.value)
								setfilterChange(true)
								setsearchActive(true)
								setlocationActive(false)
							}}
						/>
						{searchLoading ? (
							<DarkLoader className={styles.loader} loaderType='sml' />
						) : (
							<svg width={20} height={20} viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'>
								<path
									fillRule='evenodd'
									clipRule='evenodd'
									d='M3.12198 11.7582C0.737174 9.37343 0.737174 5.5069 3.12198 3.1221C5.50678 0.737296 9.3733 0.737296 11.7581 3.1221C13.9379 5.30193 14.1253 8.71974 12.3202 11.1124L14.7296 13.5218C15.3581 14.1503 14.4155 15.093 13.787 14.4648L13.7868 14.465L11.4059 12.0842C9.00669 14.1376 5.39267 14.0289 3.12198 11.7582ZM10.8153 4.06524C8.95119 2.20113 5.92888 2.20113 4.06478 4.06524C2.20068 5.92934 2.20068 8.95165 4.06478 10.8158C5.92888 12.6799 8.95119 12.6799 10.8153 10.8158C12.6794 8.95165 12.6794 5.92934 10.8153 4.06524Z'
									fill='#92929D'
								/>
							</svg>
						)}
					</div>
				</div>

				{/* location filter */}
				{!locationShow && (
					<div className={styles.location_wrapper}>
						<h5>Location</h5>
						<div className={styles.location_input_wrapper}>
							<input
								type='search'
								placeholder='City or postcode'
								value={postCode}
								onChange={(e) => {
									setpostCode(e.target.value)
									setfilterChange(true)
									setsearchActive(false)
									setlocationActive(true)
								}}
							/>
							{locationLoading ? (
								<DarkLoader className={styles.loader} loaderType='sml' />
							) : (
								<svg width={15} height={18} viewBox='0 0 12 15' fill='none' xmlns='http://www.w3.org/2000/svg'>
									<path
										fillRule='evenodd'
										clipRule='evenodd'
										d='M0 6.24687C0 2.97854 2.68871 0.333496 6 0.333496C9.31129 0.333496 12 2.97854 12 6.24687C12 7.86126 11.3396 9.37328 10.1967 10.473L6.46756 14.142C6.20812 14.3973 5.79192 14.3973 5.53247 14.1421L1.79823 10.4685C0.656294 9.36409 0 7.85628 0 6.24687ZM9.26688 9.51777C10.1571 8.66112 10.6667 7.49442 10.6667 6.2472C10.6667 3.72018 8.57976 1.66716 6.00001 1.66716C3.42026 1.66716 1.33334 3.72018 1.33334 6.2472C1.33334 7.49059 1.83977 8.65409 2.72923 9.51432L5.99998 12.732L9.26688 9.51777ZM6.00001 9.00049C7.47277 9.00049 8.66668 7.80659 8.66668 6.33383C8.66668 4.86107 7.47277 3.66716 6.00001 3.66716C4.52725 3.66716 3.33334 4.86107 3.33334 6.33383C3.33334 7.80659 4.52725 9.00049 6.00001 9.00049ZM6.00001 7.66716C5.26363 7.66716 4.66668 7.07021 4.66668 6.33383C4.66668 5.59745 5.26363 5.00049 6.00001 5.00049C6.73639 5.00049 7.33334 5.59745 7.33334 6.33383C7.33334 7.07021 6.73639 7.66716 6.00001 7.66716Z'
										fill='#92929D'
									/>
								</svg>
							)}
						</div>
					</div>
				)}

				{/*states filter */}
				{filters?.states?.length > 0 && !locationShow && (
					<div className={styles.category_wrapper}>
						<h5>States</h5>
						<div ref={sortStateWrapper} className={styles.sort_wrapper}>
							<div className={styles.dropdown_container}>
								<div className={`${styles.dropdown_wrapper} ${showStateDropdown ? styles.active_view : undefined}`} onClick={() => setShowStateDropdown(!showStateDropdown)}>
									<div className={styles.filter_main_svg}>
										<svg xmlns='http://www.w3.org/2000/svg' width={18} fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--lite-gray)' className='size-6'>
											<path strokeLinecap='round' strokeLinejoin='round' d='M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0 0 12 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75Z' />
										</svg>
									</div>
									<div className={styles.dropdown_text_wrapper}>
										<div className='match-selected-option mr-2'>{selectedStateOption}</div>
										<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth='1.5' stroke='#000' className='w-3 h-3'>
											<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5' />
										</svg>
									</div>
								</div>
								<ul className={`${styles.dropdown_menu} ${showStateDropdown ? 'show-menu' : 'hide-menu'}`}>
									{selectedStateOption !== 'Choose a state' && (
										<li key={'clear'} onClick={() => selectStateHandler('clear')}>
											Clear filter
										</li>
									)}
									{filters?.states?.map((state, i) => {
										return (
											<li key={i} onClick={() => selectStateHandler(state)} className={selectedStateOption == state ? styles.active_sort : undefined}>
												{state}
											</li>
										)
									})}
								</ul>
							</div>
						</div>
					</div>
				)}

				{/*category filter  */}
				{filters?.categories?.length > 0 && !categoryShow && (
					<div className={styles.category_wrapper}>
						<h5>Category</h5>
						<div ref={sortWrapper} className={styles.sort_wrapper}>
							<div className={styles.dropdown_container}>
								<div className={`${styles.dropdown_wrapper} ${showDropdown ? styles.active_view : undefined}`} onClick={() => setShowDropdown(!showDropdown)}>
									<div className={styles.filter_main_svg}>
										<svg xmlns='http://www.w3.org/2000/svg' width={18} fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--lite-gray)' className='size-6'>
											<path
												strokeLinecap='round'
												strokeLinejoin='round'
												d='M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.800-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.800-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0M12 12.75h.008v.008H12v-.008Z'
											/>
										</svg>
									</div>
									<div className={styles.dropdown_text_wrapper}>
										<div className='match-selected-option mr-2'>{selectedOption}</div>
										<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth='1.5' stroke='#000' className='w-3 h-3'>
											<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5' />
										</svg>
									</div>
								</div>
								<ul className={`${styles.dropdown_menu} ${showDropdown ? 'show-menu' : 'hide-menu'}`}>
									{selectedOption !== 'Choose a category' && (
										<li key={'clear'} onClick={() => selectOptionHandler('clear')}>
											Clear filter
										</li>
									)}
									{filters?.categories?.map((categroy, i) => {
										return (
											<li key={i} onClick={() => selectOptionHandler(categroy)} className={selectedOption == categroy?.name ? styles.active_sort : undefined}>
												{categroy?.name}
											</li>
										)
									})}
								</ul>
							</div>
						</div>
					</div>
				)}

				{/* salary filter */}

				<div className={styles.salary_wrapper}>
					<h5>Salary</h5>
					<div ref={sortSalaryWrapper} className={styles.sort_wrapper}>
						<div className={styles.dropdown_container}>
							<div className={`${styles.dropdown_wrapper} ${showSalaryDropdown ? styles.active_view : undefined}`} onClick={() => setShowSalaryDropdown(!showSalaryDropdown)}>
								<div className={styles.filter_main_svg}>
									<svg xmlns='http://www.w3.org/2000/svg' width='18' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--lite-gray)'>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											d='M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.800 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z'
										/>
									</svg>
								</div>
								<div className={styles.dropdown_text_wrapper}>
									<div className='match-selected-option mr-2'>{selectedSalaryOption}</div>
									<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth='1.5' stroke='#000' className='w-3 h-3'>
										<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5' />
									</svg>
								</div>
							</div>
							<ul className={`${styles.dropdown_menu} ${showSalaryDropdown ? 'show-menu' : 'hide-menu'}`}>
								{selectedSalaryOption !== 'Choose a salary type' && (
									<li key={'clear'} onClick={() => selectSalaryHandler('clear')}>
										Clear filter
									</li>
								)}
								{salaryList?.map((salary, i) => {
									return (
										<li key={i} onClick={() => selectSalaryHandler(salary)} className={selectedSalaryOption == salary ? styles.active_sort : undefined}>
											{salary}
										</li>
									)
								})}
							</ul>
						</div>
					</div>
					{/*  */}
					{salaryRange?.min !== null && salaryRange?.min !== undefined && salaryRange?.max !== null && salaryRange?.max !== undefined && (
						<>
							<div className={styles.input_range}>
								<InputRange
									name='input-range'
									minValue={newRange?.min}
									maxValue={newRange?.max}
									value={salaryRange}
									step={1}
									formatLabel={(value) => `${value}`}
									onChange={(val) => setsalaryRange(val)}
									onChangeComplete={(val) => (setlocationActive(false), setsearchActive(false), setsalaryRangeValueTrack(val), setfilterChange(true))}
								/>
							</div>
							<div className={styles.slry_values_wrapper}>
								<span className={styles.slry_values}>
									<span>${salaryRange?.min}</span>
									<span>${salaryRange?.max}</span>
								</span>
							</div>
						</>
					)}
				</div>

				{/* jobtype filter */}
				{filters?.types?.length > 0 && (
					<div className={styles.job_type_wrapper}>
						<h5>Job type</h5>
						<div className={styles.custom_checkbox_wrapper}>
							{filters?.types?.map((type, i) => {
								return (
									<CustomCheckbox
										key={i}
										labeltitle={type?.name}
										checked={jobType?.includes(type?.id?.toString())}
										name={'job-type'}
										value={type?.id}
										type='checkbox'
										onChange={(e) => {
											jobTypeClickHandler((prev) => (e.target.checked ? [...prev, e.target.value] : prev.filter((id) => id !== e.target.value)))
										}}
									/>
								)
							})}
						</div>
					</div>
				)}

				{/*date filter  */}
				{filters?.posted_date?.length > 0 && (
					<div className={styles.date_posted_wrapper}>
						<h5>Date Posted</h5>
						<div className={styles.custom_checkbox_wrapper}>
							{filters?.posted_date?.map((date, i) => {
								return <CustomCheckbox key={i} name='date-filters' radioChecked={jobDate?.includes(date)} labeltitle={date} value={date} type='radio' onChange={(e) => dateClickHandler(e?.target?.value)} />
							})}
						</div>
					</div>
				)}

				{/* experience filter */}
				{filters?.experience_level?.length > 0 && (
					<div className={styles.experience_wrapper}>
						<h5>Experience Level</h5>
						<div className={styles.custom_checkbox_wrapper}>
							{filters?.experience_level?.map((experience, i) => {
								return (
									<CustomCheckbox
										key={i}
										labeltitle={experience}
										checked={jobExperience?.includes(experience)}
										value={experience}
										type='checkbox'
										onChange={(e) => {
											experienceClickHandler((prev) => (e.target.checked ? [...prev, e.target.value] : prev.filter((id) => id !== e.target.value)))
										}}
									/>
								)
							})}
						</div>
					</div>
				)}

				{/* tags filter */}
				{filters?.tags?.length > 0 && (
					<div className={styles.tags_wrapper}>
						<h5>Tags</h5>
						<div className={styles.tags}>
							{filters?.tags?.map((tag, i) => {
								return (
									<span
										key={i}
										onClick={() => {
											tagClickHandler(tag)
										}}
										className={selectedTag == tag ? styles.active_tag : undefined}
									>
										{tag}
									</span>
								)
							})}
						</div>
					</div>
				)}
			</div>
		</>
	)
}

export default Filters
