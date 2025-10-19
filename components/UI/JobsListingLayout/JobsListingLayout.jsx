'use client'
import React, { useContext, useEffect, useRef, useState } from 'react'
import ListingLayout from '../ListingLayout/ListingLayout'
import LeftCol from '../ListingLayout/LeftCol/LeftCol'
import Filters from './Filters/Filters'
import RightCol from '../ListingLayout/RightCol/RightCol'
import ListingResults from './ListingResults/ListingResults'
import styles from './JobsListingLayout.module.css'
import { LiteLoader } from '@/components/Loader/Loader'
import { GlobalProvider } from '@/context/AppProvider'
import { jobData } from '@/actions/VetRepJobs/jobsListing'

const JobsListingLayout = ({ data, searchParams }) => {
	const { loginUser } = useContext(GlobalProvider)

	const { filters, job_detail } = data
	const [filterChange, setfilterChange] = useState(false)
	const [keyWord, setkeyWord] = useState(searchParams?.search ? searchParams?.search : '')
	const [postCode, setpostCode] = useState(searchParams?.location ? searchParams?.location : '')
	const [selectedCategory, setselectedCategory] = useState('')
	const [selectedTag, setselectedTag] = useState('')
	const [jobTags, setjobTags] = useState('')
	const [jobDate, setjobDate] = useState('')
	const [jobType, setjobType] = useState([])
	const [jobExperience, setjobExperience] = useState([])
	const [selectedSalary, setselectedSalary] = useState('')
	const [selectedSalaryOption, setselectedSalaryOption] = useState('Choose a salary type')

	const [loading, setloading] = useState(false)
	const [selectedOption, setselectedOption] = useState('Choose a category')
	const [selectedState, setselectedState] = useState('')
	const [selectedStateOption, setselectedStateOption] = useState('Choose a state')
	const [clearBtn, setclearBtn] = useState(false)
	const [showClearBtn, setshowClearBtn] = useState(true)
	const stateName = data?.page_type === 'state' ? data?.state?.name : selectedState
	const categoryId = data?.page_type === 'category' ? data?.category?.id : selectedCategory
	const companyId = data?.page_type === 'company' ? data?.company?.id : ''

	////////////
	const [selectedVal, setselectedVal] = useState('')
	const [selectedSort, setselectedSort] = useState('Sort By')
	const [currentData, setcurrentData] = useState(job_detail?.data)
	const [searchLoading, setsearchLoading] = useState(false)
	const [searchActive, setsearchActive] = useState(false)
	const [locationActive, setlocationActive] = useState(false)
	const [locationLoading, setlocationLoading] = useState(false)

	const [salaryRange, setsalaryRange] = useState(null)
	const [salaryRangeValueTrack, setsalaryRangeValueTrack] = useState(salaryRange)

	// pagination
	const [currentPage, setcurrentPage] = useState(job_detail?.current_page)
	const [lastPage, setlastPage] = useState(job_detail?.last_page)
	const [pageLoading, setpageLoading] = useState(false)

	const [jobCounts, setjobCounts] = useState(job_detail?.total)

	const moveTop = useRef(null)

	// scroll to top
	const scrollToTop = () => {
		if (moveTop.current) {
			const topPosition = moveTop.current.getBoundingClientRect().top + window.scrollY - 80
			window.scrollTo({ top: topPosition, behavior: 'smooth' })
		}
	}

	const filterDataApi = async (page) => {
		if (!page) {
			setshowClearBtn(true)
			if (searchActive) {
				setsearchLoading(true)
			} else if (locationActive) {
				setlocationLoading(true)
			} else {
				setloading(true)
			}
		} else {
			setpageLoading(true)
		}

		const data = {
			customer_id: loginUser?.id,
			search: keyWord,
			sort_type: selectedVal,
			filter: {
				location: postCode,
				category: categoryId,
				types: jobType,
				posted_date: jobDate,
				experience_level: jobExperience,
				tags: jobTags,
				state: stateName,
				company: companyId,
				salary_type: selectedSalary,
				pay: salaryRange !== null ? [salaryRange?.min, salaryRange?.max] : []
			}
		}

		//filter api
		const res = await jobData(page, data)

		if (!page) {
			setcurrentData(res?.job_detail?.data ? res?.job_detail?.data : [])
			setjobCounts(res?.job_detail?.total)

			setcurrentPage(res?.job_detail?.current_page)
			setlastPage(res?.job_detail?.last_page)
		} else {
			if (currentPage < lastPage) {
				setcurrentData((prev) => [...prev, ...res?.job_detail?.data])
				setcurrentPage(res?.job_detail?.current_page)
				setlastPage(res?.job_detail?.last_page)
			}
		}

		if (!page) {
			setloading(false)
			setsearchLoading(false)
			setlocationLoading(false)
			scrollToTop()
			if (
				keyWord == '' &&
				postCode == '' &&
				selectedStateOption == 'Choose a state' &&
				selectedSalaryOption == 'Choose a salary type' &&
				selectedOption == 'Choose a category' &&
				// salaryRange?.min == filters?.min_per_year &&
				// salaryRange?.max == filters?.max_per_year &&
				jobType?.length == 0 &&
				jobDate == '' &&
				jobExperience?.length == 0 &&
				jobTags == '' &&
				selectedSort == 'Sort By'
			) {
				setclearBtn(false)
			} else {
				setclearBtn(showClearBtn ? true : false)
			}
		} else {
			setpageLoading(false)
		}
	}

	useEffect(() => {
		filterChange && filterDataApi()
	}, [filterChange, keyWord, postCode, selectedState, selectedCategory, jobType, jobDate, jobExperience, jobTags, selectedVal, salaryRangeValueTrack, selectedSalary])

	// clear data
	const allUnchekHandler = async () => {
		setshowClearBtn(false)
		setloading(true)
		let allCheckboxes = document.querySelectorAll('.checkbox')
		allCheckboxes.forEach((box) => {
			if (box.checked) {
				box.checked = false
			} else return
		})
		clearAllData()
		setloading(false)
	}

	const clearAllData = () => {
		setshowClearBtn(false)
		setsearchActive(false)
		setlocationActive(false)
		setkeyWord('')
		setpostCode(''), setselectedState(''), setselectedCategory(''), setjobType([]), setjobDate(''), setjobExperience([]), setjobTags(''), setselectedTag(''), setselectedSalary('')
		setselectedOption('Choose a category')
		setselectedStateOption('Choose a state')
		setselectedSalaryOption('Choose a salary type')
		setselectedVal('')
		setselectedSort('Sort By')
		setsalaryRange(null)
		setsalaryRangeValueTrack(null)

		setfilterChange(true)
	}

	useEffect(() => {
		if (searchParams?.search?.trim() || searchParams?.location?.trim()) {
			setclearBtn(showClearBtn ? true : false)
		}
	}, [])
	// console.log('searchParams?.search', searchParams?.search)

	return (
		<div>
			<LiteLoader className={`${loading ? 'show-bd' : 'hide-bd'} modal-bg transition`} />
			<ListingLayout>
				<LeftCol>
					<Filters
						categoryShow={data?.page_type === 'category' ? true : false}
						locationShow={data?.page_type === 'state' ? true : false}
						setselectedTag={setselectedTag}
						selectedTag={selectedTag}
						selectedOption={selectedOption}
						setselectedOption={setselectedOption}
						className={styles.filter_wrapper}
						filters={filters}
						setfilterChange={setfilterChange}
						setsearchActive={setsearchActive}
						searchLoading={searchLoading}
						setsearchLoading={setsearchLoading}
						searchActive={searchActive}
						locationLoading={locationLoading}
						keyWord={keyWord}
						setkeyWord={setkeyWord}
						postCode={postCode}
						setpostCode={setpostCode}
						jobType={jobType}
						jobExperience={jobExperience}
						setjobExperience={setjobExperience}
						setjobType={setjobType}
						setjobTags={setjobTags}
						jobDate={jobDate}
						setjobDate={setjobDate}
						selectedCategory={selectedCategory}
						setselectedCategory={setselectedCategory}
						locationActive={locationActive}
						setlocationActive={setlocationActive}
						setjobCounts={setjobCounts}
						setselectedState={setselectedState}
						setselectedStateOption={setselectedStateOption}
						selectedStateOption={selectedStateOption}
						salaryRange={salaryRange}
						setsalaryRange={setsalaryRange}
						setsalaryRangeValueTrack={setsalaryRangeValueTrack}
						setselectedSalary={setselectedSalary}
						selectedSalaryOption={selectedSalaryOption}
						setselectedSalaryOption={setselectedSalaryOption}
					/>
				</LeftCol>
				<RightCol>
					<ListingResults
						moveTop={moveTop}
						removePadding={data?.page_type === 'company' ? true : false}
						categoryShow={data?.page_type === 'category' ? true : false}
						locationShow={data?.page_type === 'state' ? true : false}
						allUnchekHandler={allUnchekHandler}
						setselectedTag={setselectedTag}
						selectedTag={selectedTag}
						selectedOption={selectedOption}
						setselectedOption={setselectedOption}
						selectedSort={selectedSort}
						setselectedSort={setselectedSort}
						filters={filters}
						setfilterChange={setfilterChange}
						keyWord={keyWord}
						postCode={postCode}
						locationLoading={locationLoading}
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
						currentData={currentData}
						selectedVal={selectedVal}
						setselectedVal={setselectedVal}
						setsearchActive={setsearchActive}
						searchLoading={searchLoading}
						setsearchLoading={setsearchLoading}
						searchActive={searchActive}
						locationActive={locationActive}
						setlocationActive={setlocationActive}
						currentPage={currentPage}
						lastPage={lastPage}
						jobCounts={jobCounts}
						setjobCounts={setjobCounts}
						filterDataApi={filterDataApi}
						setselectedState={setselectedState}
						setselectedStateOption={setselectedStateOption}
						selectedStateOption={selectedStateOption}
						clearBtn={clearBtn}
						salaryRange={salaryRange}
						setsalaryRange={setsalaryRange}
						setsalaryRangeValueTrack={setsalaryRangeValueTrack}
						setselectedSalary={setselectedSalary}
						selectedSalaryOption={selectedSalaryOption}
						setselectedSalaryOption={setselectedSalaryOption}
						pageLoading={pageLoading}
					/>
				</RightCol>
			</ListingLayout>
		</div>
	)
}

export default JobsListingLayout
