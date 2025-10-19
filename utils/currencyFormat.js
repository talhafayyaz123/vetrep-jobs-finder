const currencyFormat = (price) => {
	return Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price)
}

export default currencyFormat
