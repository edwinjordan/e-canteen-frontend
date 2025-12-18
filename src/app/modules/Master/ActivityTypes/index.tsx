import React, { useState } from 'react';
import { TableColumn } from 'react-data-table-component';
import { useQuery } from 'react-query';
import View from './View';
import auditeTypeApi from '../../Helper/services/api/auditeType';
import activityTypeApi from '../../Helper/services/api/activityType';
import axios from 'axios';
import { getBaseUrl, headersDefault } from '../../Helper/services/utils';
import { alertAfterAction } from '../../Helper/Alert/alertAfterAction';
import { PageTitle } from '../../../../_metronic/layout/core';
import { MenuComponent } from '../../../../_metronic/assets/ts/components';

type Props = {
	pageTitle: string;
	breadCrumb: any;
};

const ActivitiyTypePage = ({ pageTitle, breadCrumb }: Props) => {
	const [search, setSearch] = useState<string>('');
	const [submitted, setSubmitted] = useState<number>(0);
	const [timer, setTimer] = useState<any>(null);
	const [idCriteriaRisk, setidCriteriaRisk] = useState<string>('');
	const [selectedInfo, setSelectedInfo] = useState<any>({});
	const [page, setPage] = useState<any>([]);
	const [rowsPerPage, setRowsPerPage] = useState<number>(10);
	const [currentPage, setCurrentPage] = useState<number>(1);
	const [detailTypeLoading, setDetailTypeLoading] = useState<boolean>(true);
	const newInitialValues: TypeOfActivityType = {
		id: '',
		isaktif: '1',
		name: '',
		kode: '',
		tipe: '0',
		detailTipe: [],
		sort: 0,
	};
	const [initialValues, setInitialValues] = useState<any>(newInitialValues);

	const getSelectedInfo = async (id: string) => {
		setDetailTypeLoading(true);
		await axios({
			method: 'GET',
			url: `${getBaseUrl()}/jenis-kegiatan/${id}`,
			headers: headersDefault,
		}).then((response) => {
			if (response?.data?.success) {
				// set loading page
				setDetailTypeLoading(false);
				// set data values
				setInitialValues(response?.data?.data);
			}
		});
	};

	const columns: TableColumn<TypeOfActivityType>[] = [
		{
			name: 'No',
			sortable: false,
			width: '5%',
			center: true,
			cell: (row, rowIndex: number) => {
				return (
					<span>
						{rowIndex + 1 + (currentPage - 1) * rowsPerPage}
					</span>
				);
			},
		},
		{
			name: 'Type of Activity',
			selector: (row) => row.name,
			sortable: true,
			grow: 2,
			ignoreRowClick: true,
			cell: (row) => (
				<div
					data-tag="allowRowEvents"
					className="d-flex flex-column fw-semibold"
				>
					<span className="text-dark">{row.name}</span>
					<small className="text-muted fs-8">{row.kode}</small>
				</div>
			),
		},
		{
			name: 'Audit Type',
			selector: (row) => row.detailTipe,
			sortable: true,
			grow: 2,
			ignoreRowClick: true,
			cell: (row) => {
				let typeList = '';
				let typeMore = 0;
				const endList = 1;
				row?.detailTipe?.length > 0 &&
					row?.detailTipe.map((detail: any, index: number) => {
						if (row?.detailTipe?.length > 1) {
							if (index <= endList) {
								typeList +=
									index < endList
										? `${detail?.tipeAuditName}, `
										: `${detail?.tipeAuditName}`;
							} else {
								typeMore++;
							}
						} else {
							typeList += `${detail?.tipeAuditName}`;
						}
					});
				return (
					<>
						<div className="fw-semibold text-muted">
							{typeList}{' '}
							{typeMore > 0 ? (
								<>
									and{' '}
									<span className="badge badge-light">
										+{typeMore}
									</span>
								</>
							) : (
								''
							)}
						</div>
					</>
				);
			},
		},
		{
			name: 'Type',
			selector: (row) => row.tipe,
			width: '20%',
			sortable: true,
			cell: (row) => {
				if (Number(row.tipe) === 0) return <span>Internal</span>;
				else return <span>External</span>;
			},
		},
		{
			name: 'Status',
			selector: (row) => row.isaktif,
			width: '20%',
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
								onClick={() => getSelectedInfo(row.id)}
								data-bs-toggle="offcanvas"
								data-bs-target="#addTypeOfAuditee"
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

	const searchHandle = (pencarian: any) => {
		clearTimeout(timer);
		setTimer(
			setTimeout(() => {
				setSearch(pencarian.target.value);
			}, 600)
		);
	};

	const {
		data: activityTypes,
		isLoading: activityTypesLoading,
		refetch: activityTypesRefetch,
	} = useQuery(
		['activityTypes', search, submitted, rowsPerPage, currentPage],
		() =>
			activityTypeApi.getAllActivityType(
				search,
				currentPage,
				rowsPerPage
			),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				setPage(response.page);
				setRowsPerPage(response.page.perPage);
			},
		}
	);

	const {
		data: comboAuditTypes,
		isLoading: comboAuditTypesLoading,
		refetch: comboAuditTypesRefetch,
	} = useQuery(['comboAuditTypes'], () => auditeTypeApi.comboAuditType(), {
		refetchOnWindowFocus: false,
		onSuccess: (response) => {
			// setPage(response.page);
			// setRowsPerPage(response.page.perPage);
		},
	});

	const submitHandler = async (formData: TypeOfActivityType) => {
		const url =
			formData?.id && formData?.id != ''
				? `${getBaseUrl()}/jenis-kegiatan/${formData.id}`
				: `${getBaseUrl()}/jenis-kegiatan/`;

		await axios({
			method: 'POST',
			url,
			headers: headersDefault,
			data: formData,
		})
			.then((res) => {
				alertAfterAction(
					'Activity Types',
					res?.data?.messages,
					res?.data?.success
				);
				if (res?.data?.success) activityTypesRefetch();
			})
			.catch((res) => {
				alertAfterAction('Activity Types', 'Somethings Wrong!', false);
			});
	};

	const deleteHandler = async () => {
		await axios({
			method: 'DELETE',
			url: `${getBaseUrl()}/jenis-kegiatan/${selectedInfo?.id}`,
			headers: headersDefault,
		})
			.then((res) => {
				alertAfterAction(
					'Activity Types',
					res?.data?.messages,
					res?.data?.success
				);
				if (res?.data?.success) activityTypesRefetch();
			})
			.catch(() => {
				alertAfterAction('Audite Type', 'Somethings Wrong!', false);
			});
	};

	return (
		<>
			<PageTitle breadcrumbs={breadCrumb}>{pageTitle}</PageTitle>
			<View
				data={activityTypes?.data}
				column={columns}
				isLoader={activityTypesLoading}
				setSubmited={setSubmitted}
				selected={selectedInfo}
				newInitialValues={newInitialValues}
				setInitialValues={setInitialValues}
				initialValues={initialValues}
				setDetailTypeLoading={setDetailTypeLoading}
				detailTypeLoading={detailTypeLoading}
				refetch={activityTypesRefetch}
				rowsPerPage={rowsPerPage}
				setRowsPerPage={setRowsPerPage}
				page={page}
				setCurrentPage={setCurrentPage}
				currentPage={currentPage}
				searchHandle={searchHandle}
				deleteHandler={deleteHandler}
				submitHandler={submitHandler}
				comboAuditTypes={comboAuditTypes}
			/>
		</>
	);
};

export default ActivitiyTypePage;
