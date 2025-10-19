'use client'
import React, { useContext, useEffect } from 'react'
import NotAuthorized from '../../UI/NotAuthorized/NotAuthorized'
import styles from './VideoMeeting.module.css'
import { useSearchParams } from 'next/navigation'
import { GlobalProvider } from '@/context/AppProvider'
import { useSession } from 'next-auth/react'
import Head from 'next/head'

const VideoMeeting = () => {
	const { loginUser } = useContext(GlobalProvider)

	const params = useSearchParams()
	const { data: session, status } = useSession()

	useEffect(() => {}, [loginUser])

	return (
		<>
			<Head>
				<meta httpEquiv='Permissions-Policy' content='camera=(), microphone=(), fullscreen=(), display-capture=()' />
			</Head>

			<section style={{ width: '100%', height: '100vh', overflow: 'hidden' }}>
				{status !== 'loading' && session?.user?.id ? (
					<>
						<iframe
							className={styles.iframe}
							src={`https://vtstreams.com/join/${params.get('channel')}?user=${loginUser?.id}&site=vet_rep_finder&environment=${process.env.NEXT_PUBLIC_APP_ENV}`}
							title='Video Meeting'
							allow='camera; microphone; fullscreen; display-capture'
							sandbox='allow-same-origin allow-scripts allow-popups allow-forms allow-modals allow-top-navigation allow-pointer-lock allow-presentation'
						/>
					</>
				) : (
					status !== 'loading' && <NotAuthorized heading='You need to sign in to access this page...' btnText='Sign In' />
				)}
			</section>
		</>
	)
}

export default VideoMeeting
