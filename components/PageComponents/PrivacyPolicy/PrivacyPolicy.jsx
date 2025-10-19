import React from 'react'
import styles from './PrivacyPolicy.module.css'

const PrivacyPolicy = () => {
	return (
		<div>
			<section className={styles.hero}>
				<div className='sec-container'>
					<h1 className='sec-p'>Privacy Policy</h1>
				</div>
			</section>
			<section className={`${styles.dynamic_data} dynamic-data sec-m`}>
				<div className='sec-container'>
					<p>
						At VetRep Finder, your privacy is of utmost importance to us. This Privacy Policy outlines how we collect, use, disclose, and protect your personal information when you access or use our platform. By using VetRep Finder, you agree to the terms of this Privacy Policy. If you do not agree,
						please refrain from using our services.
					</p>
					<h2>Information We Collect</h2>
					<h5>We collect the following types of information:</h5>
					<p>
						<span className={styles.bold}>Personal Information: </span>
						This includes your name, email address, phone number, location, and any other information you provide when registering or using VetRep Finder.
					</p>
					<p>
						<span className={styles.bold}>Professional Information: </span>
						For Employers, this includes company name, job postings, and other relevant business details. For Candidates, this includes contact info, certifications, work history, and professional qualifications.
					</p>
					<p>
						<span className={styles.bold}>Usage Data: </span>
						Information about your interactions with our platform, such as IP addresses, browser type, operating system, pages visited, and time spent on the platform.
					</p>
					<p>
						<span className={styles.bold}>Cookies and Tracking Technologies: </span>
						We use cookies and similar technologies to enhance user experience, analyze usage patterns, and provide personalized content.
					</p>
					<h2>How We Use Your Information</h2>
					<h5>We use the information collected for the following purposes:</h5>
					<ul>
						<li>To facilitate connections between Employers and Candidates.</li>
						<li>To manage and improve our platform, including troubleshooting and analytics.</li>
						<li>To communicate with you regarding updates, opportunities, and promotions related to VetRep Finder.</li>
						<li>To ensure compliance with our Terms of Use.</li>
						<li>To comply with legal obligations and enforce our rights.</li>
					</ul>
					<h2>Sharing of Information</h2>
					<p>We do not sell or rent your personal information to third parties. However, we may share information in the following instances:</p>
					<ul>
						<li>
							<span className={styles.bold}>With Employers or Candidates: </span>To facilitate job matches and applications.
						</li>

						<li>
							<span className={styles.bold}>Service Providers: </span>Third-party vendors who assist us in providing platform functionality, such as hosting, analytics, and payment processing.
						</li>
						<li>
							<span className={styles.bold}>Legal Obligations: </span>When required by law or in response to valid legal requests, such as subpoenas or court orders.
						</li>
						<li>
							<span className={styles.bold}>Business Transfers: </span>In the event of a merger, acquisition, or sale of assets, your information may be transferred as part of the transaction.
						</li>
					</ul>
					<h2>Data Retention</h2>
					<p>We retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy unless a longer retention period is required by law. You may request deletion of your data by contacting us, subject to legal and contractual obligations.</p>
					<h2>Your Rights</h2>
					<h5>You have the following rights concerning your personal data:</h5>
					<p>
						<span className={styles.bold}>Access: </span>
						Request access to the personal information VetRep Finder holds about you.
					</p>
					<p>
						<span className={styles.bold}>Correction: </span>
						Request corrections to any inaccuracies in your personal data.
					</p>
					<p>
						<span className={styles.bold}>Deletion: </span>
						Request the deletion of your personal information.
					</p>
					<p>
						<span className={styles.bold}>Data Portability: </span>
						Request a copy of your data in a structured, machine-readable format.
					</p>
					<p>
						<span className={styles.bold}>Withdraw Consent: </span>
						Revoke consent for processing your information where applicable.
					</p>
					<p>
						To exercise these rights, contact us at <a href='mailto:info@vetrepfinder.com'>info@vetrepfinder.com</a>
					</p>
					<h2>Security Measures</h2>
					<p>We implement robust technical and organizational measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. However, no system can be entirely secure, and we cannot guarantee absolute security.</p>
					<h2>Cookies Policy</h2>
					<h5>We use cookies to:</h5>
					<ul>
						<li>Enhance user experience and functionality.</li>
						<li>Analyze website performance and usage.</li>
						<li>Provide tailored content.</li>
					</ul>
					<p>You can manage your cookie preferences through your browser settings. Disabling cookies may affect your experience on VetRep Finder.</p>
					<h2>Children’s Privacy</h2>
					<p>VetRep Finder is not intended for use by individuals under the age of 18. We do not knowingly collect personal information from children. If we become aware of such data, it will be promptly deleted.</p>
					<h2>Third-Party Links</h2>
					<p>Our platform may contain links to third-party websites. VetRep Finder is not responsible for the privacy practices or content of these external sites. We encourage you to review their privacy policies before providing any personal information.</p>
					<h2>Changes to This Privacy Policy</h2>
					<p>We may update this Privacy Policy from time to time to reflect changes in our practices or for legal reasons. Changes will be communicated via the platform or email. Continued use of the platform after such updates constitutes acceptance of the revised policy.</p>
					<h2>Contact Us</h2>
					<p>If you have any questions, concerns, or requests regarding this Privacy Policy, please contact us:</p>

					<ul>
						<li>
							<span className={styles.bold}>Email:</span>
							<a href='mailto:info@vetrepfinder.com'>info@vetrepfinder.com</a>
						</li>
						<li>
							<span className={styles.bold}>Address:</span>4700 Millenia Boulevard Suite 175 Orlando, FL 32839
						</li>
					</ul>
					<p>We are committed to protecting your privacy and ensuring a secure experience on VetRep Finder.</p>
				</div>
			</section>
		</div>
	)
}

export default PrivacyPolicy
