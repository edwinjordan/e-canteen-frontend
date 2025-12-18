import React, { useState, useContext } from 'react';
import { TableColumn } from 'react-data-table-component';
import { Link, useNavigate } from 'react-router-dom';
import { toAbsoluteUrl } from '../../../../../_metronic/helpers';
import View from './View';
import { useAuth } from '../../../auth';
import lhaApi from '../../../Helper/services/api/lhaApi';
import { useMutation, useQuery } from 'react-query';
import { getFormattedDate } from '../../../Helper/services/utils';
import { ImplementationContext } from '../../ImplementationContext';
import { MenuComponent } from '../../../../../_metronic/assets/ts/components';
import ModalHistory from '../../../Helper/History/ModalHistory';
import { alertAfterAction } from '../../../Helper/Alert/alertAfterAction';

const LhaPage = () => {
	const [search, setSearch] = useState<string>(''); // state for store search input -> input data pencarian
	const [timer, setTimer] = useState<any>(null);
	const [page, setPage] = useState<any>({});
	const [docId, setDocId] = useState('');
	const [id, setId] = useState('');
	const [rowsPerPage, setRowsPerPage] = useState<number>(10);
	const [currentPage, setCurrentPage] = useState<number>(1);
	const { currentUser } = useAuth();
	const isChiefAudite = currentUser?.data?.Pegawai?.pegawai_kepala_audite_id
		? true
		: false;

	const navigateTo = useNavigate();

	//Function to pause typing search until 0.6s befor send to API
	const handleSearch = (pencarian: any) => {
		clearTimeout(timer);
		setTimer(
			setTimeout(() => {
				setSearch(pencarian.target.value);
			}, 600)
		);
	};

	const {
		data: lhaLists,
		isLoading: lhaListsLoading,
		refetch: lhaListsRefetch,
	} = useQuery(
		['lhaList', currentPage, rowsPerPage, search],
		() => lhaApi.getLhaList(currentPage, rowsPerPage, search),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				setPage(response.page);
				setRowsPerPage(response?.page?.perPage);
			},
		}
	);

	const {
		data: lhaTemplateDoc,
		isLoading: lhaTemplateDocLoading,
		refetch: lhaTemplateDocRefetch,
	} = useQuery(['lhaTemplateDoc', id], () => lhaApi.getLhaTemplateDoc(id), {
		refetchOnWindowFocus: false,
		enabled: !!id,
		onSuccess: (response) => {
			if (response.succes) {
				setDocId(response.data.document);
			}
		},
	});

	const {
		data: historyLha,
		isLoading: historyLhaLoading,
		refetch: historyLhaRefetch,
	} = useQuery(['historyLha'], () => lhaApi.getHistory(id || ''), {
		refetchOnWindowFocus: false,
		enabled: !!id,
		onSuccess: (res) => { },
	});

	const { isLoading: loadingDownloadDocument, mutate: downloadDocument } =
		useMutation((lha: LhaList) => lhaApi.downloadDocs(lha.auditId, docId), {
			onSuccess: (response) => {
				if (!(response instanceof Blob)) return;

				const blob = new Blob([response], { type: 'application/pdf' });
				const link = document.createElement('a');
				link.href = window.URL.createObjectURL(blob);
				link.download = `Final Report.pdf`;
				link.click();
				window.URL.revokeObjectURL(link.href);
			},
			onError: (error: any) => {
				const errorMessage =
					error.response?.data?.message || 'An error occurred';
				alertAfterAction('Error', errorMessage, false, true);
			},
		});

	const downloadDocumentHandler = (values: LhaList) => {
		downloadDocument(values);
	};

	const { setIsApprovalLha } = useContext(ImplementationContext);

	const columns: TableColumn<LhaList>[] = [
		{
			name: 'No',
			sortable: false,
			selector: (row: LhaList) => row.auditId,
			width: '5%',
			right: true,
			cell: (row: LhaList, rowIndex: number) => {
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
			name: 'Audit',
			sortable: true,
			selector: (row: LhaList) => row.auditJudul,
			width: '43%',
			cell: (row: LhaList) => {
				return (
					<div className="py-3">
						<small className="d-block">
							{row.auditLhaNo || '-'}
						</small>
						<span className="fw-bold d-block">
							{row.auditJudul}
						</span>
						<span className="text-muted">
							Period:{' '}
							{getFormattedDate(row.auditStart, { noTime: true })}{' '}
							s/d{' '}
							{getFormattedDate(row.auditEnd, { noTime: true })}
						</span>
					</div>
				);
			},
		},
		{
			name: 'Team Lead',
			sortable: true,
			selector: (row: LhaList) => row.auditTeamLeadName,
			width: '15%',
			cell: (row: LhaList) => {
				return (
					<div>
						<img
							src={toAbsoluteUrl('media/avatars/150-3.jpg')}
							alt=""
							className="rounded-pill w-25px me-3 text-dark"
						/>
						<span>{row.auditTeamLeadName}</span>
					</div>
				);
			},
		},
		{
			name: 'Approval Status',
			sortable: true,
			selector: (row: LhaList) => row.auditLhaStatus,
			width: '15%',
			cell: (row: LhaList) => {
				if (row.auditLhaApprovalStatus) {
					const status = row.auditLhaApprovalStatus.split('.');
					const sort = row.auditLhaStatus

					if (status[1] === '1' && sort === '3') {
						return (
							<div
								className="badge badge-light-success py-3 px-4"
								style={{ textTransform: 'capitalize' }}
							>
								Disetujui
							</div>
						);
					} else if (status[1] === '1' && sort !== '3') {
						return (
							<div
								className="badge badge-light-warning py-3 px-4"
								style={{ textTransform: 'capitalize' }}
							>
								Menunggu Persetujuan
							</div>
						);
					} else if (status[1] === '2') {
						return (
							<div
								className="badge badge-light-danger py-3 px-4"
								style={{ textTransform: 'capitalize' }}
							>
								Ditolak
							</div>
						);
					}
				}
			},
		},
		{
			name: 'Audit Status',
			sortable: true,
			selector: (row: LhaList) => row.auditLhaStatus,
			width: '12%',
			cell: (row: LhaList) => {
				switch (row.auditLhaStatus) {
					case '1':
						return (
							<div
								className="badge badge-light-warning py-3 px-4"
								style={{ textTransform: 'capitalize' }}
							>
								Berlangsung
							</div>
						);
					case '2':
						return (
							<div
								className="badge badge-light-dark py-3 px-4"
								style={{ textTransform: 'capitalize' }}
							>
								Disiapkan
							</div>
						);
					case '3':
						return (
							<div
								className="badge badge-light-success py-3 px-4"
								style={{ textTransform: 'capitalize' }}
							>
								Selesai
							</div>
						);
					default:
						return (
							<span className="badge badge-light-info py-3 px-4">
								Ditutup
							</span>
						);
				}
			},
		},
		{
			name: 'Action',
			sortable: false,
			selector: (row: LhaList) => row.auditStatus,
			width: '10%',
			center: true,
			cell: (row: LhaList) => {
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
							<i
								className="fi fi-rs-menu-dots"
								style={{ width: '14px' }}
							/>
						</button>
						{row.auditLhaStatus === '1' && (
							<div
								className="menu menu-sub menu-sub-dropdown menu-column menu-gray-600 menu-state-bg-primary fw-bold w-150px py-2"
								data-kt-menu="true"
							>
								<div
									className={`menu-item ${isEditable ? 'd-none' : ''
										}`}
								>
									<Link
										type="button"
										to={`./${row.auditId}`}
										className="menu-link"
									>
										{isReview ? 'Review' : 'Open'}
									</Link>
								</div>
								<div
									className={`menu-item ${isEditable ? '' : 'd-none'
										}`}
								>
									<Link
										type="button"
										to={`./edit/${row.auditId}`}
										className="menu-link"
									>
										Edit
									</Link>
								</div>
							</div>
						)}
						{row.auditLhaStatus === '2' && (
							<div
								className="menu menu-sub menu-sub-dropdown menu-column menu-gray-600 menu-state-bg-primary fw-bold w-150px py-2"
								data-kt-menu="true"
							>
								<div className="menu-item">
									<Link
										type="button"
										to={`./${row.auditId}`}
										className="menu-link"
									>
										{isReview ? 'Review' : 'Open'}
									</Link>
								</div>
							</div>
						)}
						{row.auditLhaStatus === '3' && (
							<div
								className="menu menu-sub menu-sub-dropdown menu-column menu-gray-600 menu-state-bg-primary fw-bold w-150px py-2"
								data-kt-menu="true"
							>
								<div className="menu-item">
									<Link
										type="button"
										to={`./${row.auditId}`}
										className="menu-link"
									>
										{isReview ? 'Review' : 'Open'}
									</Link>
								</div>
								<div className="menu-item">
									<li
										className="menu-link"
										data-bs-toggle="modal"
										data-bs-target="#history"
										onClick={() => {
											setId(row.auditId);
										}}
									>
										History
									</li>
								</div>
								{/* Download Button Hide for now */}
								{/* <div className="menu-item">
									<li
										className="menu-link"
										onClick={() => {
											setId(row.auditId);
											downloadDocumentHandler(row);
										}}
									>
										Download
									</li>
								</div> */}
							</div>
						)}
						<ModalHistory
							data={historyLha}
							isLoading={historyLhaLoading}
						/>
					</>
				);
			},
		},
	];

	return (
		<View
			handleSearch={handleSearch}
			columns={columns}
			tableDatas={lhaLists?.data}
			isChiefAudite={isChiefAudite}
			page={page}
			rowsPerPage={rowsPerPage}
			setRowsPerPage={setRowsPerPage}
			currentPage={currentPage}
			setCurrentPage={setCurrentPage}
		/>
	);
};

export default LhaPage;
