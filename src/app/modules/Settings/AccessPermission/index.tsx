import React, { useEffect, useRef, useState } from 'react';
import { TableColumn } from 'react-data-table-component';
import { useQuery } from 'react-query';
import View from './View';
import accessPermissionApi from '../../Helper/services/api/accessPermissionApi';
import axios from 'axios';
import { getBaseUrl, headersDefault } from '../../Helper/services/utils';
import { alertAfterAction } from '../../Helper/Alert/alertAfterAction';
import { useAuth } from '../../auth';
import { MenuComponent } from '../../../../_metronic/assets/ts/components';

const Index = () => {
	const { currentUser } = useAuth();
	const menusName = 'Access Permission';
	const closeCanvas = useRef();
	const [search, setSearch] = useState<string>('');
	const [submitted, setSubmitted] = useState<number>(0);
	const [timer, setTimer] = useState<any>(null);
	const [selectedInfo, setSelectedInfo] = useState<any>({});
	const [page, setPage] = useState<any>([]);
	const [rowsPerPage, setRowsPerPage] = useState<number>(10);
	const [currentPage, setCurrentPage] = useState<number>(1);
	const [checked, setChecked] = useState([]);
	const [expanded, setExpanded] = useState([]);
	const [newInitialValues, setInitialValue] = useState<any>({});
	const customStyles = {
		headRow: {
			style: {
				fontSize: '14px',
				fontWeight: '700',
			},
		},
		rows: {
			style: {
				outline: '1px solid #eee',
			},
		},
	};

	const columns: TableColumn<AccessPermissionType>[] = [
		{
			name: 'No',
			sortable: false,
			width: '5%',
			center: true,
			cell: (row: AccessPermissionType, rowIndex: number) => {
				return (
					<span>
						{rowIndex + 1 + (currentPage - 1) * rowsPerPage}
					</span>
				);
			},
		},
		{
			name: 'Group',
			selector: (row: AccessPermissionType) => row.name,
			minWidth: '400px',
			sortable: true,
			grow: 2,
			ignoreRowClick: true,
			cell: (row) => {
				return (
					<div className="d-flex flex-column gap-1 py-2">
						<span data-tag="allowRowEvents" className="fw-bold">
							{row.name}
						</span>
						<span data-tag="allowRowEvents" className="text-muted">
							{row.code}
						</span>
					</div>
				);
			},
		},
		{
			name: 'Action',
			width: '15%',
			sortable: false,
			grow: 2,
			cell: (row) => (
				<>
					<button
						className="btn btn-icon"
						type="button"
						aria-expanded="false"
						data-kt-menu-trigger="click"
						data-kt-menu-placement="bottom-end"
						onClick={() => MenuComponent.reinitialization()}
					>
						<i className="bi bi-three-dots"></i>
					</button>
					<div
						className="menu menu-sub menu-sub-dropdown menu-column menu-gray-600 menu-state-bg-primary fw-bold w-150px py-2"
						data-kt-menu="true"
					>
						<div className="menu-item">
							<a
								href="#formAccessPermission"
								className="menu-link"
								onClick={() => setSelectedInfo(row)}
								data-bs-toggle="offcanvas"
								data-bs-target="#formAccessPermission"
								aria-controls="offcanvasExample"
							>
								Edit
							</a>
						</div>
						<div
							className={`separator my-2 ${row.code == 'admin' ? 'd-none' : ''
								}`}
						/>
						<div className="menu-item">
							<a
								className={`menu-link text-danger text-hover-light ${row.code == 'admin' ? 'd-none' : ''
									}`}
								data-bs-toggle="modal"
								data-bs-target="#deleteModal"
								onClick={() => {
									setSelectedInfo(row);
								}}
							>
								Delete
							</a>
						</div>
					</div>
				</>
			),
		},
	];

	const handleSearch = (pencarian?: any) => {
		clearTimeout(timer);
		setTimer(
			setTimeout(() => {
				setSearch(pencarian.target.value);
			}, 600)
		);
	};

	const {
		data: accessPermissionList,
		isLoading: accessPermissionLoading,
		refetch: accessPermissionRefecth,
	} = useQuery(
		['accessPermission', submitted, currentPage, rowsPerPage, search],
		() =>
			accessPermissionApi.getAllAccessPermissions(
				currentPage,
				rowsPerPage,
				search
			),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				setPage(response?.page);
				setRowsPerPage(response?.page?.perPage);
			},
		}
	);

	const {
		data: listMenu,
		isLoading: listMenuLoading,
		refetch: listMenuRefecth,
	} = useQuery(
		['accessListMenu'],
		() => accessPermissionApi.getAllMenuTree(''),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => { },
		}
	);

	const {
		data: editData,
		isLoading: editDataLoading,
		refetch: editDataRefecth,
	} = useQuery(
		['editDataMenu', selectedInfo?.id],
		() => accessPermissionApi.getAllMenuTree(selectedInfo?.id),
		{
			refetchOnWindowFocus: false,
			enabled: !!selectedInfo.id,
			onSuccess: (response) => {
				setInitialValue(response.data);
			},
		}
	);

	const onAdd = () => {
		setInitialValue({
			id: '',
			code: '',
			name: '',
			lists: [],
		});
	};

	const submitHandler = async (dataForm: any, resetForm: any) => {
		await axios({
			url: `${getBaseUrl()}/role/${dataForm?.id ? dataForm?.id : ''}`,
			headers: headersDefault,
			method: 'POST',
			data: dataForm,
		})
			.then((res) => {
				alertAfterAction(menusName, res.data.message, res.data.success);
				if (res?.data?.success) {
					if (!dataForm?.id) {
						resetForm();
					} else if (
						currentUser?.data?.RoleId === res?.data?.data?.id
					) {
						window.location.reload();
					}
					accessPermissionRefecth();
				}
			})
			.catch(() => {
				alertAfterAction(menusName, 'Somethings Wrong!', false);
			});
	};

	const handlerDelete = async () => {
		await axios({
			method: 'DELETE',
			url: `${getBaseUrl()}/role/${selectedInfo?.id}`,
			headers: headersDefault,
		})
			.then((res) => {
				alertAfterAction(menusName, res.data.message, res.data.success);
				if (res?.data?.success) {
					//untuk mentrigger useEffect
					accessPermissionRefecth();
				}
			})
			.catch(() => {
				alertAfterAction(menusName, 'Somethings Wrong!', false);
			});
	};

	const selectingParent = (data: any) => {
		if (data.length !== 0) {
			data?.map((nodeChild: any, indexChild: number) => {
				return nodeChild.selected === true;
			});
		}
	};

	const toSnake = (str: string) => {
		return str
			? str
				?.toLocaleLowerCase()
				?.match(
					/[A-Z]{2,}(?=[A-Z][a-z]+[0-9]*|\b)|[A-Z]?[a-z]+[0-9]*|[A-Z]|[0-9]+/g
				)
				?.map((x) => x.toLowerCase())
				?.join('_')
			: '';
	};

	return (
		<View
			// search datatable
			handleSearch={handleSearch}
			// start datatable
			data={accessPermissionList?.data}
			column={columns}
			customStyles={customStyles}
			// end datatable
			isLoader={accessPermissionLoading}
			setSubmited={setSubmitted}
			selected={selectedInfo}
			onAdd={onAdd}
			newInitialValues={newInitialValues}
			refetch={accessPermissionRefecth}
			rowsPerPage={rowsPerPage}
			setRowsPerPage={setRowsPerPage}
			setCurrentPage={setCurrentPage}
			currentPage={currentPage}
			page={page}
			submitHandler={submitHandler}
			handlerDelete={handlerDelete}
			selectingParent={selectingParent}
			// set tree prop
			checked={checked}
			setChecked={setChecked}
			expanded={expanded}
			setExpanded={setExpanded}
			loadMenuList={listMenu?.data}
			// close canvas triggre
			closeCanvas={closeCanvas}
			toSnake={toSnake}
		/>
	);
};

export default Index;
