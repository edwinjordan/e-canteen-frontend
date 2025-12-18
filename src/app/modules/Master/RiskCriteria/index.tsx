import React, { useEffect, useState } from 'react';
import { TableColumn } from 'react-data-table-component';
import { useQuery } from 'react-query';
import criteriaRiskApi from '../../Helper/services/api/criteriaRiskApi';
import View from './View';
import axios from 'axios';
import {
	getBaseUrl,
	headersDefault,
	headersMultipart,
} from '../../Helper/services/utils';
import { alertAfterAction } from '../../Helper/Alert/alertAfterAction';
import { PageTitle } from '../../../../_metronic/layout/core';
import { MenuComponent } from '../../../../_metronic/assets/ts/components';
import { formRiskCriteria } from './InitValues';

type Props = {
	pageTitle: string;
	breadCrumb: any;
};

const RiskCriteria = ({ pageTitle, breadCrumb }: Props) => {
	const [search, setSearch] = useState<string>('');
	const [submitted, setSubmitted] = useState<number>(0);
	const [timer, setTimer] = useState<any>(null);
	const [idCriteriaRisk, setIdCriteriaRisk] = useState<string>('');
	const [selectedInfo, setSelectedInfo] = useState<any>({});
	const [page, setPage] = useState<any>([]);
	const [rowsPerPage, setRowsPerPage] = useState<number>(10);
	const [currentPage, setCurrentPage] = useState<number>(1);
	const [paramTotal, setParamTotal] = useState<any>([]);
	const [totalWeight, setTotalWeight] = useState<number>(0);
	const [sortValue, setSortValue] = useState<string>('name.asc');
	const [isEdit, setIsEdit] = useState<boolean>(false);

	const {
		data: riskCriteria,
		isLoading: riskCriteriaLoading,
		refetch: riskCriteriaRefetch,
	} = useQuery(
		[
			'riskCriteria',
			submitted,
			rowsPerPage,
			currentPage,
			search,
			sortValue,
		],
		() =>
			criteriaRiskApi.getAllRiskCriteria(
				currentPage,
				rowsPerPage,
				search,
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

	const {
		data: criteria,
		refetch: criteriaRefetch,
		isLoading: loaderCriteria,
	} = useQuery(
		['criteria', idCriteriaRisk],
		() => criteriaRiskApi.getRiskCriteria(idCriteriaRisk),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {},
			enabled: !!idCriteriaRisk,
		}
	);

	const columns: TableColumn<TableRiskCriteriaType>[] = [
		{
			name: 'No',
			sortable: false,
			selector: (row) => row.no,
			width: '60px',
			center: true,
			cell: (row: TableRiskCriteriaType, rowIndex: number) => {
				return (
					<span>
						{rowIndex + 1 + (currentPage - 1) * rowsPerPage}
					</span>
				);
			},
		},
		{
			name: 'Name',
			selector: (row) => row.name,
			width: '60%',
			minWidth: '400px',
			sortable: true,
			sortField: 'name',
			grow: 2,
			ignoreRowClick: true,
			cell: (row) => (
				<span className="fw-semibold" data-tag="allowRowEvents">
					{row.name}
				</span>
			),
		},

		{
			name: 'Status',
			selector: (row) => row.isaktif,
			width: '20%',
			minWidth: '100px',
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
									setIdCriteriaRisk(row.id);
									setTotalWeight(0);
									setIsEdit(true);
								}}
								data-bs-toggle="offcanvas"
								data-bs-target="#editAudite"
								aria-controls="offcanvasExample"
							>
								Edit
							</a>
						</div>
						<div className={`separator my-2`}></div>
						<div className={`menu-item`}>
							<a
								className="menu-link text-danger text-hover-light "
								onClick={() => {
									setSelectedInfo(row);
									setIdCriteriaRisk(row.id);
								}}
								data-bs-toggle="modal"
								data-bs-target="#deleteModal"
							>
								Delete
							</a>
						</div>
					</div>
				</>
			),
		},
	];

	const handleSearch = (e: any) => {
		clearTimeout(timer);
		setTimer(
			setTimeout(() => {
				setSearch(e.target.value);
			}, 600)
		);
	};

	const submitHandler = async (values: any, resetForm: any) => {
		await axios({
			method: 'POST',
			url: `${getBaseUrl()}/kriteria-resiko-grup/${idCriteriaRisk || ''}`,
			headers: headersMultipart,
			data: values,
		}).then((res) => {
			alertAfterAction(
				'Risk Criteria',
				res?.data?.message,
				res?.data?.success
			);
			if (res?.data?.success) {
				riskCriteriaRefetch(); //untuk mentrigger useEffect
				// resetForm({
				// 	values: {
				// 		...formRiskCriteria,
				// 	},
				// });
				document.getElementById('editAudite')?.classList.remove('show');
				document
					.querySelector('.offcanvas-backdrop')
					?.classList.remove('show');
				setIsEdit(false);
				setIdCriteriaRisk('');
			}
		});
	};

	const deleteHandler = async () => {
		await axios({
			method: 'DELETE',
			url: `${getBaseUrl()}/kriteria-resiko-grup/${idCriteriaRisk}`,
			headers: headersDefault,
		})
			.then((res) => {
				alertAfterAction(
					'Risk Criteria',
					res?.data?.message,
					res?.data?.success
				);
				if (res?.data?.success) {
					riskCriteriaRefetch(); //untuk mentrigger useEffect
				}
			})
			.catch(() => {
				alertAfterAction('Risk Criteria', 'Somethings Wrong!', false);
			});
	};

	// Realtime render to calculate total
	useEffect(() => {
		setTotalWeight(0);
		paramTotal?.forEach((item: any) => {
			const total = Number(item.bobot);
			setTotalWeight((prev: number) => prev + total);
		});
	}, [paramTotal, totalWeight]);

	return (
		<>
			<PageTitle breadcrumbs={breadCrumb}>{pageTitle}</PageTitle>
			<View
				dataForm={idCriteriaRisk ? criteria?.data : formRiskCriteria}
				riskCriteriaRefetch={riskCriteriaRefetch}
				setSubmitted={setSubmitted}
				handleSearch={handleSearch}
				columns={columns}
				setTotalWeight={setTotalWeight}
				riskCriteria={riskCriteria?.data}
				riskCriteriaLoading={riskCriteriaLoading}
				selectedInfo={selectedInfo}
				rowsPerPage={rowsPerPage}
				setRowsPerPage={setRowsPerPage}
				setCurrentPage={setCurrentPage}
				currentPage={currentPage}
				page={page}
				handlerDelete={deleteHandler}
				setParamTotal={setParamTotal}
				totalWeight={totalWeight}
				loaderForm={loaderCriteria}
				submitHandler={submitHandler}
				setIdCriteriaRisk={setIdCriteriaRisk}
				setSortValue={setSortValue}
				isEdit={isEdit}
				setIsEdit={setIsEdit}
			/>
		</>
	);
};

export default RiskCriteria;
