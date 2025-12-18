import React, { useState } from 'react';
import View from './View';
import { Link } from 'react-router-dom';
import { TableColumn } from 'react-data-table-component';
import { useQuery } from 'react-query';
import pkatApi from '../../../Helper/services/api/pkatApi';
import axios from 'axios';
import { getBaseUrl, headersDefault } from '../../../Helper/services/utils';
import { alertAfterAction } from '../../../Helper/Alert/alertAfterAction';
import { PageTitle } from '../../../../../_metronic/layout/core';
import dayjs from 'dayjs';
import { MenuComponent } from '../../../../../_metronic/assets/ts/components';

type Props = {
	pageTitle: string;
	breadcrumb: any;
};

const PlanReviews = ({ pageTitle, breadcrumb }: Props) => {
	const [timer, setTimer] = useState<any>(null);
	const [page, setPage] = useState<any>();
	const [rowPerPage, setRowPerPage] = useState<any>(10);
	const [currentPage, setCurrentPage] = useState<any>(1);
	const [selectedInfo, setSelectedInfo] = useState<PkatType>();
	const [search, setsearch] = useState<string>('');

	const {
		data: getListPkat,
		isLoading: getListPkatLoading,
		refetch: getListPkatRefetch,
	} = useQuery(
		['getAllPlanReview', currentPage, search, rowPerPage],
		() => pkatApi.getReviewPkat(currentPage, search, rowPerPage),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				setPage(response?.page);
				setRowPerPage(response?.page?.perPage);
			},
		}
	);

	//Function to pause typing search until 0.6s befor send to API
	const handleSearch = (pencarian: string) => {
		clearTimeout(timer);
		setTimer(
			setTimeout(() => {
				setsearch(pencarian);
			}, 600)
		);
	};

	const getStatusStyles = (statusName: string) => {
		switch (statusName) {
			case 'DRAFT':
				return 'dark';
			case 'BELUM DISETUJUI':
				return 'warning';
			case 'MENUNGGU PERSETUJUAN':
				return 'warning';
			case 'DISETUJUI':
				return 'success';
			case 'DITOLAK':
				return 'danger';
			case 'SELESAI':
				return 'success';
			default:
				return 'secondary';
		}
	};

	const handlerDelete = async (id: string) => {
		await axios({
			method: 'DELETE',
			url: `${getBaseUrl()}/pkat/${id}`,
			headers: headersDefault,
		}).then((res) => {
			alertAfterAction('Plan List', res.data?.message, res.data?.status);
			if (res?.data?.success) {
				getListPkatRefetch();
			}
		});
	};

	const columns: TableColumn<PkatType>[] = [
		{
			name: 'No',
			sortable: false,
			width: '5%',
			right: true,
			cell: (row: PkatType, rowIndex: number) => {
				return <span>{row.no}</span>;
			},
		},
		{
			name: 'Planning',
			selector: (row: PkatType) => row.nama,
			width: '40%',
			sortable: true,
		},
		// {
		// 	name: 'Budget',
		// 	selector: (row) => row.totalBiaya,
		// 	width: '15%',
		// 	center: true,
		// 	sortable: true,
		// 	cell: (row) => {
		// 		const formattedBudget = Number(row.totalBiaya).toLocaleString(
		// 			'id-ID'
		// 		);
		// 		return <div>Rp{formattedBudget}</div>;
		// 	},
		// },
		{
			name: 'Period',
			selector: (row: PkatType) => row.tahun,
			width: '10%',
			right: true,
			sortable: true,
		},
		{
			name: 'Created',
			selector: (row: PkatType) => row.createdAt,
			width: '25%',
			center: true,
			sortable: true,
			cell: (row: PkatType) => {
				return (
					<div className="text-center">
						<p className="mb-0 fs-7 fw-bold">
							by {row.pegawaiName || ''}
						</p>
						<p className="mb-0 fs-8">
							{dayjs(row.createdAt).format('DD MMM YYYY, HH:mm')}
						</p>
					</div>
				);
			},
		},
		{
			name: 'Status',
			selector: (row: PkatType) => row.statusName,
			width: '10%',
			sortable: true,
			center: true,
			style: 'text-align: center',
			cell: (row: PkatType) => (
				<div
					className={`badge py-3 px-4 text-capitalize badge-light-${getStatusStyles(
						row.statusName
					)}`}
				>
					{row.statusName.toLowerCase()}
				</div>
			),
		},
		{
			name: 'Action',
			selector: (row: PkatType) => row.nama,
			width: '10%',
			center: true,
			cell: (row: any) => (
				<>
					<button
						type="button"
						className="btn btn-sm"
						data-kt-menu-trigger="click"
						data-kt-menu-placement="bottom-end"
						onClick={() => MenuComponent.reinitialization()}
					>
						<i className="fi fi-rs-menu-dots fs-6" />
					</button>
					<div
						className="menu menu-sub menu-sub-dropdown menu-column menu-gray-600 menu-state-bg-primary fw-bold w-150px py-2"
						data-kt-menu="true"
					>
						<div className="menu-item">
							<Link
								to={`./${row.id}`}
								className="menu-link"
								aria-controls="offcanvasExample"
							>
								Review
							</Link>
						</div>
						<div className="menu-item">
							<Link
								to={`/planning/pkat/edit/${row.id}`}
								className={
									!row.allowEdit ||
										true ||
										row.statusName === 'DISETUJUI' ||
										row.statusName === 'MENUNGGU PERSETUJUAN' ||
										row.statusName === 'SELESAI'
										? 'd-none'
										: 'menu-link'
								}
							>
								Edit
							</Link>
						</div>
						<div className={`separator my-2`} />
						<div className="menu-item">
							<a
								className={
									!row.allowEdit ||
										true ||
										row.statusName === 'DISETUJUI' ||
										row.statusName === 'MENUNGGU PERSETUJUAN' ||
										row.statusName === 'SELESAI'
										? 'd-none'
										: 'menu-link text-danger text-hover-light '
								}
								type="button"
								data-bs-toggle="modal"
								data-bs-target="#modalDelete"
								onClick={() => setSelectedInfo(row)}
							>
								Delete
							</a>
						</div>
					</div>
				</>
			),
		},
	];

	return (
		<>
			<PageTitle breadcrumbs={breadcrumb}>{pageTitle}</PageTitle>
			<View
				handlerSearch={handleSearch}
				columns={columns}
				data={getListPkat?.data}
				isLoading={getListPkatLoading}
				handlerDelete={handlerDelete}
				selectedData={selectedInfo}
				page={page}
				currentPage={currentPage}
				setCurrentPage={setCurrentPage}
				setRowsPerPage={setRowPerPage}
				rowsPerPage={rowPerPage}
			/>
		</>
	);
};

export default PlanReviews;
