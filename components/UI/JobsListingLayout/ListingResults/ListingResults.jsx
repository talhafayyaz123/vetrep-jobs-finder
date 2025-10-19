'use client'
import React, { useRef, useState } from 'react'
import styles from './ListingResults.module.css'
import JobCard from '../../JobCard/JobCard'
import FilterBtnForMob from '../../FilterBtnForMob/FilterBtnForMob'
import Filters from '../Filters/Filters'
import { LiteLoader } from '@/components/Loader/Loader'

const ListingResults = ({
	locationShow,
	allUnchekHandler,
	setselectedTag,
	selectedTag,
	selectedOption,
	setselectedOption,
	selectedSort,
	setselectedSort,
	filters,
	currentData,
	setselectedVal,
	selectedVal,
	setfilterChange,
	keyWord,
	setkeyWord,
	postCode,
	setpostCode,
	selectedCategory,
	setselectedCategory,
	setjobTags,
	jobDate,
	setjobDate,
	jobType,
	setjobType,
	jobExperience,
	setjobExperience,
	setsearchLoading,
	searchLoading,
	searchActive,
	setsearchActive,
	locationLoading,
	locationActive,
	setlocationActive,
	setlocationLoading,
	currentPage,
	lastPage,
	jobCounts,
	setjobCounts,
	filterDataApi,
	setselectedState,
	setselectedStateOption,
	selectedStateOption,
	categoryShow,
	moveTop,
	clearBtn,
	removePadding,
	salaryRange,
	setsalaryRange,
	setsalaryRangeValueTrack,
	setselectedSalary,
	selectedSalaryOption,
	setselectedSalaryOption,
	pageLoading
}) => {
	const [showDropdown, setShowDropdown] = useState(false)
	const sortWrapper = useRef(null)

	// sort filter fun
	const selectOptionHandler = (e) => {
		let newselectedOption
		if (e.target.innerText === 'Clear Sorting') {
			newselectedOption = ''
		} else if (e.target.innerText === 'Newest') {
			newselectedOption = 'new_to_old'
		} else if (e.target.innerText === 'Oldest') {
			newselectedOption = 'old_to_new'
		}

		setselectedVal(newselectedOption)
		setselectedSort(e.target.innerText === 'Clear Sorting' ? 'Sort By' : e.target.innerText)
		setShowDropdown(false)
		setfilterChange(true)
	}

	// hide dropdown
	if (typeof window !== 'undefined') {
		document.body.addEventListener('mousedown', (e) => {
			// e.stopPropagation()
			if (showDropdown) {
				if (!sortWrapper?.current?.contains(e.target)) {
					setShowDropdown(false)
				}
			} else return
		})
	}

	return (
		<>
			<div className={removePadding ? styles.remove_padding : styles.listing_result_wrapper} ref={moveTop}>
				<div className={styles.listing_result_filter}>
					<div className={styles.total_result}>
						Showing <strong>{jobCounts}</strong> job{jobCounts > 1 ? 's' : ''}
					</div>
					<div className={styles.resest_btn_wrapper}>
						{/* reset bnt */}
						{clearBtn && (
							<button className={`${styles.reset_btn} `} onClick={allUnchekHandler}>
								Clear All
							</button>
						)}

						{/* sort filter */}
						<div ref={sortWrapper} className={styles.sort_wrapper}>
							<div className={styles.dropdown_container}>
								<div className={`${styles.dropdown_wrapper} ${showDropdown ? styles.active_view : undefined}`} onClick={() => setShowDropdown(!showDropdown)}>
									<div className='match-selected-option mr-2'>{selectedSort}</div>
									<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth='1.5' stroke='#000' className='w-3 h-3'>
										<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5' />
									</svg>
								</div>
								<ul className={`${styles.dropdown_menu} ${showDropdown ? 'show-menu' : 'hide-menu'}`}>
									{selectedVal !== '' && <li onClick={(e) => selectOptionHandler(e)}>Clear Sorting</li>}
									<li onClick={(e) => selectOptionHandler(e)} className={selectedSort == 'Newest' ? styles.active_sort : undefined}>
										Newest
									</li>
									<li onClick={(e) => selectOptionHandler(e)} className={selectedSort == 'Oldest' ? styles.active_sort : undefined}>
										Oldest
									</li>
								</ul>
							</div>
						</div>

						{/* filter for mobile screen */}
						<div className={styles.mob_filter_btn_btns}>
							<FilterBtnForMob className={`${styles.mob_filter_btn}`}>
								<Filters
									locationShow={locationShow}
									setselectedTag={setselectedTag}
									selectedTag={selectedTag}
									selectedOption={selectedOption}
									setselectedOption={setselectedOption}
									className={styles.result_filter_wrapper}
									filters={filters}
									setfilterChange={setfilterChange}
									keyWord={keyWord}
									postCode={postCode}
									setpostCode={setpostCode}
									setkeyWord={setkeyWord}
									jobType={jobType}
									jobExperience={jobExperience}
									setjobExperience={setjobExperience}
									setjobType={setjobType}
									setjobTags={setjobTags}
									jobDate={jobDate}
									setjobDate={setjobDate}
									selectedCategory={selectedCategory}
									setselectedCategory={setselectedCategory}
									setsearchActive={setsearchActive}
									searchLoading={searchLoading}
									setsearchLoading={setsearchLoading}
									searchActive={searchActive}
									locationActive={locationActive}
									setlocationActive={setlocationActive}
									locationLoading={locationLoading}
									setlocationLoading={setlocationLoading}
									setjobCounts={setjobCounts}
									setselectedState={setselectedState}
									setselectedStateOption={setselectedStateOption}
									selectedStateOption={selectedStateOption}
									categoryShow={categoryShow}
									salaryRange={salaryRange}
									setsalaryRange={setsalaryRange}
									setsalaryRangeValueTrack={setsalaryRangeValueTrack}
									setselectedSalary={setselectedSalary}
									selectedSalaryOption={selectedSalaryOption}
									setselectedSalaryOption={setselectedSalaryOption}
								/>
							</FilterBtnForMob>
						</div>
					</div>
				</div>

				{/* filter result */}
				<div className={styles.featured_wrapper}>
					{currentData?.length > 0 ? (
						currentData?.map((item, i) => {
							return <JobCard key={i} pageType='listing' data={item} currentData={currentData} />
						})
					) : (
						<span className='red-color'>No jobs found</span>
					)}
				</div>
				{currentPage < lastPage && (
					<div className={styles.pagination_btn_wrapper}>
						<button disabled={pageLoading} className={`${styles.nav_signin_btn} blue-btn`} onClick={() => !pageLoading && filterDataApi(currentPage)}>
							Load More Data
							{pageLoading && <LiteLoader className={styles.page_loader} loaderType={'sml'} />}
						</button>
					</div>
				)}
			</div>
		</>
	)
}

export default ListingResults
