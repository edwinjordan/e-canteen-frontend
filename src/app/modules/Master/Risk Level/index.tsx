import React, { useEffect, useState } from 'react';
import { TableColumn } from 'react-data-table-component';
import { useQuery } from 'react-query';
import View from './View';
import auditeTypeApi from '../../Helper/services/api/auditeType';
import levelRiskApi from '../../Helper/services/api/levelRiskApi';
import axios from 'axios';
import { getBaseUrl, headersDefault } from '../../Helper/services/utils';
import { headersMultipart } from '../../Planning/CustomHelper';
import { alertAfterAction } from '../../Helper/Alert/alertAfterAction';
import { PageTitle } from '../../../../_metronic/layout/core';
import { MenuComponent } from '../../../../_metronic/assets/ts/components';
import { Link } from 'react-router-dom';

type Props = {
	pageTitle: string;
	breadCrumb: any;
};

const Index = ({ breadCrumb, pageTitle }: Props) => {
	const [search, setSearch] = useState<string>('');
	const [submitted, setSubmitted] = useState<number>(0);
	const [timer, setTimer] = useState<any>(null);
	const [dataRiskLevel, setDataRiskLevel] = useState<LevelRiskGroupType>();
	const [selectedInfo, setSelectedInfo] = useState<any>({});
	const [page, setPage] = useState<any>([]);
	const [rowsPerPage, setRowsPerPage] = useState<number>(10);
	const [currentPage, setCurrentPage] = useState<number>(1);
	const defaultInitialValues = {
		name: '',
		isaktif: 0,
		levelResiko: [
			{
				id: '',
				name: '',
				awal: '',
				akhir: '',
				rentangAudit: '',
				color: '#000000',
			},
		],
	};
	const [newInitialValues, setNewInitialValues] =
		useState<any>(defaultInitialValues);

	const handleSearch = (pencarian: any) => {
		clearTimeout(timer);
		setTimer(
			setTimeout(() => {
				setSearch(pencarian.target.value);
			}, 600)
		);
	};

	const {
		data: levelRisks,
		isLoading: levelRisksLoading,
		refetch: levelRisksRefetch,
	} = useQuery(
		['typeOfAuditees', search, submitted, rowsPerPage],
		() => levelRiskApi.getAllLevelRiskApi(search, currentPage, rowsPerPage),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				setPage(response.page);
				setRowsPerPage(response.page?.perPage || 0);
			},
		}
	);

	const getRiskLevel = async (id: string) => {
		await axios({
			method: 'GET',
			url: `${getBaseUrl()}/level-resiko-grup/${id}`,
			headers: headersDefault,
		}).then((res) => {
			// setDataRiskLevel(res.data.data);
			if (res?.data?.success) {
				setNewInitialValues(res?.data?.data);
			}
		});
	};

	const columns: TableColumn<LevelResikoGropShowAll>[] = [
		{
			name: 'No',
			sortable: false,
			width: '5%',
			center: true,
			cell: (row: LevelResikoGropShowAll, rowIndex: number) => {
				return (
					<span>
						{rowIndex + 1 + (currentPage - 1) * rowsPerPage}
					</span>
				);
			},
		},
		{
			name: 'Name',
			selector: (row: LevelResikoGropShowAll) => row.name,
			sortable: true,
			grow: 2,
			ignoreRowClick: true,
			cell: (row) => {
				return (
					<span className="fw-semibold" data-tag="allowRowEvents">
						{row.name}
					</span>
				);
			},
		},

		{
			name: 'Status',
			selector: (row: LevelResikoGropShowAll) => row.isaktif,
			width: '15%',
			minWidth: '100px',
			sortable: true,
			cell: (row) => {
				if (Number(row.isaktif) === 1)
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
			selector: (row: LevelResikoGropShowAll) => row.id,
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
									setSelectedInfo(row);
									getRiskLevel(row.id);
								}}
								data-bs-toggle="offcanvas"
								data-bs-target="#addRiskLevelGroup"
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

	const submitHandler = async (data: any, endpoint: string) => {
		// const formData = new FormData();
		// for (let index = 0; index < data.length; index++) {
		// 	formData.append(`data[${index}][pegawaiId]`, data[index].pegawaiId);
		// 	formData.append(`data[${index}][sort]`, data[index].sort);
		// }
		await axios({
			method: 'POST',
			url: `${getBaseUrl()}/${endpoint}/`,
			headers: headersDefault,
			data,
		})
			.then((res) => {
				alertAfterAction(
					'Risk Level',
					res?.data?.message,
					res?.data?.success
				);
				if (res?.data?.success) {
					levelRisksRefetch();
				}
			})
			.catch(() => {
				alertAfterAction('Risk Level', 'Somethings Wrong', false);
			});
	};

	const updateHandler = async (data: any, id: string) => {
		const formData = new FormData();
		formData.append(`name`, data.name);
		formData.append(`isaktif`, data.isaktif);
		for (let index = 0; index < data?.levelResiko?.length; index++) {
			// const idLevel =
			// 	typeof data?.levelResiko[index]?.id != 'undefined'
			// 		? data?.levelResiko[index]?.id
			// 		: '';
			// formData.append(`levelResiko[${index}][id]`, idLevel);
			formData.append(
				`levelResiko[${index}][grupId]`,
				data?.levelResiko[index]?.grupId
			);
			formData.append(
				`levelResiko[${index}][id]`,
				data?.levelResiko[index]?.id
			);

			formData.append(
				`levelResiko[${index}][name]`,
				data?.levelResiko[index]?.name
			);
			formData.append(
				`levelResiko[${index}][awal]`,
				data?.levelResiko[index]?.awal
			);
			formData.append(
				`levelResiko[${index}][akhir]`,
				data?.levelResiko[index]?.akhir
			);
			formData.append(
				`levelResiko[${index}][rentangAudit]`,
				data?.levelResiko[index]?.rentangAudit
			);
			formData.append(
				`levelResiko[${index}][color]`,
				data?.levelResiko[index]?.color
			);
		}

		await axios({
			method: 'POST',
			url: `${getBaseUrl()}/level-resiko-grup/${id}`,
			headers: headersMultipart,
			data: formData,
		})
			.then((res) => {
				alertAfterAction(
					'Audite Type',
					res?.data?.message,
					res?.data?.success
				);
				if (res?.data?.success) {
					levelRisksRefetch();
				}
			})
			.catch(() => {
				alertAfterAction('Audite Type', 'Something Wrong!', false);
			});
	};

	const deleteHandler = async () => {
		await axios({
			method: 'DELETE',
			url: `${getBaseUrl()}/level-resiko-grup/${selectedInfo?.id}`,
			headers: headersDefault,
		})
			.then((res) => {
				if (res?.data?.success) {
					levelRisksRefetch();
					alertAfterAction(
						'Risk Level',
						res?.data?.message,
						res?.data?.success
					);
				} else {
					alertAfterAction(
						'Risk Level',
						res?.data?.message,
						res?.data?.success
					);
				}
			})
			.catch(() => {
				alertAfterAction('Risk Level', 'Somethings Wrong!', false);
			});
	};

	return (
		<>
			<PageTitle breadcrumbs={breadCrumb}>{pageTitle}</PageTitle>
			<View
				data={levelRisks?.data}
				column={columns}
				isLoader={levelRisksLoading}
				setSubmited={setSubmitted}
				selected={selectedInfo}
				defaultInitialValues={defaultInitialValues}
				setNewInitialValues={setNewInitialValues}
				newInitialValues={newInitialValues}
				refetch={levelRisksRefetch}
				rowsPerPage={rowsPerPage}
				setRowsPerPage={setRowsPerPage}
				setCurrentPage={setCurrentPage}
				currentPage={currentPage}
				page={page}
				submitHandler={submitHandler}
				initialData={dataRiskLevel}
				updateHandler={updateHandler}
				deleteHandler={deleteHandler}
				searchHandler={handleSearch}
			/>
		</>
	);
};

export default Index;
