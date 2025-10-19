import React, { useState, useRef } from 'react'
import styles from './ImgUploadModal.module.css'
import { useForm } from 'react-hook-form'
import { Cropper } from 'react-cropper'
import 'cropperjs/dist/cropper.css'

const ImgUploadModal = ({ setmodal, setpicture }) => {
	const [image, setImage] = useState('')
	const [zoom, setZoom] = useState('0.1')
	const [modalImgCaption, setmodalImgCaption] = useState('Select an image')
	const imageRef = useRef()

	const onChangeFile = (file) => {
		const selectedFile = file[0]
		if (selectedFile) {
			setImage(URL.createObjectURL(selectedFile))
		} else {
			setImage(null)
		}
	}

	const {
		register,
		formState: { errors },
		handleSubmit,
		clearErrors,
		setValue
	} = useForm()

	const onSubmit = async (data) => {
		const canvas = await imageRef.current.cropper.getCroppedCanvas().toDataURL('image/jpeg')
		setpicture(() => {
			return { file: data?.profile_img[0], canvas: canvas }
		})
		setmodal(false), setmodalImgCaption('Select an image')
	}

	const validateImg = (file) => {
		const imageMaxSize = 1024 * 1024
		const imageSize = file[0]?.size / imageMaxSize

		if (file[0]?.type !== 'image/png' && file[0]?.type !== 'image/jpg' && file[0]?.type !== 'image/jpeg' && file[0]?.type !== 'image/jfif' && file[0]?.type !== 'image/pjpeg' && file[0]?.type !== 'image/pjp' && file[0]?.type !== 'image/webp') {
			return 'Only .png, .jpg, .webp etc files are allowed.'
		} else if (imageSize > 5) {
			return 'Only 5MB file is allowed'
		} else return true
	}

	return (
		<div className={styles.upload_container}>
			<div className={styles.image_container}>
				{image && (
					<Cropper
						ref={imageRef}
						src={image}
						style={{ width: 250, height: 250 }}
						aspectRatio={1}
						viewMode={1}
						guides={false}
						scalable={false}
						zoomable={true}
						zoomTo={zoom}
						cropBoxMovable={false}
						cropBoxResizable={false}
						minCropBoxWidth={200}
						minCropBoxHeight={200}
						background={false}
						responsive={true}
						autoCropArea={1}
						checkOrientation={false}
						toggleDragModeOnDblclick={false}
						dragMode='move'
					/>
				)}
				{image ? (
					<input onChange={(event) => setZoom(parseFloat(event.target.value))} type='range' min='0.1' max='2' step='0.05' className={styles.range_input} value={zoom} />
				) : (
					<div className={styles.no_image_text}>
						<span>Preview your image here</span>
					</div>
				)}
			</div>
			<form className={styles.upload_wrapper} onSubmit={handleSubmit(onSubmit)}>
				<div className={styles.wrapper}>
					<div className={styles.inner_wrapper}>
						<label htmlFor='profile_img'>
							Upload your profile image<span className='red-color'>*</span>
						</label>
						{errors.profile_img?.type === 'required' && (
							<div className={`${styles.error_msg} ${!errors.profile_img?.type === 'required' ? styles.not_visible_error : undefined}`} role='alert'>
								Required
							</div>
						)}

						{errors.profile_img && (
							<div className={`${styles.error_msg} ${errors.profile_img.message === '' ? styles.not_visible_error : undefined}`} role='alert'>
								{errors.profile_img?.message}
							</div>
						)}
					</div>

					<div className={`${styles.image_input} ${errors.profile_img ? 'check-box-error' : undefined}`}>
						<svg fill='var(--primary)' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'>
							<path d='M16.88 9.1A4 4 0 0 1 16 17H5a5 5 0 0 1-1-9.9V7a3 3 0 0 1 4.52-2.59A4.98 4.98 0 0 1 17 8c0 .38-.04.74-.12 1.1zM11 11h3l-4-4-4 4h3v3h2v-3z' />
						</svg>

						<span className='gray-color'>{modalImgCaption}</span>
						<input
							{...register('profile_img', {
								required: true,
								validate: (val) => validateImg(val),
								onChange: (e) => (setmodalImgCaption(e.target.files[0]?.name ? (e.target.files[0].name?.length > 25 ? e.target.files[0].name?.substring(0, 25) + '...' + e.target.files[0].type?.substring(6) : e.target.files[0].name) : 'Select an image'), onChangeFile(e.target.files))
							})}
							className={`${styles.image_input}`}
							accept='image/png, image/jpeg, image/jpg, image/webp'
							type='file'
							placeholder='png, jpg or webp etc files only'
						/>
						<div className={`delete_icons ${styles.delete_margin}`} onClick={() => (setpicture('Select an image'), setmodalImgCaption('Select an image'), setValue('profile_img', ''), clearErrors('profile_img'), setImage(null))}>
							{modalImgCaption !== 'Select an image' && (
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

				<button type='submit' className={`${styles.btn} primary-btn blue-btn`}>
					Save Image
				</button>
			</form>
		</div>
	)
}

export default ImgUploadModal
