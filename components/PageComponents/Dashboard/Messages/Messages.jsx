import React from 'react'
import ChatMessages from './ChatMessages/ChatMessages'
import DashboardHeading from '@/components/UI/Dashboard/DashboardHeading/DashboardHeading'
// import MetaTags from '../../../UI/MetaTags/MetaTags'

const Messages = ({ vendorsList }) => {
	return (
		<>
			{/* <MetaTags title={`Messages - Dashboard -  DVM Central`} description={`Stay connected and manage your messages efficiently on DVM Central's dashboard for seamless communication.`} /> */}
			<DashboardHeading h_text1={'Messages!'} />
			<ChatMessages vendorsList={vendorsList} />
		</>
	)
}

export default Messages
