import React, { useEffect, useState } from 'react';
import { TableColumn } from 'react-data-table-component';
import { useQuery } from 'react-query';
import positionsApi from '../../Helper/services/api/positionsApi';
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

const PositionsPage = ({ breadCrumb, pageTitle }: Props) => {
	const [search, setSearch] = useState<string>(''); // state for store search input -> input data pencarian
	const [submited, setSubmited] = useState<number>(0); //
	const [timer, setTimer] = useState<any>(null);
	const [idPositions, setidPositions] = useState<string>('');
	const [selectedInfo, setSelectedInfo] = useState<any>({}); //
	const [page, setPage] = useState<any>([]);
	const [rowsPerPage, setRowsPerPage] = useState<number>(10);
	const [currentPage, setCurrentPage] = useState<number>(1);

	const { data: comboPositions, refetch: comboPositionsRefetch } = useQuery(
		['comboPositions', submited],
		() => positionsApi.getPositionsComboBox(),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {},
		}
	);

	// const { data: comboStaffs, refetch: comboStaffsRefetch } = useQuery(
	// 	['comboStaffs', submited],
	// 	() => positionsApi.getStaffs(),
	// 	{
	// 		refetchOnWindowFocus: false,
	// 		onSuccess: (response) => {},
	// 	}
	// );

	const onLoadCombobox = () => {
		comboPositionsRefetch;
	};

	const columns: TableColumn<Positions>[] = [
		// {
		// 	name: 'No',
		// 	sortable: false,
		// 	selector: (row) => row.no,
		// 	width: '5%',
		// 	center: true,
		// 	cell: (row: Positions, rowIndex: number) => {
		// 		return (
		// 			<span>
		// 				{rowIndex + 1 + (currentPage - 1) * rowsPerPage}
		// 			</span>
		// 		);
		// 	},
		// },
		{
			name: 'Positions',
			selector: (row) => row.name,
			sortable: true,
			grow: 2,
			ignoreRowClick: true,
			cell: (row) => {
				// const getFirsChar = row?.kepalaAuditeName
				// 	? row.kepalaAuditeName.charAt(0).toLocaleUpperCase()
				// 	: '';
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
									({row.code})
								</span>
							</div>
							{/* {row?.kepalaAuditeName && (
								<div className="text-muted fs-8">
									<span className="fw-semibold">
										{row?.kepalaAuditeName}
									</span>
								</div>
							)} */}
						</div>
					</>
				);
			},
		},
		// {
		// 	name: 'Parent Name',
		// 	selector: (row) => row.parentName,
		// 	width: '25%',
		// 	sortable: true,
		// 	cell: (row) => {
		// 		if (row.parentName === null)
		// 			return <p className="text-center">-</p>;
		// 		else return row.parentName;
		// 	},
		// },
		{
			name: 'Status',
			selector: (row) => row.active,
			width: '15%',
			sortable: true,
			cell: (row) => {
				if (row.active === '1')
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
									setidPositions(row.id);
								}}
								data-bs-toggle="offcanvas"
								data-bs-target="#editPositions"
								aria-controls="offcanvasExample"
							>
								Edit
							</a>
						</div>
						<div className={`separator my-2`}></div>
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
		data: positions,
		isLoading: positionsLoading,
		refetch: positionsRefetch,
	} = useQuery(
		['', currentPage, rowsPerPage, search, submited],
		() => positionsApi.getlPositionslist(currentPage, rowsPerPage, search),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				setPage(response.page);
				setRowsPerPage(response?.page?.perPage);
			},
		}
	);

	const {
		data: position,
		refetch: positionRefetch,
		isLoading: loaderpositions,
	} = useQuery(
		['positions', idPositions],
		() => positionsApi.getpositions(idPositions),
		{
			refetchOnWindowFocus: false,
			enabled: !!idPositions,
			onSuccess: (response) => {
				setSubmited((prevValue) => prevValue + 1);
			},
		}
	);

	const editpositions: initialValues = position?.data;

	const deleteHandler = async () => {
		await axios({
			method: 'DELETE',
			url: `${getBaseUrl()}/positions/${selectedInfo?.id}`,
			headers: headersDefault,
		})
			.then((res) => {
				alertAfterAction(
					'positions Type',
					res?.data?.message,
					res?.data?.success
				);
				if (res?.data?.success) {
					positionsRefetch(); //untuk mentrigger useEffect
				}
			})
			.catch(() => {
				alertAfterAction('positions Type', 'Somethings Wrong!', false);
			});
	};

	return (
		<>
			<PageTitle breadcrumbs={breadCrumb}>{pageTitle}</PageTitle>
			<View
				idPositions={idPositions}
				setSubmited={setSubmited}
				comboPositions={comboPositions?.data}
				handleSearch={handleSearch}
				columns={columns}
				positions={positions ? positions?.data : position?.data}
				positionsLoading={positionsLoading}
				selectedInfo={selectedInfo}
				page={page}
				rowsPerPage={rowsPerPage}
				setRowsPerPage={setRowsPerPage}
				setCurrentPage={setCurrentPage}
				editpositions={editpositions}
				loaderpositions={loaderpositions}
				// comboStaffs={comboStaffs?.data}
				refetch={positionsRefetch}
				handlerDelete={deleteHandler}
				onLoadCombobox={onLoadCombobox}
			/>
		</>
	);
};

export default PositionsPage;
