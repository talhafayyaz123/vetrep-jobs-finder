import React from 'react'
// import About from './About'
// import Employe from './Employe'
import FindUs from './FindUs'
import styles from './FooterNavigation.module.css'
import CandidateLinks from './CandidateLinks'
import Newsletter from './Newsletter/Newsletter'

const FooterNavigation = () => {
	return (
		<div className={`${styles.footer_wrapper} sec-p`}>
			<FindUs />
			<CandidateLinks />
			{/* <Employe /> */}
			{/* <About /> */}
			<Newsletter />
		</div>
	)
}

export default FooterNavigation
