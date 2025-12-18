import React, { useState } from 'react';
import { TableColumn } from 'react-data-table-component';
import { useQuery } from 'react-query';
import View from './View';
import employeesApi from '../../Helper/services/api/employeesApi';
import auditeesApi from '../../Helper/services/api/auditeesApi';
import positionsApi from '../../Helper/services/api/positionsApi';
import axios from 'axios';
import { getBaseUrl, headersDefault } from '../../Helper/services/utils';
import { alertAfterAction } from '../../Helper/Alert/alertAfterAction';
import { PageTitle } from '../../../../_metronic/layout/core';
import { MenuComponent } from '../../../../_metronic/assets/ts/components';
import accessPermissionApi from '../../Helper/services/api/accessPermissionApi';

type Props = {
	pageTitle: string;
	breadCrumb: any;
};

const Index = ({ breadCrumb, pageTitle }: Props) => {
	const [search, setSearch] = useState<string>('');
	const [submitted, setSubmitted] = useState<number>(0);
	const [timer, setTimer] = useState<any>(null);
	const [selectedInfo, setSelectedInfo] = useState<any>({});
	const [page, setPage] = useState<any>([]);
	const [lastpage, setLastPage] = useState<any>([]);
	const [total, setTotal] = useState<any>([]);
	const [rowsPerPage, setRowsPerPage] = useState<number>(10);
	const [currentPage, setCurrentPage] = useState<number>(1);
	const [sortValue, setSortValue] = useState<string>('name.asc');
	const [idEmployee, setIdEmployee] = useState<string>('');
	const [employee, setEmployee] = useState<any>({
		name: '',
		jk: '',
		telp: '',
		isaktif: 0,
		isauditor: 0,
		username: '',
		password: '',
		auditeId: '',
	});

	const handleSearch = (pencarian: any) => {
		clearTimeout(timer);
		setTimer(
			setTimeout(() => {
				setSearch(pencarian.target.value);
			}, 600)
		);
	};

	const {
		data: getAllEmployees,
		isLoading: getAllEmployeesLoading,
		refetch: getAllEmployeesRefetch,
	} = useQuery(
		[
			'getAllEmployees',
			submitted,
			currentPage,
			search,
			rowsPerPage,
			sortValue,
		],
		() =>
			employeesApi.getAllEmployees(
				currentPage,
				rowsPerPage,
				search,
				sortValue
			),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				setPage(response?.page);
				setTotal(response?.page.total);
				setLastPage(response?.page.lastPage);
				setRowsPerPage(response?.page.perPage);
				setCurrentPage(response?.page?.currentPage);
			},
		}
	);

	const {
		data: getEmployee,
		isLoading: getEmployeeLoading,
		refetch: getEmployeeRefetch,
	} = useQuery(
		['getEmployee', idEmployee],
		() => employeesApi.getEmployee(idEmployee),
		{
			enabled: !!idEmployee,
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				setEmployee({
					id: response?.data?.id,
					photo: response?.data?.photo,
					name: response?.data?.name,
					jk: response?.data?.jk,
					telp: response?.data?.telp,
					isaktif: Number(response?.data?.isaktif) ? true : false,
					isauditor: Number(response?.data?.isauditor) ? true : false,
					username: response?.data?.user
						? response?.data?.user?.username
						: '',
					roleId: response?.data?.user
						? response?.data?.user?.roleId
						: '',
					password: '',
					auditeId: response?.data?.auditeId,
					positionsId: response?.data?.positionsId,
				});
			},
		}
	);

	const { data: comboAuditees } = useQuery(
		['comboAuditees', submitted],
		() => auditeesApi.getAuditeesComboBox(),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {},
		}
	);
	const { data: comboPositions } = useQuery(
		['comboPositions', submitted],
		() => positionsApi.getPositionsComboBox(),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {},
		}
	);

	const { data: comboRoles } = useQuery(
		['comboRoles', submitted],
		() => {
			return accessPermissionApi.getAllAccessPermissions(
				null,
				null,
				null,
				1
			);
		},
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {},
		}
	);

	const newInitialValues: any = {
		name: '',
		jk: 'L',
		telp: '',
		isaktif: 0,
		isauditor: 0,
		auditeId: '',
		positionsId: '',
		username: '',
		password: '',
		roleId: '',
	};
	const columns: TableColumn<EmployeesType>[] = [
		{
			name: 'No',
			sortable: false,
			selector: (row: EmployeesType) => `${row.no}.`,
			width: '5%',
		},
		{
			name: 'Staff Name',
			sortField: 'name',
			selector: (row: EmployeesType) => row.name,
			cell: (row) => (
				<div className="d-flex flex-column">
					<span className="text-dark fw-semibold">{row.name}</span>
					<span className="text-muted fw-semibold">{row.telp}</span>
				</div>
			),
			sortable: true,
			grow: 2,
		},
		{
			name: 'Positions',
			sortField: 'Positions',
			selector: (row: EmployeesType) => row.positionsName,
			cell: (row) => (!row.positionsName ? '-' : row.positionsName),
		},
		{
			name: 'Auditee/Unit',
			sortField: 'auditeName',
			selector: (row: EmployeesType) => row.auditeName,
			cell: (row) => (!row.auditeName ? '-' : row.auditeName),
		},
		{
			name: 'Gender',
			sortField: 'jk',
			selector: (row: EmployeesType) => row.jk,
			cell: (row) => <>{row.jk == 'L' ? 'Male' : 'Female'}</>,
			sortable: true,
			width: '15%',
		},
		{
			name: 'Status',
			sortField: 'isaktif',
			selector: (row: EmployeesType) => row.isaktif,
			cell: (row) => (
				<div
					className={`badge py-3 px-4 badge-light-${
						Number(row.isaktif) === 1 ? 'success' : 'danger'
					} fw-bolder`}
				>{`${Number(row.isaktif) === 1 ? 'Active' : 'Inactive'}`}</div>
			),
			sortable: true,
			width: '15%',
		},
		{
			name: 'Action',
			ignoreRowClick: true,
			allowOverflow: true,
			width: '15%',
			cell: (row) => (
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
						<div className={`menu-item`}>
							<a
								className="menu-link"
								onClick={() => {
									setIdEmployee(row.id);
									setSelectedInfo(row);
								}}
								data-bs-toggle="offcanvas"
								data-bs-target="#editEmployee"
								aria-controls="offcanvasExample"
							>
								Edit
							</a>
						</div>
						<div className={`separator my-2`}></div>
						<div className={`menu-item`}>
							<a
								className="menu-link text-danger text-hover-light "
								onClick={(e) => setSelectedInfo(row)}
								data-bs-toggle="modal"
								data-bs-target="#deleteModal"
							>
								Delete
							</a>
						</div>
					</div>
				</>
			),
			// selector: false
		},
	];

	const deleteHandler = async () => {
		await axios({
			method: 'DELETE',
			url: `${getBaseUrl()}/pegawai/${selectedInfo?.id}`,
			headers: headersDefault,
		})
			.then((res) => {
				if (res?.data?.success) {
					getAllEmployeesRefetch(); //untuk mentrigger useEffect
					alertAfterAction(
						'Employees',
						res?.data?.message,
						res?.data?.success
					);
				} else {
					alertAfterAction(
						'Employees',
						res?.data?.message,
						res?.data?.success
					);
				}
			})
			.catch(() => {
				alertAfterAction('Employees', 'Somethings Wrong!', false);
			});
	};

	return (
		<>
			<PageTitle breadcrumbs={breadCrumb}>{pageTitle}</PageTitle>
			<View
				data={getAllEmployees?.data}
				columns={columns}
				isLoader={getAllEmployeesLoading}
				setSubmited={setSubmitted}
				selected={selectedInfo}
				newInitialValues={newInitialValues}
				refetch={getAllEmployeesRefetch}
				rowsPerPage={rowsPerPage}
				setRowsPerPage={setRowsPerPage}
				setCurrentPage={setCurrentPage}
				page={page}
				currentPage={currentPage}
				lastPage={lastpage}
				total={total}
				setSearch={setSearch}
				comboAuditees={comboAuditees?.data}
				comboPositions={comboPositions?.data}
				comboRoles={comboRoles?.data}
				setSortValue={setSortValue}
				dataEmployee={employee}
				isLoadingEmployee={getEmployeeLoading}
				handlerDelete={deleteHandler}
				selectPegawai={getEmployee?.data}
			/>
		</>
	);
};

export default Index;
