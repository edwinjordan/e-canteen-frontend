import React, { useEffect, useState } from 'react';
import View from './View';
import { Link, useNavigate } from 'react-router-dom';
import { TableColumn } from 'react-data-table-component';
import { useQuery } from 'react-query';
import auditPreparationApi from '../../../Helper/services/api/auditPreparationApi';
import dayjs from 'dayjs';
import { alertAfterAction } from '../../../Helper/Alert/alertAfterAction';
import { MenuComponent } from '../../../../../_metronic/assets/ts/components';
import ModalHistory from '../../../Helper/History/ModalHistory';

const AuditPreparation = () => {
	const yearNow = new Date().getFullYear(); //get Years Now
	const [page, setPage] = useState<any>();
	const [currentPage, setCurrentPage] = useState<number>(1);
	const [rowsPerPage, setRowsPerPage] = useState<number>(10);
	const [selectedRow, setSelectedRow] = useState<any>();
	const [historyRow, setHistoryRow] = useState<any>([]);
	const [docUrl, setDocUrl] = useState<any>();
	const [dataFilter, setDataFilter] = useState({
		year: yearNow,
		status: '',
		title: '',
	});

	const navigateTo = useNavigate();

	const {
		data: tahunPkat,
		isLoading: tahunPkatLoading,
		refetch: tahunPkatRefetch,
	} = useQuery(['tahunPkat'], () => auditPreparationApi.getPKATYear(), {
		refetchOnWindowFocus: false,
		onSuccess: (response) => { },
	});

	const {
		data: allStatus,
		isLoading: allStatusLoading,
		refetch: allStatusRefetch,
	} = useQuery(['allStatus'], () => auditPreparationApi.getAuditStatus(), {
		refetchOnWindowFocus: false,
		onSuccess: (response) => { },
	});

	const {
		data: getAllAuditPreparations,
		isLoading: getAllAuditPreparationsLoading,
		refetch: getAllAuditPreparationsRefetch,
	} = useQuery(
		['getAllAuditPreparations', dataFilter, currentPage, rowsPerPage], //akan refetch apabila state tersebut berubah valuenya
		() =>
			auditPreparationApi.getAllAuditPreparations(
				{
					page: currentPage,
					item: rowsPerPage,
				},
				dataFilter
			),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				setPage(response.page);
				setRowsPerPage(response?.page?.perPage);
			},
		}
	);

	const {
		data: historiesData,
		isLoading: historiesDataLoading,
		refetch: historiesDataRefetch,
	} = useQuery(
		['historiesData', historyRow],
		() => auditPreparationApi.getHistoryAuditPreparation(historyRow?.id),
		{
			refetchOnWindowFocus: false,
			enabled: !!historyRow?.id,
			onSuccess: (response) => { },
			onError: (err) => {
				alertAfterAction(
					'Cant Get History',
					'Somethings get wrong!',
					false
				);
			},
		}
	);

	const columns: TableColumn<AuditPreparationLists>[] = [
		{
			name: 'No.',
			sortable: false,
			selector: (row: AuditPreparationLists) => row.no,
			width: '5%',
			right: true,
			cell: (row: AuditPreparationLists, rowIndex: number) => {
				return <span>{rowIndex + 1}</span>;
			},
		},
		{
			name: 'Audit',
			selector: (row: AuditPreparationLists) => row.judul,
			sortable: true,
			width: '30%',
			cell: (row) => {
				return (
					<div className="d-flex flex-column">
						<span className="d-flex fw-bold">{row.judul}</span>
						<small className="d-flex text-muted fs-8" key={row.id}>
							{row?.auditePath?.map(
								(item: string, index: number) => {
									if (index != row?.auditePath?.length - 1) {
										return (
											<label
												key={`${row.id}-${index}`}
												className="pe-1"
											>{`${item} >`}</label>
										);
									} else {
										return (
											<label
												key={`${row.id}-${index}`}
												className="fw-bold pe-5"
											>{`${item}`}</label>
										);
									}
								}
							)}
						</small>
					</div>
				);
			},
		},
		// {
		// 	name: 'Period',
		// 	selector: (row: AuditPreparationLists) => row.start,
		// 	width: '15%',
		// 	sortable: true,
		// 	// center: true,
		// 	cell: (row) => {
		// 		const year1 = dayjs(row.start).format('YYYY');
		// 		const year2 = dayjs(row.end).format('YYYY');
		// 		const month1 = dayjs(row.start).format('MMM');
		// 		const month2 = dayjs(row.end).format('MMM');
		// 		if (year1 === year2) {
		// 			if (month1 === month2) {
		// 				return (
		// 					<span>
		// 						{`${dayjs(row.start).format('DD')} - ${dayjs(
		// 							row.end
		// 						).format('DD MMM YYYY')}`}
		// 					</span>
		// 				);
		// 			} else {
		// 				return (
		// 					<span>
		// 						{`${dayjs(row.start).format(
		// 							'DD MMM'
		// 						)} - ${dayjs(row.end).format('DD MMM YYYY')}`}
		// 					</span>
		// 				);
		// 			}
		// 		} else {
		// 			return (
		// 				<span>
		// 					{`${dayjs(row.start).format('MMM YYYY')} - ${dayjs(
		// 						row.end
		// 					).format('MMM YYYY')}`}
		// 				</span>
		// 			);
		// 		}
		// 	},
		// },
		{
			name: 'Period & Lead',
			selector: (row: AuditPreparationLists) => row.start,
			width: '15%',
			sortable: true,
			cell: (row) => {
				// const getFirsChar = row?.teamLeadName
				// 	? row.teamLeadName.charAt(0).toLocaleUpperCase()
				// 	: '';
				// return (
				// 	row?.teamLeadName && (
				// 		<div className="d-flex align-items-center">
				// 			<div className="symbol symbol-circle symbol-25px overflow-hidden me-3">
				// 				<a href="#">
				// 					<div className="symbol-label fs-3 bg-light-danger text-danger">
				// 						{getFirsChar}
				// 					</div>
				// 				</a>
				// 			</div>
				// 			<div className="d-flex flex-column fw-semibold">
				// 				<a
				// 					href="#"
				// 					className="text-gray-800 text-hover-primary mb-1"
				// 				>
				// 					{row?.teamLeadName}
				// 				</a>
				// 				{/* <span className='fs-8 text-muted'>melody@altbox.com</span> */}
				// 			</div>
				// 		</div>
				// 	)
				// );
				const year1 = dayjs(row.start).format('YYYY');
				const year2 = dayjs(row.end).format('YYYY');
				const month1 = dayjs(row.start).format('MMM');
				const month2 = dayjs(row.end).format('MMM');
				if (year1 === year2) {
					if (month1 === month2) {
						return (
							<div>
								<p className="m-0 fs-7">
									{`${dayjs(row.start).format(
										'DD'
									)} - ${dayjs(row.end).format(
										'DD MMM YYYY'
									)}`}
								</p>
								<p className="m-0 fs-7">
									Lead :{' '}
									<span className="fw-bold">
										{row?.teamLeadName}
									</span>
								</p>
							</div>
						);
					} else {
						return (
							<div>
								<p className="m-0 fs-7">
									{`${dayjs(row.start).format(
										'DD MMM'
									)} - ${dayjs(row.end).format(
										'DD MMM YYYY'
									)}`}
								</p>
								<p className="m-0 fs-7">
									Lead :{' '}
									<span className="fw-bold">
										{row?.teamLeadName}
									</span>
								</p>
							</div>
						);
					}
				} else {
					return (
						<span>
							{`${dayjs(row.start).format('MMM YYYY')} - ${dayjs(
								row.end
							).format('MMM YYYY')}`}
						</span>
					);
				}
			},
		},
		{
			name: 'Audit Status',
			selector: (row: AuditPreparationLists) => row.status,
			width: '15%',
			sortable: true,
			cell: (row: any) => {
				const StatusLevel = row.status;
				switch (row.status) {
					case '1':
						return (
							<div className="badge py-3 px-4 badge-light-dark text-capitalize">
								{row.statusName}
							</div>
						);
					case '2':
						return (
							<div className="badge py-3 px-4 badge-light-warning text-capitalize">
								{row.statusName}
							</div>
						);
					case '3':
						return (
							<div className="badge py-3 px-4 badge-light-success text-capitalize">
								{row.statusName}
							</div>
						);
					case '4':
						return (
							<div className="badge py-3 px-4 badge-light-info text-capitalize">
								{row.statusName}
							</div>
						);
					default:
						<div className="badge py-3 px-4 badge-light-success text-capitalize">
							-
						</div>;
				}
			},
		},
		{
			name: 'Approval',
			selector: (row: AuditPreparationLists) => row.approvalStatus,
			width: '10%',
			sortable: true,
			cell: (row: AuditPreparationLists) => {
				if (
					row.approvalStatus !== null &&
					parseFloat(row.approvalStatus) !== 0
				) {
					if (
						row.approvalCompletedAt === null ||
						row.approvalCompletedAt === ''
					) {
						if (row.approvalStatus.split('.')[1] === '2') {
							return (
								<div className="badge py-3 px-4 badge-light-danger d-block">
									Ditolak
								</div>
							);
						} else {
							return (
								<div className="badge py-3 px-4 badge-light-warning d-block">
									Menunggu Persetujuan
								</div>
							);
						}
					} else {
						return (
							<div className="badge py-3 px-4 badge-light-success d-block">
								Disetujui
							</div>
						);
					}
				} else {
					return (
						<div className="badge py-3 px-4 badge-light-dark d-block">
							Draft
						</div>
					);
				}
			},
		},
		{
			name: 'Created',
			selector: (row: AuditPreparationLists) => row.createdAt,
			width: '15%',
			center: true,
			sortable: true,
			style: 'text-align: center',
			cell: (row: AuditPreparationLists) => {
				return (
					<div className="text-center">
						<p className="mb-0 fs-7 fw-bold"></p>
						<p className={`mb-0 fs-7`}>
							{row.createdAt
								? dayjs(row.createdAt).format(
									'DD MMM YYYY, HH:MM'
								)
								: '(no date)'}
						</p>
					</div>
				);
			},
		},
		{
			name: 'Action',
			selector: (row: AuditPreparationLists) => row.action,
			width: '10%',
			center: true,
			cell: (row) => {
				if (row?.action) {
					const isEditable = row?.action?.isEditable;
					const isReview = row?.action?.isReview;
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
								className="menu menu-sub menu-sub-dropdown menu-column menu-gray-600 menu-state-bg-primary fw-bold w-250px py-2"
								data-kt-menu="true"
							>
								<div className="menu-item">
									<Link
										to={`./view/${row.id}`}
										className="menu-link"
									>
										{isReview ? 'Review' : 'Open'}
									</Link>
								</div>
								<div
									className={`menu-item ${!isEditable ? 'd-none' : ''
										}`}
								>
									<Link
										to={`./${row.id}`}
										className="menu-link"
									>
										Edit
									</Link>
								</div>
								<div className={`separator my-2`}></div>
								<div className={`menu-item`}>
									<a
										className="menu-link"
										data-bs-toggle="modal"
										data-bs-target="#history"
										onClick={() => {
											setHistoryRow(row);
										}}
									>
										History
									</a>
								</div>
								{/* <div
									className={`menu-item ${!isEditable && !isReview ? '' : 'd-none'
										}`}
								>
									<a
										className="menu-link"
										onClick={() =>
											auditPreparationApi.getDownloadFile(
												row.id,
												'AuditReal'
											)
										}
									>
										Download Assignment Letter
									</a>
								</div>
								<div
									className={`menu-item ${!isEditable && !isReview ? '' : 'd-none'
										}`}
								>
									<a
										className="menu-link"
										onClick={() =>
											auditPreparationApi.getDownloadFile(
												row.id,
												'AUDIT-PREPARE'
											)
										}
									>
										Download Audit Program
									</a>
								</div> */}
							</div>
						</>
					);
				}
			},
		},
	];

	const handlerFilter = (
		yearSelected: number,
		statusSelected: string,
		titleSelected: string
	) => {
		setDataFilter({
			year: yearSelected,
			status: statusSelected,
			title: titleSelected,
		});
	};

	return (
		<>
			<View
				allStatus={allStatus?.data}
				columns={columns}
				data={getAllAuditPreparations?.data}
				handlerFilter={handlerFilter}
				isLoading={getAllAuditPreparationsLoading}
				tahunPkat={tahunPkat?.data}
				yearNow={yearNow}
				initialValues={dataFilter}
				selectedData={selectedRow}
				historiesData={historiesData}
				page={page}
				setCurrentPage={setCurrentPage}
				rowsPerPage={rowsPerPage}
				setRowsPerPage={setRowsPerPage}
			/>
			<ModalHistory
				data={historiesData}
				isLoading={historiesDataLoading}
			/>
		</>
	);
};

export default AuditPreparation;
