import CustomCheckbox from '@/components/UI/CustomCheckbox/CustomCheckbox'
import React from 'react'
import styles from '../VTExperience.module.css'

const DateSelect = ({ name, input_error, work_error, work_list, activeIndex, fyear, indexNo, listData, onChange }) => {
	const selectClickHandler = (el, i) => {
		const allMenuContainers = Array.from(document.querySelectorAll('.menu-container'))

		allMenuContainers?.map((container) => (container.style.zIndex = 1))

		let clickedMenu = document.querySelectorAll(el)[i]

		clickedMenu.parentElement.parentElement.style.zIndex = 5

		clickedMenu.classList.add(styles.show_select_menu)
		clickedMenu.style.zIndex = 1
	}

	return (
		<div className={`${styles.list_container} ${work_error !== undefined && input_error ? 'input-error' : undefined} gray-border list-container custom-select-container`} tabIndex={0}>
			<div className={`white-bg ${styles.val_wrapper} `} onClick={() => selectClickHandler('.fr_year_list', indexNo)}>
				<div className={`${styles.input_wrapper} gray-color month-val white-bg`}>
					<input
						readOnly
						className={styles.input}
						// {...register(`work.${i}.from_year`, {
						// 	required: true
						// })}
						// aria-invalid={errors?.work !== undefined && errors?.work[i]?.from_year ? 'true' : 'false'}
						type='text'
						placeholder='Select year'
						name={name}
					/>
				</div>
				{listData !== undefined && listData?.length > 0 && (
					<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--gray-icon)'>
						<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5' />
					</svg>
				)}
			</div>

			{listData?.length > 0 && (
				<div className={`${styles.list_wrapper} fr_year_list gray-border shadow transition `}>
					{listData.map((year, ind) => {
						return <CustomCheckbox defaultChecked={work_list?.slice(-4) == year?.name ? true : false} className={`input custom-select`} key={ind} type='radio' labeltitle={year?.name} value={year?.name} title={year?.name} name={name} onChange={onChange} />
					})}
				</div>
			)}
		</div>
	)
}

export default DateSelect
