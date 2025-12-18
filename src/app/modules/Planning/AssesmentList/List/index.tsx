import React, { useContext, useState } from 'react';
import { PerencanaanContext } from '../../../../modules/Planning/PerencanaanContext';
import View from './View';
import { useQuery } from 'react-query';
import assessmentListApi from '../../../Helper/services/api/assessmentListApi';
import auditeesApi from '../../../Helper/services/api/auditeesApi';
import { TableColumn } from 'react-data-table-component';
import { useNavigate } from 'react-router-dom';
import { PageLink, PageTitle } from '../../../../../_metronic/layout/core';
import axios from 'axios';
import { getBaseUrl, headersDefault } from '../../../Helper/services/utils';
import { alertAfterAction } from '../../../Helper/Alert/alertAfterAction';
import dayjs from 'dayjs';
import { MenuComponent } from '../../../../../_metronic/assets/ts/components';

type Props = {
	breadCumb: PageLink[];
	pageTitle: string;
};

const RiskAssessment: React.FC<Props> = ({ breadCumb, pageTitle }) => {
	const { unitAudite } = useContext(PerencanaanContext);
	const [page, setPage] = useState<any>();
	const [currentPage, setCurrentPage] = useState<any>(1);
	const [rowsPerPage, setRowsPerPage] = useState<any>(10);
	// const [submitted, setSubmitted] = useState<number>(0);
	const [selectedInfo, setSelectedInfo] = useState<AssementListsType>();

	const navigateTo = useNavigate();

	const { setUnitAudite } = useContext(PerencanaanContext);

	const columns: TableColumn<AssementListsType>[] = [
		{
			name: 'No. ',
			sortable: false,
			selector: (row: AssementListsType) => row.no,
			width: '5%',
			right: true,
			cell: (row: AssementListsType, rowIndex: number) => {
				return <span>{row.no}</span>;
			},
		},
		{
			name: 'Auditee',
			selector: (row: AssementListsType) => row.auditeName,
			width: '30%',
			sortable: true,
			grow: 2,
		},
		{
			name: 'Period',
			selector: (row: AssementListsType) => row.tahun,
			width: '17.5%',
			center: true,
			sortable: true,
		},
		{
			name: 'Last Edited',
			selector: (row: AssementListsType) => row.createdAt,
			width: '17.5%',
			center: true,
			sortable: true,
			cell: (row: AssementListsType) => {
				return (
					<div className="text-center">
						<p className="mb-0 fs-7 fw-bold">by {row.editedName}</p>
						<p className="mb-0 fs-8">
							{dayjs(row.createdAt).format('DD MMM YYYY, HH:MM')}
						</p>
					</div>
				);
			},
		},
		{
			name: 'Risk Score',
			selector: (row: AssementListsType) => row.nilai,
			width: '17.5%',
			center: true,
			sortable: true,
			cell: (row) => {
				return (
					<>
						<div
							className="fw-bold d-flex flex-column"
							style={{ color: row.color }}
						>
							<span className="d-flex justify-content-center">
								{row.nilai}
							</span>
							<span className="d-flex justify-content-center">
								{row.level}
							</span>
						</div>
					</>
				);
			},
		},
		{
			name: 'Action',
			selector: (row: AssementListsType) => row.id,
			width: '10%',
			center: true,
			cell: (row: AssementListsType) => (
				<>
					<button
						type="button"
						className="btn btn-sm"
						data-kt-menu-trigger="click"
						data-kt-menu-placement="bottom-end"
						onClick={() => MenuComponent.reinitialization()}
					>
						<i className="fi fi-rs-menu-dots-vertical fs-6" />
					</button>
					<div
						className="menu menu-sub menu-sub-dropdown menu-column menu-gray-600 menu-state-bg-primary fw-bold w-150px py-2"
						data-kt-menu="true"
					>
						<div className={`menu-item`}>
							<a
								className="menu-link"
								onClick={() => {
									setUnitAudite(row);
									navigateTo('./open' + '/' + row.id || '');
								}}
								aria-controls="offcanvasExample"
							>
								Open
							</a>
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
					</div>
				</>
			),
		},
	];

	const {
		data: unitAuiditees,
		isLoading: unitAuiditeesLoading,
		refetch: unitAuiditeesRefetch,
	} = useQuery(['unitAuiditees'], () => auditeesApi.getAuditeesComboBox(), {
		refetchOnWindowFocus: false,
		onSuccess: () => { },
	});

	const {
		data: assessmentLists,
		isLoading: assessmentListsLoading,
		refetch: assessmentListsRefetch,
	} = useQuery(
		[
			'assessmentLists',
			unitAudite?.unit,
			currentPage,
			rowsPerPage,
			unitAudite?.year,
		],
		() =>
			assessmentListApi.getAssesmentLists(
				unitAudite?.unit || '',
				currentPage,
				rowsPerPage,
				unitAudite?.year
			),
		{
			refetchOnWindowFocus: false,
			retry: false,
			onSuccess: (response) => {
				setPage(response.page);
				setRowsPerPage(response?.page?.perPage);
			},
		}
	);

	const handlerDelete = async () => {
		await axios({
			method: 'DELETE',
			url: `${getBaseUrl()}/resiko-penilaian/${selectedInfo?.id ? selectedInfo?.id : ''
				}`,
			headers: headersDefault,
		}).then((res) => {
			if (res?.data?.success) {
				alertAfterAction(
					'Risk Assessment',
					res.data?.message,
					res.data?.status
				);
				assessmentListsRefetch();
			} else {
				alertAfterAction(
					'Somethings Wrong',
					res.data?.message,
					res.data?.status
				);
			}
		});
	};

	return (
		<>
			<PageTitle breadcrumbs={breadCumb}>{pageTitle}</PageTitle>
			<View
				units={unitAuiditees?.data}
				isFormLoading={unitAuiditeesLoading}
				unitAudite={unitAudite}
				data={assessmentLists}
				page={page}
				currentPage={currentPage}
				rowsPerPage={rowsPerPage}
				setCurrentPage={setCurrentPage}
				setRowsPerPage={setRowsPerPage}
				isLoading={assessmentListsLoading}
				columns={columns}
				selectedDelete={selectedInfo}
				handlerDelete={handlerDelete}
			/>
		</>
	);
};

export default RiskAssessment;
