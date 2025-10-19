import React, { useRef } from 'react'
import { unlockScroll } from '../../../utils/scrollLock'
import styles from './Modal.module.css'

const Modal = ({ modal, setmodal, className, children, modalType }) => {
	const wrapperRef = useRef(null)
	const modalRef = useRef(null)
	// close modal if clicked elsewhere
	// if (typeof window !== 'undefined') {
	// 	document.body.addEventListener('mousedown', (e) => {
	// 		if (modal) {
	// 			e.stopPropagation()

	// 			if (!wrapperRef?.current?.contains(e.target)) {
	// 				wrapperRef.current.classList.remove(styles.show_modal_wrapper)
	// 				setTimeout(() => {
	// 					setmodal(false)
	// 					unlockScroll()
	// 				}, 300)
	// 			}
	// 		} else return
	// 	})
	// }

	const modalCloseHandler = () => {
		wrapperRef.current.classList.remove(styles.show_modal_wrapper)
		setTimeout(() => {
			setmodal(false)
			unlockScroll()
		}, 300)
	}

	return (
		<div ref={modalRef} className={`${styles.modal_container} modal-container modal-bg transition  ${modal ? 'show-bd' : 'hide-bd'}`}>
			<div ref={wrapperRef} className={`${styles.inner_wrapper} ${modal ? styles.show_modal_wrapper : undefined} ${modalType === 'crop' ? styles.crop_modal : undefined} transition modal-wrapper`}>
				{/* modal close btn */}
				{
					<div className={`${styles.modal_cls_wrapper} black-bg full-radius transition `} onClick={() => modalCloseHandler()}>
						<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth='1.5' stroke='var(--white)'>
							<path strokeLinecap='round' strokeLinejoin='round' d='M4.5 19.5l15-15m-15 0l15 15' />
						</svg>
					</div>
				}

				{/* {modalType !== 'video' && modalType !== 'product' && modalType !== 'expo-register' && modalType !== 'reviews' && modalType !== 'meeting' && <div className={`${styles.gradient} radius`} />} */}
				<div className={`${styles.modal_wrapper}  white-bg radius transition ${className}`}>{children}</div>
			</div>
		</div>
	)
}

export default Modal
