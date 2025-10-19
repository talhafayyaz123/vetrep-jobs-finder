const genderData = [
	{
		name: 'Male'
	},
	{
		name: 'Female'
	},
	{
		name: `Don’t want to specify`
	}
]

const months = [
	{
		name: 'January'
	},
	{
		name: 'February'
	},
	{
		name: 'March'
	},
	{
		name: 'April'
	},
	{
		name: 'May'
	},
	{
		name: 'June'
	},
	{
		name: 'July'
	},
	{
		name: 'August'
	},
	{
		name: 'September'
	},
	{
		name: 'October'
	},
	{
		name: 'November'
	},
	{
		name: 'December'
	}
]

let date = new Date(),
	maxYear = date.getFullYear(),
	minYear = maxYear - 80,
	years = [{ name: maxYear }]

while (maxYear - 1 >= minYear) {
	years.push({ name: maxYear - 1 })
	maxYear--
}

export { genderData, months, years }
