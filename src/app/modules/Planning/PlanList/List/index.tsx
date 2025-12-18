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
import { MenuComponent } from '../../../../../_metronic/assets/ts/components/MenuComponent';

type Props = {
	pageTitle: string;
	breadcrumb: any;
};

const PlanListPage = ({ pageTitle, breadcrumb }: Props) => {
	const [timer, setTimer] = useState<any>(null);
	const [page, setPage] = useState<any>();
	const [rowPerPage, setRowPerPage] = useState<any>(10);
	const [currentPage, setCurrentPage] = useState<any>(1);
	const [selectedInfo, setSelectedInfo] = useState<PkatType>();
	const [search, setsearch] = useState<string>('');
	const [period, setPeriod] = useState<any>();

	const {
		data: getListPkat,
		isLoading: getListPkatLoading,
		refetch: getListPkatRefetch,
	} = useQuery(
		['getListPkat', currentPage, rowPerPage, search, period],
		() => pkatApi.getAllPkat(currentPage, search, rowPerPage, period),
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

	//Function to pause typing search until 0.6s befor send to API
	const handlePeriodFilter = (period?: number) => {
		clearTimeout(timer);
		setTimer(
			setTimeout(() => {
				setPeriod(period);
			}, 600)
		);
	};

	const handlerDelete = async () => {
		await axios({
			method: 'DELETE',
			url: `${getBaseUrl()}/pkat/${selectedInfo?.id ? selectedInfo?.id : ''
				}`,
			headers: headersDefault,
		}).then((res) => {
			alertAfterAction('Plan List', res.data?.message, res.data?.success);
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
			name: 'Audit Plan Name',
			selector: (row: PkatType) => row.nama,
			sortFunction: (a, b) => {
				if (a.nama === null) return -1;
				if (b.nama === null) return 1;

				return a.nama.localeCompare(b.nama);
			},
			width: '35%',
			minWidth: '300px',
			sortable: true,
			grow: 2,
		},
		{
			name: 'Period',
			selector: (row: PkatType) => row.tahun,
			width: '10%',
			minWidth: '100px',
			sortable: true,
			grow: 2,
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
			name: 'Approval Status',
			selector: (row: PkatType) => row.statusName,
			width: '200px',
			minWidth: '20%',
			sortable: true,
			center: true,
			style: 'text-align: center',
			cell: (row: any) => {
				const titleStatus = row.statusName;
				switch (row.statusName) {
					case 'DRAFT':
						return (
							<div className="badge py-3 px-4 badge-light-dark text-capitalize">
								{titleStatus.toLowerCase()}
							</div>
						);
					case 'BELUM DISETUJUI':
						return (
							<div className="badge py-3 px-4 badge-light-warning text-capitalize">
								{titleStatus.toLowerCase()}
							</div>
						);
					case 'MENUNGGU PERSETUJUAN':
						return (
							<div className="badge py-3 px-4 badge-light-warning text-capitalize">
								{titleStatus.toLowerCase()}
							</div>
						);
					case 'DISETUJUI':
						return (
							<div className="badge py-3 px-4 badge-light-success text-capitalize">
								{titleStatus.toLowerCase()}
							</div>
						);
					case 'DITOLAK':
						return (
							<div className="badge py-3 px-4 badge-light-danger text-capitalize">
								{titleStatus.toLowerCase()}
							</div>
						);
					case 'SELESAI':
						return (
							<div className="badge py-3 px-4 badge-light-success d-block text-capitalize">
								{titleStatus.toLowerCase()}
							</div>
						);
					default:
						return (
							<div className="badge py-3 px-4 badge-light-secondary d-block">
								-
							</div>
						);
				}
			},
		},
		{
			name: 'Created',
			selector: (row: PkatType) => row.createdAt,
			width: '20%',
			center: true,
			sortable: true,
			style: 'text-align: center',
			cell: (row: PkatType) => {
				return (
					<div className="text-center">
						<p className="mb-0 fs-7 fw-bold">
							by {row.pegawaiName}
						</p>
						<p className="mb-0 fs-8">
							{dayjs(row.createdAt).format('DD MMM YYYY, HH:mm')}
						</p>
					</div>
				);
			},
		},
		{
			name: 'Action',
			selector: (row: PkatType) => row.nama,
			width: '10%',
			center: true,
			minWidth: '100',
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
						className="menu menu-sub menu-sub-dropdown menu-column menu-gray-600 menu-state-bg-primary fw-bold w-250px py-2"
						data-kt-menu="true"
					>
						<div className="menu-item">
							<Link to={`./${row.id}`} className="menu-link">
								Open
							</Link>
						</div>
						<div className="menu-item">
							<Link
								to={`/planning/pkat/edit/${row.id}`}
								className={
									!row.allowEdit ||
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
						<div className="menu-item">
							<a
								className={
									!row.allowEdit ||
										row.statusName === 'MENUNGGU PERSETUJUAN' ||
										row.statusName === 'DISETUJUI' ||
										row.statusName === 'SELESAI'
										? 'd-none'
										: ' menu-link text-danger text-hover-light '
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
				period={period}
				handlePeriodFilter={handlePeriodFilter}
			/>
		</>
	);
};

export default PlanListPage;
