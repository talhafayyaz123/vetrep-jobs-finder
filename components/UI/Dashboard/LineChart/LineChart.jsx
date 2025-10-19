'use client'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip } from 'chart.js'
import { Line } from 'react-chartjs-2'
// import styles from './LineChart.module.css'
// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip)

export default function LineChart({ data }) {
	let mnth = data?.map((item) => {
		return item?.month
	})

	let cnt = data?.map((item) => {
		return item?.count
	})

	const datas = {
		labels: mnth,
		datasets: [
			{
				data: cnt,
				borderColor: '#1967d2',
				backgroundColor: '#1967d2'
			}
		]
	}

	// Define chart options
	const options = {
		responsive: true,
		maintainAspectRatio: false
	}
	return <Line data={datas} options={options} width={600} height={400} />
}
