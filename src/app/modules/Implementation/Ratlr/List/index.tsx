import React, { useState, useEffect } from 'react';
import View from './View';
import { useAuth } from '../../../auth';
import { useMutation, useQuery } from 'react-query';
import ratlrApi from '../../../Helper/services/api/ratlrApi';
import { Link } from 'react-router-dom';
import { TableColumn } from 'react-data-table-component';
import { alertAfterAction } from '../../../Helper/Alert/alertAfterAction';
import { MenuComponent } from '../../../../../_metronic/assets/ts/components';

const RatlrPage = () => {
	const { currentUser } = useAuth();
	const isChiefAudite = currentUser?.data?.Pegawai?.pegawai_kepala_audite_id
		? true
		: false;
	const [page, setPage] = useState<any>({});
	const [rowsPerPage, setRowsPerPage] = useState<number>(10);
	const [currentPage, setCurrentPage] = useState<number>(1);
	const [dataRatlr, setDataRatlr] = useState<number>(1);

	const {
		data: ratlrList,
		isLoading: ratlrListLoading,
		refetch: ratlrListRefetch,
	} = useQuery(
		['ratlrList', currentPage, rowsPerPage],
		() => ratlrApi.getRatlrList(currentPage, rowsPerPage),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				setPage(response.page);
				setRowsPerPage(response?.page?.perPage);
			},
		}
	);
	let columns: TableColumn<RatlrTabel>[] = [];

	const getStatusStyles = (statusId: string) => {
		switch (statusId) {
			case '1':
				return 'warning';
			case '2':
				return 'dark';
			case '3':
				return 'success';
			default:
				break;
		}
	};

	const { isLoading: loadingDownloadDocument, mutate: downloadDocument } =
		useMutation((notisi: any) => ratlrApi.getDocs(notisi.id, true), {
			onSuccess: (response, notisi) => {
				if (!(response instanceof Blob)) return;
				const blob = new Blob([response], { type: 'application/pdf' });
				const link = document.createElement('a');
				link.href = window.URL.createObjectURL(blob);
				link.download = notisi.id + '.pdf';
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
			selector: (row: RatlrTabel) => row.id,
			width: '5%',
			cell: (row: RatlrTabel, rowIndex: number) => {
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
			selector: (row: RatlrTabel) => row.auditeName,
			width: '45%',
			sortable: true,
			grow: 2,
			cell: (row) => (
				<div className="w-100 d-flex align-items-center justify-content-between">
					<div className="">
						<span className="fw-semibold d-block">{row.task}</span>
						<span className="text-muted">{row.auditeName}</span>
					</div>
					<div className="d-flex ">
						<i className="bi bi-chat-left text-primary fs-6" />
					</div>
				</div>
			),
		},
		{
			name: 'Auditee',
			selector: (row: RatlrTabel) => row.auditeName,
			width: '15%',
			sortable: true,
		},
		{
			name: 'Team Lead',
			selector: (row: RatlrTabel) => row.teamLead,
			width: '10%',
			sortable: true,
		},
		{
			name: 'Status',
			selector: (row: RatlrTabel) => row.statusId,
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
			selector: (row: any) => row,
			width: '10%',
			sortable: true,
			cell: (row) => (
				<>
					<button
						className="btn btn-sm"
						type="button"
						aria-expanded="false"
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
								to={`./${row.id}`}
								className="menu-link flex-row d-flex align-items-center gap-4"
							>
								<i className="fi fi-ss-eye d-flex fs-6" />
								Open
							</Link>
						</div>
						{/* <div className="menu-item">
							<a
								className="menu-link flex-row d-flex align-items-center gap-4"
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

	if (isChiefAudite) {
		columns = [
			{
				name: 'No.',
				sortable: false,
				selector: (row: RatlrTabel) => row.id,
				width: '5%',
				cell: (row: RatlrTabel, rowIndex: number) => {
					return (
						<span className="fw-bold">
							{rowIndex + 1 + (currentPage - 1) * rowsPerPage}
						</span>
					);
				},
			},
			{
				name: 'Task',
				selector: (row: RatlrTabel) => row.auditeName,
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
						<div className="d-flex ">
							<i className="bi bi-chat-left text-primary fs-6" />
						</div>
					</div>
				),
			},
			{
				name: 'Team Lead',
				selector: (row: RatlrTabel) => row.teamLead,
				width: '15%',
				sortable: true,
			},
			{
				name: 'Status',
				selector: (row: RatlrTabel) => row.statusId,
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
				selector: (row: any) => row,
				width: '10%',
				sortable: true,
				cell: (row) => (
					<>
						<button
							className="btn btn-sm"
							type="button"
							aria-expanded="false"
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
									to={`./${row.id}`}
									className="menu-link flex-row d-flex align-items-center gap-4"
								>
									<i className="fi fi-ss-eye d-flex fs-6" />
									Open
								</Link>
							</div>
							{/* disable download button for now */}
							{/* <div className="menu-item">
								<a
									className="menu-link flex-row d-flex align-items-center gap-4"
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
		setDataRatlr((currentData) =>
			ratlrList?.data?.map((ratlr: any) => ({
				id: ratlr.auditId,
				task: ratlr.auditJudul,
				auditeName: ratlr.auditeName,
				teamLead: ratlr.auditTeamLeadName,
				statusId: ratlr.ratlrStatus,
				status: ratlr.ratlrStatusName,
			}))
		);
	}, [ratlrList]);

	useEffect(() => {
		ratlrListRefetch();
	}, []);

	return (
		<View
			dataRatlr={dataRatlr}
			columns={columns}
			page={page}
			rowsPerPage={rowsPerPage}
			setRowsPerPage={setRowsPerPage}
			currentPage={currentPage}
			setCurrentPage={setCurrentPage}
		/>
	);
};

export default RatlrPage;
