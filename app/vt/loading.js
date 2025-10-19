'use client'
import { usePathname } from 'next/navigation'
import styles from './loading.module.css' // Import styles for the loader
import { useEffect } from 'react'

export default function Loading() {
	const pathname = usePathname()

	useEffect(() => {
		window.scrollTo({ top: 0 })
	}, [pathname])

	return (
		<div className={styles.loadingContainer}>
			<div className={styles.headings}>
				<h4 className='skeleton'></h4>
				<p className='skeleton'></p>
			</div>

			<div className={`${styles.field_wrapper}`}>
				<div className={styles.wrappers}>
					<div className={styles.inner_wrappers}>
						<label className={`${styles.labels} skeleton`}></label>
						<div className={`${styles.inputs} skeleton`} />
					</div>
				</div>

				<div className={styles.wrappers}>
					<div className={styles.inner_wrappers}>
						<label className={`${styles.labels} skeleton`}></label>
						<div className={`${styles.inputs} skeleton`} />
					</div>
				</div>

				<div className={styles.wrappers}>
					<div className={styles.inner_wrappers}>
						<label className={`${styles.labels} skeleton`}></label>
						<div className={`${styles.inputs} skeleton`} />
					</div>
				</div>

				<div className={styles.wrappers}>
					<div className={styles.inner_wrappers}>
						<label className={`${styles.labels} skeleton`}></label>
						<div className={`${styles.inputs} skeleton`} />
					</div>
				</div>

				<div className={`${styles.wrappers} ${styles.single_cols}`}>
					<div className={styles.inner_wrappers}>
						<label className={`${styles.labels} skeleton`}></label>
						<div className={`${styles.inputs} skeleton`} />
					</div>
				</div>

				<div className={styles.wrappers}>
					<div className={styles.inner_wrappers}>
						<label className={`${styles.labels} skeleton`}></label>
						<div className={`${styles.inputs} skeleton`} />
					</div>
				</div>

				<div className={styles.wrappers}>
					<div className={styles.inner_wrappers}>
						<label className={`${styles.labels} skeleton`}></label>
						<div className={`${styles.inputs} skeleton`} />
					</div>
				</div>
			</div>
		</div>
	)
}
