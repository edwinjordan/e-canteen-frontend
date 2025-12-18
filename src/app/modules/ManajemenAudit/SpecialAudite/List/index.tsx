import React, { useState } from 'react';
import View from './View';
import { useMutation, useQuery } from 'react-query';
import auditKhususApi from '../../../Helper/services/api/auditKhususApi';
import { Link, useParams } from 'react-router-dom';
import dayjs from 'dayjs';
import { TableColumn } from 'react-data-table-component';
import { alertAfterAction } from '../../../Helper/Alert/alertAfterAction';
import axios from 'axios';
import { getBaseUrl, headersDefault } from '../../../Helper/services/utils';
import { KTSVG } from '../../../../../_metronic/helpers';
import { MenuComponent } from '../../../../../_metronic/assets/ts/components';
import auditeesApi from '../../../Helper/services/api/auditeesApi';

type Props = {
	pageTitle?: string;
};

const AuditKhusus: React.FC<Props> = ({ pageTitle }) => {
	const [page, setPage] = useState<any>([]);
	const [timer, setTimer] = useState<any>(null);
	const [rowsPerPage, setRowsPerPage] = useState<number>(10);
	const [currentPage, setCurrentPage] = useState<number>(1);
	const [search, setSearch] = useState<string>('');
	const [selected, setSelected] = useState<any>();
	const [sortValue, setSortValue] = useState<string>('judul.asc');
	const { id, totalBudget } = useParams();

	const customStyles = {
		headCells: {
			style: {
				fontSize: '14px',
				fontWeight: '600',
			},
		},
	};

	const columns: TableColumn<SpecialAudite>[] = [
		{
			name: 'No.',
			sortable: false,
			selector: (row: SpecialAudite) => row.no,
			width: '5%',
			center: true,
			cell: (row: SpecialAudite, rowIndex: number) => {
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
			selector: (row: SpecialAudite) => row.judul,
			sortable: true,
			sortField: 'judul',
			width: '40%',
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
		// 	selector: (row: SpecialAudite) => row.start,
		// 	width: '15%',
		// 	sortable: true,
		// 	sortField: 'start',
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
		// {
		// 	name: 'Team Lead',
		// 	selector: (row: SpecialAudite) => row.teamLeadName,
		// 	width: '15%',
		// 	sortable: true,
		// 	sortField: 'teamLeadName',
		// 	cell: (row) => {
		// 		const getFirsChar = row?.teamLeadName
		// 			? row.teamLeadName.charAt(0).toLocaleUpperCase()
		// 			: '';
		// 		return row?.teamLeadName ? (
		// 			<div className="d-flex align-items-center">
		// 				<div className="symbol symbol-circle symbol-25px overflow-hidden me-3">
		// 					<a href="#">
		// 						<div className="symbol-label fs-3 bg-light-danger text-danger">
		// 							{getFirsChar}
		// 						</div>
		// 					</a>
		// 				</div>
		// 				<div className="d-flex flex-column fw-semibold">
		// 					<a
		// 						href="#"
		// 						className="text-gray-800 text-hover-primary mb-1"
		// 					>
		// 						{row?.teamLeadName}
		// 					</a>
		// 					{/* <span className='fs-8 text-muted'>melody@altbox.com</span> */}
		// 				</div>
		// 			</div>
		// 		) : (
		// 			<div className="text-center w-100">-</div>
		// 		);
		// 	},
		// },
		{
			name: 'Period & Lead',
			selector: (row: SpecialAudite) => row.teamLeadName,
			width: '15%',
			sortable: true,
			cell: (row) => {
				const getFirsChar = row?.teamLeadName
					? row.teamLeadName.charAt(0).toLocaleUpperCase()
					: '';
				const year1 = dayjs(row.start).format('YYYY');
				const year2 = dayjs(row.end).format('YYYY');
				const month1 = dayjs(row.start).format('MMM');
				const month2 = dayjs(row.end).format('MMM');
				return (
					row?.teamLeadName && (
						<div className="d-flex align-items-center">
							{/* <div className="symbol symbol-circle symbol-25px overflow-hidden me-3">
								<a href="#">
									<div className="symbol-label fs-3 bg-light-danger text-danger">
										{getFirsChar}
									</div>
								</a>
							</div> */}
							<div className="d-flex flex-column fw-semibold">
								<span>
									{' '}
									{`${dayjs(row.start).format(
										'DD'
									)} - ${dayjs(row.end).format(
										'DD MMM YYYY'
									)}`}
								</span>
								<a
									href="#"
									className="text-gray-800 text-hover-primary mb-1"
								>
									Lead: {row?.teamLeadName}
								</a>
								{/* <span className='fs-8 text-muted'>melody@altbox.com</span> */}
							</div>
						</div>
					)
				);
			},
		},
		// {
		// 	name: 'Budget',
		// 	selector: (row) => row.budget,
		// 	width: '10%',
		// 	sortable: true,
		// 	sortField: 'statusName',
		// 	cell: (row) => {
		// 		const formattedBudget = Number(row.budget).toLocaleString(
		// 			'id-ID'
		// 		);
		// 		return <div>Rp{formattedBudget}</div>;
		// 	},
		// },
		{
			name: 'Status',
			selector: (row: SpecialAudite) => row.statusName,
			width: '15%',
			sortable: true,
			sortField: 'statusName',
			center: true,
			cell: (row) => {
				const colorStatus = (statusName: string): string => {
					switch (statusName) {
						case 'Disetujui':
							return 'success';
						case 'Menunggu Persetujuan':
							return 'warning';
						case 'Ditolak':
							return 'danger';
						case 'Draft':
							return 'dark';
						case 'Belum Disetujui':
							return 'warning';
						default:
							return 'success';
					}
				};

				return (
					<div
						className={`badge py-3 px-4 badge-light-${colorStatus(
							row.statusName
						)} d-block`}
					>
						{row.statusName}
					</div>
				);
			},
		},
		{
			name: 'Created',
			selector: (row: SpecialAudite) => row.pegawaiName,
			width: '15%',
			sortable: true,
			sortField: 'statusName',
			cell: (row) => {
				return (
					<div className="text-center">
						<p className="mb-0 fs-7 fw-bold">
							by {row.pegawaiName}
						</p>
						<p
							className={`mb-0 fs-8 ${!row.createdAt && 'opacity-50'
								}`}
						>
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
			selector: (row: SpecialAudite) => row.statusName,
			width: '10%',
			center: true,
			cell: (row: any) => {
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
							className="menu menu-sub menu-sub-dropdown menu-column menu-gray-600 menu-state-bg-primary fw-bold w-150px py-2"
							data-kt-menu="true"
						>
							<div className="menu-item">
								<Link to={`./${row.id}`} className="menu-link">
									{isReview ? 'Review' : 'Open'}
								</Link>
							</div>
							<div
								className={`menu-item ${!isEditable ? 'd-none' : ''
									}`}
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
									onClick={() => setSelected(row)}
								>
									Delete
								</a>
							</div>
						</div>
					</>
				);
			},
		},
	];

	//Function to pause typing search until 0.6s befor send to API
	const handleSearch = (pencarian: string) => {
		clearTimeout(timer);
		setTimer(
			setTimeout(() => {
				setSearch(pencarian);
			}, 600)
		);
	};

	//Fetch All Program Template
	const {
		data: specials,
		isLoading: specialsLoader,
		refetch: specialsRefetch,
	} = useQuery(
		['specials', search, rowsPerPage, sortValue, currentPage],
		() =>
			auditKhususApi.getAllSpecialAuditees(
				currentPage,
				search,
				rowsPerPage,
				sortValue
			),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				setPage(response?.page);
				setRowsPerPage(response?.page?.perPage);
				setCurrentPage(response?.page?.currentPage);
			},
		}
	);

	const deleteHandler = async () => {
		await axios({
			method: 'DELETE',
			url: `${getBaseUrl()}/audit-khusus/${selected?.id}`,
			headers: headersDefault,
		}).then((res) => {
			if (res?.data?.success) {
				specialsRefetch();
				alertAfterAction(
					'Special Audite',
					res?.data?.message,
					res?.data?.success
				);
			} else {
				alertAfterAction(
					'Special Audite',
					res?.data?.message,
					res?.data?.success
				);
			}
		});
	};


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
			columns={columns}
			currentPage={currentPage}
			customStyles={customStyles}
			data={specials?.data}
			handleSearch={handleSearch}
			isLoading={specialsLoader}
			page={specials?.page}
			rowsPerPage={rowsPerPage}
			selected={selected}
			setCurrentPage={setCurrentPage}
			setRowsPerPage={setRowsPerPage}
			handlerDelete={deleteHandler}
			setSortValue={setSortValue}
		/>
	);
};

export { AuditKhusus };
