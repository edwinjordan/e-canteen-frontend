import React, { useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import kkaApi from '../../../Helper/services/api/kkaApi';
import View from './View';

const KkaPage: React.FC = () => {
	const [search, setSearch] = useState<string>('');
	const [page, setPage] = useState<any>([]);
	const [timer, setTimer] = useState<any>(null);
	const [rowsPerPage, setRowsPerPage] = useState<number>(10);
	const [currentPage, setCurrentPage] = useState<number>(1);
	const [total, setTotal] = useState<number>(0);

	const {
		data: dataKka,
		isLoading: dataKkaLoading,
		refetch: dataKkaRefetch,
	} = useQuery(
		['dataKka', search, currentPage, rowsPerPage],
		() => kkaApi.getAllDataKka(currentPage, rowsPerPage, search),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				setPage(response?.data?.pagination);
				setRowsPerPage(response?.data.pagination.perPage);
				setTotal(response?.data.pagination.totalData);
			},
		}
	);

	const handleSearch = (pencarian: any) => {
		clearTimeout(timer);
		setTimer(
			setTimeout(() => {
				setSearch(pencarian.target.value);
			}, 600)
		);
	};

	useEffect(() => {
		dataKkaRefetch();
	}, []);

	return (
		<View
			setSearch={setSearch}
			search={search}
			dataKka={dataKka}
			handleSearch={handleSearch}
			dataKkaLoading={dataKkaLoading}
			page={page}
			rowsPerPage={rowsPerPage}
			setRowsPerPage={setRowsPerPage}
			currentPage={currentPage}
			setCurrentPage={setCurrentPage}
		/>
	);
};

export default KkaPage;
