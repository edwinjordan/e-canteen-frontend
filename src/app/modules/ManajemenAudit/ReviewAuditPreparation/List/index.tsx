import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { TableColumn } from 'react-data-table-component';
import {
	formatter,
	headersDefault,
	getBaseUrl,
} from '../../../Helper/services/utils';
import dayjs from 'dayjs';
import View from './View';
import { useQuery } from 'react-query';
import auditPreparationApi from '../../../Helper/services/api/auditPreparationApi';
import axios from 'axios';
import { alertAfterAction } from '../../../Helper/Alert/alertAfterAction';
import { MenuComponent } from '../../../../../_metronic/assets/ts/components';
import ModalHistory from '../../../Helper/History/ModalHistory';

const ReviewAuditPreparation = () => {
	const [page, setPage] = useState<any>();
	const [timer, setTimer] = useState<any>(null);
	const [search, setSearch] = useState<string>(''); // state for store search input -> input data pencarian
	const [currentPage, setCurrentPage] = useState<number>(1);
	const [rowsPerPage, setRowsPerPage] = useState<number>(10);
	const [selectedRow, setSelectedRow] = useState<any>([]);
	const [historyRow, setHistoryRow] = useState<any>([]);
	const navigateTo = useNavigate();

	const handleSearch = (pencarian: any) => {
		clearTimeout(timer);
		setTimer(
			setTimeout(() => {
				setSearch(pencarian.target.value);
			}, 600)
		);
	};

	const {
		data: reviewAuditPreparations,
		isLoading: reviewAuditPreparationsLoading,
		refetch: reviewAuditPreparationsRefetch,
	} = useQuery(
		['reviewAuditPreparations', currentPage, rowsPerPage, search],
		() =>
			auditPreparationApi.getAllReviewAuditPreparation(
				currentPage,
				rowsPerPage,
				search
			),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				setPage(response.page);
				setRowsPerPage(response?.page?.perPage);
			},
		}
	);

	const deleteHandler = async (id: string) => {
		await axios({
			method: 'DELETE',
			url: `${getBaseUrl()}// ${id}`,
			headers: headersDefault,
		}).then((res) => {
			if (res?.data?.success) {
				reviewAuditPreparationsRefetch();
				alertAfterAction(
					'Review Audit Preparation',
					res?.data?.message,
					res?.data?.success
				);
			} else {
				alertAfterAction(
					'Review Audit Preparation',
					'Somethings wrong whend deleting data',
					false
				);
			}
		});
	};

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
			onSuccess: (response) => {},
			onError: (err) => {
				alertAfterAction(
					'Cant Get History',
					'Somethings get wrong!',
					false
				);
			},
		}
	);

	const columns: TableColumn<ReviewAuditPreparation>[] = [
		{
			name: 'A/N',
			sortable: false,
			selector: (row: ReviewAuditPreparation) => row.noSt,
			width: '10%',
			cell: (row: ReviewAuditPreparation, rowIndex: number) => {
				if (row.noSt !== null)
					return (
						<span className="fw-semibold text-muted">
							{row.noSt}
						</span>
					);
				else return <span className="fw-semibold text-muted">-</span>;
			},
		},
		{
			name: 'Audit',
			selector: (row: ReviewAuditPreparation) => row.judul,
			sortable: true,
			grow: 2,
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
		{
			name: 'Period',
			selector: (row: ReviewAuditPreparation) => row.start,
			width: '15%',
			sortable: true,
			// center: true,
			cell: (row) => {
				const year1 = dayjs(row.start).format('YYYY');
				const year2 = dayjs(row.end).format('YYYY');
				const month1 = dayjs(row.start).format('MMM');
				const month2 = dayjs(row.end).format('MMM');
				if (year1 === year2) {
					if (month1 === month2) {
						return (
							<span>
								{`${dayjs(row.start).format('DD')} - ${dayjs(
									row.end
								).format('DD MMM YYYY')}`}
							</span>
						);
					} else {
						return (
							<span>
								{`${dayjs(row.start).format(
									'DD MMM'
								)} - ${dayjs(row.end).format('DD MMM YYYY')}`}
							</span>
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
			name: 'Team Lead',
			selector: (row: ReviewAuditPreparation) => row.teamLeadName,
			width: '15%',
			sortable: true,
			cell: (row) => {
				const getFirsChar = row?.teamLeadName
					? row.teamLeadName.charAt(0).toLocaleUpperCase()
					: '';
				return (
					row?.teamLeadName && (
						<div className="d-flex align-items-center">
							<div className="symbol symbol-circle symbol-25px overflow-hidden me-3">
								<a href="#">
									<div className="symbol-label fs-3 bg-light-danger text-danger">
										{getFirsChar}
									</div>
								</a>
							</div>
							<div className="d-flex flex-column fw-semibold">
								<a
									href="#"
									className="text-gray-800 text-hover-primary mb-1"
								>
									{row?.teamLeadName}
								</a>
								{/* <span className='fs-8 text-muted'>melody@altbox.com</span> */}
							</div>
						</div>
					)
				);
			},
		},
		{
			name: 'Status',
			selector: (row: ReviewAuditPreparation) => row.approvalStatus,
			width: '15%',
			sortable: true,
			cell: (row: ReviewAuditPreparation) => {
				if (row.approvalStatus !== null) {
					if (
						row.approvalCompletedAt === null ||
						row.approvalCompletedAt === ''
					) {
						const status = row.approvalStatus.split('.');
						switch (status[1]) {
							case '2':
							return (
								<div className="badge py-3 px-4 badge-light-danger d-block">
									Ditolak
								</div>
							);
							case '1':
							return (
								<div className="badge py-3 px-4 badge-light-success d-block">
									Disetujui
								</div>
							);
							default:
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
			name: 'Action',
			selector: (row: ReviewAuditPreparation) => row.action,
			width: '8%',
			center: true,
			cell: (row) => {
				if (row?.action) {
					const modalId = `-review-audit-prep-${row?.id}`;
					const isEditable = row?.action?.isEditable;
					const isReview = row?.action?.isReview;
					const status = row.approvalStatus.split('.')[1];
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
										to={`./${row.id}`}
										className="menu-link"
									>
										{isReview ? 'Review' : 'Open'}
									</Link>
								</div>
								<div
									className={`menu-item ${
										!isEditable ? 'd-none' : ''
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
								{/* Hide feaures */}
								{/* <div className={`menu-item`}>
									<a
										className="menu-link"
										onClick={() =>
											auditPreparationApi.getDownloadFile(
												row.id,
												'AuditReal'
											)
										}
									>
										Assignment Letter
									</a>
								</div>
								<div
									className={`menu-item ${
										status === '0' ? 'd-none' : ''
									}`} //!isEditable && !isReview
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
										Audit Program
									</a>
								</div> */}
							</div>
						</>
					);
				}
			},
		},
	];

	const {
		data: historyAuditPreparation,
		isLoading: historyAuditPreparationLoading,
		refetch: historyAuditPreparationRefetch,
	} = useQuery(
		['historyAuditPreparation', selectedRow?.id],
		() => auditPreparationApi.getHistoryAuditPreparation(selectedRow?.id),
		{
			refetchOnWindowFocus: false,
			enabled: !!selectedRow?.id,
			retry: false,
			onSuccess: (response) => {},
			onError: (err) => {
				alertAfterAction(
					'Cant Get History',
					'Somethings get wrong!',
					false
				);
			},
		}
	);

	return (
		<>
			<View
				columns={columns}
				dataReviewAuditPreparation={reviewAuditPreparations?.data}
				page={page}
				rowsPerPage={rowsPerPage}
				setRowsPerPage={setRowsPerPage}
				handleSearch={handleSearch}
				currentPage={currentPage}
				setCurrentPage={setCurrentPage}
				isLoading={reviewAuditPreparationsLoading}
				dataHistory={historyAuditPreparation?.data}
				selectedRow={selectedRow}
			/>
			<ModalHistory
				data={historiesData}
				isLoading={historiesDataLoading}
			/>
		</>
	);
};

export default ReviewAuditPreparation;
function elseif(arg0: boolean) {
	throw new Error('Function not implemented.');
}
