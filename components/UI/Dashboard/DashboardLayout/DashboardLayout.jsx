'use client'
import React, { useContext, useState } from 'react'
import DashboardLinks from '../DashboardLinks/DashboardLinks'
import ListingLayout from '../../ListingLayout/ListingLayout'
import LeftCol from '../../ListingLayout/LeftCol/LeftCol'
import RightCol from '../../ListingLayout/RightCol/RightCol'
import styles from './DashboardLayout.module.css'
import Modal from '../../Modal/Modal'
import DeleteAcc from '../DeleteAcc/DeleteAcc'
import { GlobalProvider } from '@/context/AppProvider'
import NotAuthorized from '../../NotAuthorized/NotAuthorized'
import { useSession } from 'next-auth/react'
import { DarkLoader } from '@/components/Loader/Loader'

const DashboardLayout = ({ children }) => {
	const { loginUser } = useContext(GlobalProvider)
	const { status } = useSession()
	const [modal, setmodal] = useState(false)

	return (
		<div className={styles.container}>
			<Modal modal={modal} setmodal={setmodal} className={styles.big_modal}>
				{modal && <DeleteAcc setmodal={setmodal} />}
			</Modal>

			{loginUser?.id !== undefined ? (
				<ListingLayout>
					<LeftCol className={`${styles.left_col} ${styles.dashboard_left_col} active-scrollbar transition`}>
						<DashboardLinks setmodal={setmodal} />
					</LeftCol>
					<RightCol className={`${styles.right_col}`}>{children}</RightCol>
				</ListingLayout>
			) : status === 'loading' ? (
				<DarkLoader className={styles.loader} loaderType='lrg' />
			) : (
				<NotAuthorized className={`${styles.no_access} sec-mb`} heading='Login is required to access this page.' btnText='Sign in' href='/' />
			)}
		</div>
	)
}

export default DashboardLayout
