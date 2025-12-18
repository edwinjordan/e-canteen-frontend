import React, { useState } from 'react';
import { TableColumn } from 'react-data-table-component';
import { useQuery } from 'react-query';
import auditeesApi from '../../Helper/services/api/auditeesApi';
import View from './View';
import { initialValues } from './InitValues';
import axios from 'axios';
import { getBaseUrl, headersDefault } from '../../Helper/services/utils';
import { alertAfterAction } from '../../Helper/Alert/alertAfterAction';
import { PageTitle } from '../../../../_metronic/layout/core';
import { MenuComponent } from '../../../../_metronic/assets/ts/components';

type Props = {
	pageTitle: string;
	breadCrumb: any;
};

const AuditeesPage = ({ breadCrumb, pageTitle }: Props) => {
	const [search, setSearch] = useState<string>(''); // state for store search input -> input data pencarian
	const [submited, setSubmited] = useState<number>(0); //
	const [timer, setTimer] = useState<any>(null);
	const [idAudite, setIdAudite] = useState<string>('');
	const [selectedInfo, setSelectedInfo] = useState<any>({}); //
	const [page, setPage] = useState<any>([]);
	const [rowsPerPage, setRowsPerPage] = useState<number>(10);
	const [currentPage, setCurrentPage] = useState<number>(1);
	const [sortValue, setSortValue] = useState<string>('name.asc');

	const { data: comboAuditees, refetch: comboAuditeesRefetch } = useQuery(
		['comboAuditees', submited],
		() => auditeesApi.getAuditeesComboBox(),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => { },
		}
	);

	const { data: comboStaffs, refetch: comboStaffsRefetch } = useQuery(
		['comboStaffs', submited],
		() => auditeesApi.getStaffs(),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => { },
		}
	);

	const onLoadCombobox = () => {
		comboStaffsRefetch();
		comboAuditeesRefetch();
	};

	const columns: TableColumn<AuditeesType>[] = [
		{
			name: 'No',
			sortable: false,
			selector: (row) => row.no,
			width: '5%',
			center: true,
			cell: (row: AuditeesType, rowIndex: number) => {
				return (
					<span>
						{rowIndex + 1 + (currentPage - 1) * rowsPerPage}
					</span>
				);
			},
		},
		{
			name: 'Auditee',
			selector: (row) => row.name,
			sortable: true,
			sortField: 'name',
			grow: 2,
			ignoreRowClick: true,
			cell: (row) => {
				const getFirsChar = row?.kepalaAuditeName
					? row.kepalaAuditeName.charAt(0).toLocaleUpperCase()
					: '';
				return (
					<>
						<div className="d-flex flex-column">
							<div className="d-flex flex-row gap-2">
								<span
									className="d-flex fw-bold"
									data-tag="allowRowEvents"
								>
									{row.name}
								</span>
								<span className="d-flex fw-semibold text-muted">
									({row.kode})
								</span>
							</div>
							{row?.kepalaAuditeName && (
								<div className="text-muted fs-8">
									<span className="fw-semibold">
										{row?.kepalaAuditeName}
									</span>
								</div>
							)}
						</div>
					</>
				);
			},
		},
		{
			name: 'Parent Name',
			selector: (row) => row.parentName,
			width: '25%',
			sortable: true,
			sortField: 'parentName',
			cell: (row) => {
				if (row.parentName === null)
					return <p className="text-center">-</p>;
				else return row.parentName;
			},
		},
		{
			name: 'Status',
			selector: (row) => row.isaktif,
			width: '15%',
			sortable: true,
			sortField: 'isaktif',
			cell: (row) => {
				if (row.isaktif === '1')
					return (
						<span className="badge py-3 px-4 badge-light-success">
							Active
						</span>
					);
				else
					return (
						<span className="badge py-3 px-4 badge-light-danger">
							Inactive
						</span>
					);
			},
		},
		{
			name: 'Action',
			selector: (row) => row.id,
			width: '15%',
			sortable: false,
			grow: 2,
			cell: (row) => (
				<>
					{/* <div className="dropdown">
						<button
							className="btn btn-icon"
							type="button"
							data-bs-toggle="dropdown"
							aria-expanded="false"
						>
							<i className="bi bi-three-dots"></i>
						</button>
						<ul className="dropdown-menu">
							<li>
								<a
									href="#editAudite"
									className="dropdown-item "
									onClick={() => setIdAudite(row.id)}
									data-bs-toggle="offcanvas"
									data-bs-target="#editAudite"
									aria-controls="offcanvasExample"
								>
									Edit
								</a>
							</li>
							<div className="dropdown-divider"></div>
							<button
								className="dropdown-item text-danger"
								type="button"
								data-bs-toggle="modal"
								data-bs-target="#deleteModal"
								onClick={() => setSelectedInfo(row)}
							>
								Delete
							</button>
						</ul>
					</div> */}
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
						<div className={`menu-item`}>
							<a
								className="menu-link"
								onClick={() => {
									setIdAudite(row.id);
								}}
								data-bs-toggle="offcanvas"
								data-bs-target="#editAudite"
								aria-controls="offcanvasExample"
							>
								Edit
							</a>
						</div>
						<div className={`separator my-2`} />
						<div className={`menu-item`}>
							<a
								className="menu-link text-danger text-hover-light "
								data-bs-toggle="modal"
								data-bs-target="#deleteModal"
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
		data: auditees,
		isLoading: auditeesLoading,
		refetch: auditeesRefetch,
	} = useQuery(
		['auditees', currentPage, rowsPerPage, search, submited, sortValue],
		() =>
			auditeesApi.getAuditeeslist(
				currentPage,
				rowsPerPage,
				search,
				sortValue
			),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				setPage(response.page);
				setRowsPerPage(response?.page?.perPage);
				setCurrentPage(response?.page?.currentPage);
			},
		}
	);

	const {
		data: audite,
		refetch: auditeRefetch,
		isLoading: loaderAudite,
	} = useQuery(['audite', idAudite], () => auditeesApi.getAudite(idAudite), {
		refetchOnWindowFocus: false,
		enabled: !!idAudite,
		onSuccess: (response) => {
			setSubmited((prevValue) => prevValue + 1);
		},
	});

	const editAudite: initialValues = audite?.data;

	const deleteHandler = async () => {
		await axios({
			method: 'DELETE',
			url: `${getBaseUrl()}/audite/${selectedInfo?.id}`,
			headers: headersDefault,
		})
			.then((res) => {
				alertAfterAction(
					'Audite Type',
					res?.data?.messages,
					res?.data?.success
				);
				if (res?.data?.success) {
					auditeesRefetch(); //untuk mentrigger useEffect
				}
			})
			.catch(() => {
				alertAfterAction('Audite Type', 'Somethings Wrong!', false);
			});
	};

	return (
		<>
			<PageTitle breadcrumbs={breadCrumb}>{pageTitle}</PageTitle>
			<View
				idAudite={idAudite}
				setSubmited={setSubmited}
				comboAuditees={comboAuditees?.data}
				handleSearch={handleSearch}
				columns={columns}
				auditees={auditees?.data}
				auditeesLoading={auditeesLoading}
				selectedInfo={selectedInfo}
				page={page}
				rowsPerPage={rowsPerPage}
				setRowsPerPage={setRowsPerPage}
				setCurrentPage={setCurrentPage}
				editAudite={editAudite}
				loaderAudite={loaderAudite}
				comboStaffs={comboStaffs?.data}
				refetch={auditeesRefetch}
				handlerDelete={deleteHandler}
				onLoadCombobox={onLoadCombobox}
				sortValue={sortValue}
				setSortValue={setSortValue}
			/>
		</>
	);
};

export default AuditeesPage;
