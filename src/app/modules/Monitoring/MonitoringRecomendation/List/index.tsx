import React, { useState } from 'react';
import View from './View';
import { useQuery } from 'react-query';
import monitoringRecommendationApi from '../../../Helper/services/api/monitoringRecommendationApi';
import { Navigate } from 'react-router-dom';

const Index = () => {
	const [search, setSearch] = useState<string>('');
	const [submitted, setSubmitted] = useState<number>(0);
	const [timer, setTimer] = useState<any>(null);
	const [page, setPage] = useState<any>([]);
	const [rowsPerPage, setRowsPerPage] = useState<number>(10);
	const [currentPage, setCurrentPage] = useState<number>(1);

	const {
		data: monitoringRecommendations,
		isLoading: monitoringRecommendationsLoading,
		refetch: monitoringRecommendationsRefetch,
	} = useQuery(
		['monitoringRecomendations', currentPage, rowsPerPage],
		(): Promise<MonitoringRecomendationResponse> =>
			monitoringRecommendationApi.getMonitoringRecommendations(
				currentPage,
				rowsPerPage
			),
		{
			refetchOnWindowFocus: false,
			retry: false,
			onSuccess: (response) => {
				setPage(response?.page);
				setRowsPerPage(response?.page?.perPage);
			},
		}
	);

	const getStatusStyles = (status: string) => {
		switch (status.toUpperCase()) {
			case 'DRAFT':
				return 'dark';
			case 'SUBMITTED':
				return 'dark';
			case 'MENUNGGU PERSETUJUAN':
				return 'warning';
			case 'BELUM DISETUJUI':
				return 'warning';
			case 'DISETUJUI':
				return 'success';
			case 'DITOLAK':
				return 'danger';
			case 'CLOSE':
				return 'danger';
			case 'OPEN':
				return 'warning';
			case 'SELESAI':
				return 'success';
			default:
				return 'info';
		}
	};

	return (
		<View
			search={search}
			currentPage={currentPage}
			rowsPerPage={rowsPerPage}
			setCurrentPage={setCurrentPage}
			setRowsPerPage={setRowsPerPage}
			page={monitoringRecommendations?.page}
			data={monitoringRecommendations?.data?.findings}
			roles={monitoringRecommendations?.data?.role}
			isLoading={monitoringRecommendationsLoading}
			getStatusStyles={getStatusStyles}
		/>
	);
};

export default Index;
