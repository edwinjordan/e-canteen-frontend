import React, { useState } from 'react';
import { useQuery } from 'react-query';
import { PageTitle } from '../../../_metronic/layout/core';
import dashboardStatsApi, { DashboardStats } from '../Helper/services/api/dashboardStatsApi';
import DashboardView from './DashboardView';

const DashboardPage: React.FC = () => {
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

export default DashboardPage;
