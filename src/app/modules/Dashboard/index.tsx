import React, { useState } from 'react';
import { useQuery } from 'react-query';
import { PageTitle } from '../../../_metronic/layout/core';
import dashboardStatsApi from '../Helper/services/api/dashboardStatsApi';
import DashboardView from './DashboardView';

const Index: React.FC = () => {
	const currentYear = new Date().getFullYear();
	const [selectedYear, setSelectedYear] = useState<number>(currentYear);

	const {
		data: statsData,
		isLoading,
		error,
		refetch,
	} = useQuery<any>(
		['dashboardStats', selectedYear],
		() => dashboardStatsApi.getStats(selectedYear),
		{
			refetchOnWindowFocus: false,
			onError: (err) => {
				console.error('Error fetching dashboard stats:', err);
			},
		}
	);

	const handleYearChange = (year: number) => {
		setSelectedYear(year);
	};

	return (
		<>
			<PageTitle breadcrumbs={[]}>Dashboard</PageTitle>
			<DashboardView
				data={statsData?.data}
				isLoading={isLoading}
				error={error as Error}
				selectedYear={selectedYear}
				onYearChange={handleYearChange}
			/>
		</>
	);
};

export default Index;

// const [chartBarMultiple, setChartBarMultiple] = useState({
// 	options: {
// 		chart: {
// 			toolbar: {
// 				show: false,
// 			},
// 			id: 'basic-bar',
// 		},
// 		dataLabels: {
// 			enabled: false,
// 		},
// 		fill: {
// 			colors: ['#003589', '#EEBB39'],
// 		},
// 		xaxis: {
// 			categories: [
// 				'Jan',
// 				'Feb',
// 				'Mar',
// 				'Apr',
// 				'May',
// 				'Jun',
// 				'Jul',
// 				'Aug',
// 				'Sep',
// 				'Oct',
// 				'Nov',
// 				'Des',
// 			],
// 		},
// 	},
// 	series: [
// 		{
// 			name: 'Data',
// 			data: [30, 40, 45, 50, 49, 60, 70, 91, 100, 80, 85, 90],
// 		},
// 		{
// 			name: 'Data2',
// 			data: [50, 20, 25, 10, 29, 90, 12, 31, 90, 97, 88, 92],
// 		},
// 	],
// });
