import React, { useState, useEffect } from 'react';
import { useMutation, useQuery } from 'react-query';
import { useAuth } from '../../../auth';
import notisiApi from '../../../Helper/services/api/notisiApi';
import { Link } from 'react-router-dom';
import { TableColumn } from 'react-data-table-component';
import View from './View';
import { alertAfterAction } from '../../../Helper/Alert/alertAfterAction';
import { Search } from '../../../../../_metronic/partials';
import { MenuComponent } from '../../../../../_metronic/assets/ts/components';

const NotisiPage: React.FC = () => {
	const [search, setSearch] = useState<string>('');
	const { currentUser } = useAuth();
	const [timer, setTimer] = useState<any>(null);

	const isChiefAudite = currentUser?.data?.Pegawai?.pegawai_kepala_audite_id
		? true
		: false;
	const [page, setPage] = useState<any>({});
	const [rowsPerPage, setRowsPerPage] = useState<number>(10);
	const [currentPage, setCurrentPage] = useState<number>(1);

	const {
		data: notisiList,
		isLoading: notisiListLoading,
		refetch: notisiListRefetch,
	} = useQuery(
		['notisiList', currentPage, rowsPerPage, search],
		() => notisiApi.getNotisiList(currentPage, rowsPerPage, search),
		{
			retry: false,
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				setPage(response.page);
				setRowsPerPage(response?.page?.perPage);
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

	const [dataNotisi, setDataNotisi] = useState<Array<NotisiTable>>([]);
	let columns: TableColumn<NotisiTable>[] = [];

	const getStatusStyles = (statusId: string) => {
		switch (statusId) {
			case '1':
				return 'warning';
			case '2':
				return 'dark';
			case '3':
				return 'success';
			default:
				return 'info';
		}
	};

	const { isLoading: loadingDownloadDocument, mutate: downloadDocument } =
		useMutation((notisi: any) => notisiApi.getDocs(notisi.auditId, true), {
			onSuccess: (response) => {
				if (!(response instanceof Blob)) return;

				const blob = new Blob([response], { type: 'application/pdf' });
				const link = document.createElement('a');
				link.href = window.URL.createObjectURL(blob);
				link.download = `notisi.pdf`;
				link.click();
				window.URL.revokeObjectURL(link.href);
			},
			onError: (error: any) => {
				const errorMessage =
					error.response?.data?.message || 'An error occurred';
				alertAfterAction('Error', errorMessage, false, true);
			},
		});

	const downloadDocumentHandler = (values: any) => {
		downloadDocument(values);
	};

	columns = [
		{
			name: 'No.',
			sortable: false,
			selector: (row: NotisiTable) => row.id,
			width: '5%',
			cell: (row: NotisiTable, rowIndex: number) => {
				return rowsPerPage === 10 ? (
					<span className="fw-bold">
						{rowIndex + 1 + (currentPage - 1) * rowsPerPage}
					</span>
				) : (
					<span className="fw-bold">{rowIndex + 1}</span>
				);
			},
		},
		{
			name: 'Task',
			selector: (row: NotisiTable) => row.auditeName,
			width: '45%',
			sortable: true,
			grow: 2,
			cell: (row) => (
				<div className="w-100 d-flex align-items-center justify-content-between">
					<div className="">
						<span className="fw-semibold d-block">{row.task}</span>
						<span className="text-muted">{row.auditeName}</span>
					</div>
				</div>
			),
		},
		{
			name: 'Auditee',
			selector: (row: NotisiTable) => row.auditeName,
			width: '15%',
			sortable: true,
		},
		{
			name: 'Team Lead',
			selector: (row: NotisiTable) => row.teamLead,
			width: '10%',
			sortable: true,
		},
		{
			name: 'Status',
			selector: (row: NotisiTable) => row.statusId,
			width: '15%',
			cell: ({ statusId, status }) => {
				const statusName = (status: string): string => {
					switch (status) {
						case 'Done':
							return 'Selesai';
						case 'On Progress':
							return 'Berlangsung';
						case 'Requested':
							return 'Disiapkan';
						default:
							return 'Ditutup';
					}
				};
				return (
					<div
						className={`badge badge-light-${getStatusStyles(
							statusId
						)} py-3 px-4`}
					>
						{statusName(status)}
					</div>
				);
			},
			sortable: true,
		},
		{
			name: 'More',
			selector: (row: NotisiTable) => row.auditId,
			width: '10%',
			sortable: true,
			cell: (row) => {
				return (
					<>
						<button
							className="btn btn-sm"
							type="button"
							data-kt-menu-trigger="click"
							data-kt-menu-placement="bottom-end"
							onClick={() => MenuComponent.reinitialization()}
						>
							<i className="fi fi-rs-menu-dots d-flex fs-6" />
						</button>
						<div
							className="menu menu-sub menu-sub-dropdown menu-column menu-gray-600 menu-state-bg-primary fw-bold w-150px py-2"
							data-kt-menu="true"
						>
							<div className="menu-item">
								<Link
									to={`./${row.auditId}`}
									className="menu-link flex-row d-flex align-items-center gap-4"
								>
									<i className="fi fi-ss-eye d-flex fs-6" />
									Open
								</Link>
							</div>
							{/* Download Button Hide for now */}
							{/* <div className="menu-item">
								<a
									className="menu-link flex-row d-flex align-items-center gap-4"
									type="button"
									data-bs-toggle="modal"
									data-bs-target="#deleteModal"
									onClick={() => {
										downloadDocumentHandler(row);
									}}
								>
									<i className="fi fi-rr-download d-flex fs-6" />
									Download
								</a>
							</div> */}
						</div>
					</>
				);
			},
		},
	];

	if (isChiefAudite) {
		columns = [
			{
				name: 'No.',
				sortable: false,
				selector: (row: NotisiTable) => row.id,
				width: '5%',
				cell: (row: NotisiTable, rowIndex: number) => {
					return rowsPerPage === 10 ? (
						<span className="fw-bold">
							{rowIndex + 1 + (currentPage - 1) * rowsPerPage}
						</span>
					) : (
						<span className="fw-bold">{rowIndex + 1}</span>
					);
				},
			},
			{
				name: 'Task',
				selector: (row: NotisiTable) => row.auditeName,
				width: '55%',
				sortable: true,
				grow: 2,
				cell: (row) => (
					<div className="w-100 d-flex align-items-center justify-content-between">
						<div className="">
							<span className="fw-semibold d-block">
								{row.task}
							</span>
							<span className="text-muted">{row.auditeName}</span>
						</div>
					</div>
				),
			},
			{
				name: 'Team Lead',
				selector: (row: NotisiTable) => row.teamLead,
				width: '15%',
				sortable: true,
			},
			{
				name: 'Status',
				selector: (row: NotisiTable) => row.statusId,
				width: '15%',
				cell: ({ statusId, status }) => {
					const statusName = (status: string): string => {
						switch (status) {
							case 'Done':
								return 'Selesai';
							case 'On Progress':
								return 'Berlangsung';
							case 'Requested':
								return 'Disiapkan';
							default:
								return 'Ditutup';
						}
					};
					return (
						<div
							className={`badge badge-light-${getStatusStyles(
								statusId
							)} py-3 px-4`}
						>
							{statusName(status)}
						</div>
					);
				},
				sortable: true,
			},
			{
				name: 'More',
				selector: (row: NotisiTable) => row.auditId,
				width: '10%',
				sortable: true,
				cell: (row) => (
					<>
						<button
							className="btn btn-sm"
							type="button"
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
									to={
										Number(row.statusId) !== 1
											? `./${row.auditId}/preview`
											: `./${row.auditId}`
									}
									className="menu-link flex-row d-flex align-items-center gap-4"
								>
									<i className="fi fi-ss-eye d-flex fs-6" />
									Open
								</Link>
							</div>
							{/* disable download button */}
							{/* <div className="menu-item">
								<a
									className="menu-link flex-row d-flex align-items-center gap-4"
									type="button"
									data-bs-toggle="modal"
									data-bs-target="#deleteModal"
									onClick={() => {
										downloadDocumentHandler(row);
									}}
								>
									<i className="fi fi-rr-download d-flex fs-6" />
									Download
								</a>
							</div> */}
						</div>
					</>
				),
			},
		];
	}

	useEffect(() => {
		setDataNotisi((currentData) =>
			notisiList?.data?.map((notisi: any) => ({
				id: notisi.id,
				auditId: notisi.auditId,
				task: notisi.auditJudul,
				auditeName: notisi.auditeName,
				teamLead: notisi.auditTeamLeadName,
				statusId: notisi.notisiStatus,
				status: notisi.notisiStatusName,
			}))
		);
	}, [notisiList]);

	useEffect(() => {
		notisiListRefetch();
	}, []);

	return (
		<View
			dataNotisi={dataNotisi}
			columns={columns}
			handleSearch={handleSearch}
			page={page}
			rowsPerPage={rowsPerPage}
			setRowsPerPage={setRowsPerPage}
			currentPage={currentPage}
			setCurrentPage={setCurrentPage}
		/>
	);
};

export default NotisiPage;
