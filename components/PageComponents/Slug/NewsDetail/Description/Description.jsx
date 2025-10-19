import React from 'react'

const Description = ({ data }) => {
	const { full_content } = data
	return (
		<section>
			{/* <h5>Course Description</h5> */}
			<div className='dynamic-data blog-dynamic-data gray-color' dangerouslySetInnerHTML={{ __html: full_content }} />
		</section>
	)
}

export default Description
