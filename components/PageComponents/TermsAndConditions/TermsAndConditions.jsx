import React from 'react'
import styles from './TermsAndConditions.module.css'

const TermsAndConditions = ({ pageType }) => {
	return (
		<div>
			<section className={`${pageType === 'signup' ? styles.sml_hero : styles.hero}`}>
				<div className='sec-container'>{pageType === 'signup' ? <h2>Terms of Use</h2> : <h1 className='sec-p'>Terms of Use</h1>}</div>
			</section>
			<section className={`${styles.dynamic_data} dynamic-data ${pageType === 'signup' ? 'inner-sec-p' : 'sec-m'}`}>
				<div className='sec-container'>
					<p>
						Welcome to VetRep Finder. These Terms of Use govern your access to and use of our platform, including the website and associated services. By accessing or using VetRep Finder, you agree to comply with these Terms, which form a binding agreement between you and VetRep Finder. If you do
						not agree to any part of these Terms, you must refrain from using the platform. Additional terms may apply to specific services or features and will be outlined when you use those services. We encourage regular review of these Terms to stay informed about your rights and
						responsibilities.
					</p>
					<h2>Definitions</h2>
					<p>
						<span className={styles.bold}>Platform:</span>
						Refers to the VetRep Finder website, applications, and related services.
					</p>
					<p>
						<span className={styles.bold}>User:</span>
						Any individual or entity accessing the platform, including Employers, Candidates, and visitors.
					</p>
					<p>
						<span className={styles.bold}>Employer:</span>
						Any person, company, or organization posting job opportunities or seeking to hire veterinary sales professionals through the platform.
					</p>
					<p>
						<span className={styles.bold}>Candidate:</span>
						Veterinary sales professionals or job seekers utilizing the platform to find employment opportunities or network within the industry.
					</p>
					<h2>User Eligibility</h2>
					<h5>VetRep Finder is available to:</h5>
					<ul>
						<li className={styles.num}>Individuals aged 18 or older who are capable of forming legally binding contracts under applicable laws.</li>
						<li className={styles.num}>Licensed veterinary sales professionals or organizations operating in the veterinary industry.</li>
						<li className={styles.num}>Users who are not prohibited by law from accessing or using similar platforms.</li>
						<li className={styles.num}>Users whose accounts have not been previously suspended or terminated by VetRep Finder for violations of these Terms.</li>
					</ul>
					<h2>User Responsibilities</h2>
					<h5>For All Users:</h5>
					<ul>
						<li>Provide accurate, complete, and truthful information during registration and platform use.</li>

						<li>Use the platform solely for lawful purposes and refrain from actions that harm other users or the platform.</li>
						<li>Avoid engaging in spamming, fraudulent activities, or harassment of other users.</li>
					</ul>
					<h5>For Employers:</h5>
					<ul>
						<li>Ensure job postings are accurate and include job titles, qualifications, responsibilities, locations, and compensation details (if applicable).</li>
						<li>Conduct independent vetting processes, such as interviews and background checks, for candidates.</li>
						<li>Comply with applicable employment laws and avoid discriminatory practices.</li>
					</ul>
					<h5>For Candidates:</h5>
					<ul>
						<li>Maintain accurate and truthful profiles, including details about skills, certifications, and employment history.</li>
						<li>Respond promptly and professionally to job inquiries and opportunities.</li>
						<li>Avoid misrepresentation of qualifications or experience.</li>
					</ul>
					<p>Failure to meet these responsibilities may result in account suspension or termination.</p>
					<h2>Use of the Platform</h2>
					<p>VetRep Finder serves as a dedicated platform for connecting veterinary sales professionals and employers. Users agree to:</p>
					<h5>Permitted Activities:</h5>
					<ul>
						<li>Posting and searching for job opportunities in the veterinary sales industry.</li>
						<li>Networking and engaging in professional interactions to further hiring or career goals.</li>
					</ul>
					<h5>Prohibited Activities:</h5>
					<ul>
						<li>Misrepresenting identity, qualifications, or job postings.</li>
						<li>{`Using automated tools or bots to manipulate the platform’s operations.`}</li>
						<li>Sharing proprietary platform data without authorization.</li>
					</ul>
					<p>VetRep Finder does not guarantee employment or hiring success and does not perform candidate screening or background checks.</p>
					<h2>Job Postings and Candidate Profiles</h2>
					<p>
						<span className={styles.bold}>Employers:</span>
						Employers must ensure that job postings on VetRep Finder are accurate, detailed, and free from discriminatory language. Each posting should clearly state the job title, responsibilities, qualifications, location, and compensation (if applicable).
					</p>
					<p>
						<span className={styles.bold}>Candidates:</span>
						Profiles must truthfully represent professional history, certifications, and skills. Regular updates are encouraged to maintain relevance to potential employers.
					</p>
					<p>VetRep Finder is not liable for inaccuracies in job postings or candidate profiles. Users are advised to independently verify all information before proceeding with hiring or application decisions.</p>
					<h2>Paid Services</h2>
					<p>VetRep Finder offers optional premium services, including enhanced visibility for job postings and promotional tools.</p>
					<p>
						<span className={styles.bold}>Payment Terms:</span>Premium service fees must be paid upfront. Services are activated upon successful payment.
					</p>
					<p>
						<span className={styles.bold}>Duration:</span>Paid job postings typically remain active for 30 days unless otherwise stated. Additional fees may apply for extended durations or additional features.
					</p>
					<p>
						<span className={styles.bold}>Refunds:</span> Payments are non-refundable unless explicitly stated or required by law.
					</p>
					<p>VetRep Finder is not liable for inaccuracies in job postings or candidate profiles. Users are advised to independently verify all information before proceeding with hiring or application decisions.</p>
					<h2>Privacy Policy Reference</h2>
					<p>
						Your use of VetRep Finder is governed by our Privacy Policy, which outlines the collection, use, and protection of your personal information. By using the platform, you consent to these data practices. Please review our Privacy Policy to understand your rights and how your data is
						managed.
					</p>
					<h2>Limitation of Liability</h2>
					<p>VetRep Finder is not liable for:</p>
					<ul>
						<li>Disputes, disagreements, or conflicts arising between users, including Employers and Candidates.</li>
						<li>Inaccuracies or omissions in job postings, profiles, or user-provided content.</li>
						<li>Any direct, indirect, incidental, or consequential damages arising from platform use.</li>
					</ul>
					<p>Users assume full responsibility for their interactions and decisions made via the platform.</p>
					<h2>Intellectual Property</h2>
					<p>All content on VetRep Finder, including text, graphics, logos, and software, is protected under intellectual property laws and is the sole property of VetRep Finder or its licensors. Unauthorized use or distribution of platform content is strictly prohibited.</p>
					<h2>Termination of Accounts</h2>
					<p>VetRep Finder reserves the right to suspend or terminate user accounts for:</p>
					<ul>
						<li>Violations of these Terms</li>
						<li>Engagement in prohibited or harmful activities</li>
						<li>Actions that negatively impact the platform or its users</li>
					</ul>
					<p>Terminated accounts may forfeit any remaining subscription or premium services without a refund.</p>
					<h2>Dispute Resolution</h2>
					<p>Users agree to:</p>
					<ul>
						<li>Attempt to resolve disputes through direct negotiation or mediation facilitated by VetRep Finder</li>
						<li>Submit unresolved disputes to arbitration in accordance with applicable laws</li>
					</ul>
					<p>These Terms are governed by the laws of the state of Florida.</p>
					<h2>Changes to Terms of Use</h2>
					<p>VetRep Finder reserves the right to modify these Terms at any time. Users will be notified of updates via the platform or email. Continued use of the platform after updates constitutes acceptance of the revised Terms.</p>
					<h2>Contact Information</h2>
					<p>For questions or support regarding these Terms of Use, please contact us:</p>
					<ul>
						<li>
							<span className={styles.bold}>Email:</span>
							<a href='mailto:info@vetrepfinder.com'>info@vetrepfinder.com</a>
						</li>
						<li>
							<span className={styles.bold}>Address:</span>4700 Millenia Boulevard Suite 175 Orlando, FL 32839
						</li>
					</ul>
					<p>We are committed to providing a professional and transparent experience for all users.</p>
				</div>
			</section>
		</div>
	)
}

export default TermsAndConditions
