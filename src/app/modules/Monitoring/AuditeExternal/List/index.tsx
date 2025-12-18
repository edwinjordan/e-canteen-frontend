import React, { useContext, useState } from 'react';
import View from './View';
import { TableColumn } from 'react-data-table-component';
import { Link } from 'react-router-dom';
import auditExternalApi from '../../../Helper/services/api/auditeExternalApi';
import { useMutation, useQuery } from 'react-query';
import Swal from 'sweetalert2';
import { MonitoringContext } from '../../../Monitoring/MonitoringContext';
import auditeesApi from '../../../Helper/services/api/auditeesApi';
import { MenuComponent } from '../../../../../_metronic/assets/ts/components';

const AuditExternalList = () => {
	const [search, setSearch] = useState<string>('');
	const [submitted, setSubmitted] = useState<number>(0);
	const [timer, setTimer] = useState<any>(null);
	const [page, setPage] = useState<any>([]);
	const [rowsPerPage, setRowsPerPage] = useState<number>(10);
	const [currentPage, setCurrentPage] = useState<number>(1);

	const { setStatusExternal, statusExternal } = useContext(MonitoringContext);

	const getStatusStyles = (statusName: string) => {
		switch (statusName.toUpperCase()) {
			case 'DRAFT':
				return 'dark';
			case 'MENUNGGU PERSETUJUAN':
				return 'warning';
			case 'BELUM DISETUJUI':
				return 'warning';
			case 'DISETUJUI':
				return 'success';
			case 'DITOLAK':
				return 'danger';
			case 'SELESAI':
				return 'success';
			default:
				break;
		}
	};

	const {
		data: auditExternals,
		isLoading: auditExternalsLoading,
		refetch: auditExternalsRefetch,
	} = useQuery(
		['auditExternals', submitted, statusExternal, currentPage, rowsPerPage],
		() => auditExternalApi.getAllAuditExternals(currentPage, rowsPerPage),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				setPage(response.page);
				setRowsPerPage(response.page?.perPage);
			},
		}
	);

	const {
		isLoading: loadingDeleteAuditExternal,
		mutate: deleteAuditExternal,
	} = useMutation((id: string) => auditExternalApi.deleteAuditExternal(id), {
		onSuccess: (response, variables) => {
			if (response.success) {
				Swal.fire(
					'Deleted!',
					'Your audit has been deleted.',
					'success'
				);
				auditExternalsRefetch();
			}
		},
		onError: () => { },
	});

	const columnAuditExternal: TableColumn<AuditExternalDataList>[] = [
		{
			name: 'No. ',
			sortable: false,
			selector: (row: any) => row,
			width: '60px',
			cell: (row: any, rowIndex: number) => {
				return <span>{row.no}</span>;
			},
		},
		{
			name: 'Audit',
			sortable: true,
			selector: (row: AuditExternalDataList) => row.id,
			width: '60%',
			cell: (row: AuditExternalDataList) => {
				return (
					<div className="d-flex flex-column">
						<span className="text-muted">{row.lhaNumber}</span>
						<span className="fs-6 fw-bold">{row.title}</span>
						<span className="text-muted">
							Report : {row.reportDate}
						</span>
					</div>
				);
			},
		},
		{
			name: 'Status',
			sortable: true,
			selector: (row: AuditExternalDataList) => row.statusName,
			width: '20%',
			cell: (row: AuditExternalDataList) => {
				return (
					<div
						className={`badge py-3 px-4 badge-light-${getStatusStyles(
							row.statusName
						)}`}
					>
						{row.statusName}
					</div>
				);
			},
		},
		{
			name: 'Action',
			sortable: false,
			width: '10%',
			cell: (row: AuditExternalDataList) => {
				const isEditable = row?.isEditable;
				const isReview = row?.role === 'reviewer';
				return (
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
								<Link to={`./${row.id}`} className="menu-link">
									{isReview ? 'Review' : 'Open'}
								</Link>
							</div>
							<div
								className={`menu-item ${!isEditable ? 'd-none' : ''}`}
							>
								<Link
									to={`./edit/${row.id}`}
									className="menu-link"
								>
									Edit
								</Link>
							</div>
							<div
								className={`separator my-2 ${!isEditable ? 'd-none' : ''
									}`}
							></div>
							<div
								className={`menu-item ${!isEditable ? 'd-none' : ''
									}`}
							>
								<a
									className="menu-link text-danger text-hover-light "
									data-bs-toggle="modal"
									data-bs-target="#deleteModal"
									onClick={() => {
										Swal.fire({
											title: 'Are you sure?',
											text: "You won't be able to revert this!",
											icon: 'warning',
											showCancelButton: true,
											confirmButtonColor: '#3085d6',
											cancelButtonColor: '#d33',
											confirmButtonText:
												'Yes, delete it!',
										}).then((result) => {
											if (result.isConfirmed) {
												deleteAuditExternal(row.id);
											}
										});
									}}
								>
									Delete
								</a>
							</div>
						</div>
					</>
				);
			},
			// cell: (row: AuditExternalDataList) => {
			// 	if (row?.role === 'reviewer') {
			// 		return (
			// 			<Link
			// 				to={`./${row.id}`}
			// 				onClick={() => setStatusExternal(row?.statusName)}
			// 				className="btn btn-sm btn-icon btn-active-light-primary"
			// 			>
			// 				<i className="fi fi-ss-eye fs-6" />
			// 			</Link>
			// 		);
			// 	} else {
			// 		if (row.isEditable) {
			// 			return (
			// 				<>
			// 					<Link
			// 						to={`./edit/${row.id}`}
			// 						className="btn btn-sm btn-icon btn-active-primary"
			// 					>
			// 						<i className="fi fi-rs-edit fs-6" />
			// 					</Link>
			// 					<button
			// 						className="btn btn-sm btn-icon btn-active-danger"
			// 						onClick={() => {
			// 							Swal.fire({
			// 								title: 'Are you sure?',
			// 								text: "You won't be able to revert this!",
			// 								icon: 'warning',
			// 								showCancelButton: true,
			// 								confirmButtonColor: '#3085d6',
			// 								cancelButtonColor: '#d33',
			// 								confirmButtonText:
			// 									'Yes, delete it!',
			// 							}).then((result) => {
			// 								if (result.isConfirmed) {
			// 									deleteAuditExternal(row.id);
			// 								}
			// 							});
			// 						}}
			// 					>
			// 						<i className="fi fi-ss-trash fs-6" />
			// 					</button>
			// 				</>
			// 			);
			// 		} else {
			// 			return (
			// 				<Link
			// 					to={`./${row.id}`}
			// 					className="btn btn-sm btn-icon btn-active-primary"
			// 				>
			// 					<i className="fi fi-ss-eye fs-6" />
			// 				</Link>
			// 			);
			// 		}
			// 	}
			// },
		},
	];

	// fetch units
	const {
		data: unitAuiditees,
		isLoading: unitAuiditeesLoading,
		refetch: unitAuiditeesRefetch,
	} = useQuery(['unitAuiditees'], () => auditeesApi.getAuditeesComboBox(), {
		refetchOnWindowFocus: false,
		onSuccess: () => { },
	});

	return (
		<View
			units={unitAuiditees?.data}
			data={auditExternals?.data}
			columns={columnAuditExternal}
			isLoading={auditExternalsLoading}
			currentPage={currentPage}
			setCurrentPage={setCurrentPage}
			page={page}
			rowsPerPage={rowsPerPage}
			setRowsPerPage={setRowsPerPage}
		/>
	);
};

export default AuditExternalList;
