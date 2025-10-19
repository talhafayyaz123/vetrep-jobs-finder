import React from 'react'
import styles from './CustomCheckbox.module.css'

const CustomCheckbox = ({ onChange, type, displayType, value, labeltitle, name, className, pageType, selectedShipping, defaultShipping, feildRequired, heading, checkBox_errors, defaultChecked, tabIndex, radioChecked, ...props }) => {
	return (
		<label className={`${styles.label_wrapper} gray-color ${className} ${pageType === 'wishlist' ? styles.no_style : undefined}`} htmlFor={name}>
			{labeltitle} {feildRequired && <span className={`${styles.required} red-color`}>*</span>}
			<input {...props} defaultChecked={defaultChecked} className='checkbox' type={type} name={name} value={value} onChange={onChange} tabIndex={-1} />
			<span className={`${styles.checkmark} ${checkBox_errors ? 'check-box-error' : undefined} ${type === 'radio' ? 'full-radius' : undefined} ${radioChecked ? 'input-checked' : undefined} ${type === 'radio' && styles.radio_check}`} tabIndex={tabIndex !== undefined ? tabIndex : 0}>
				{' '}
			</span>
		</label>
	)
}

export default CustomCheckbox
