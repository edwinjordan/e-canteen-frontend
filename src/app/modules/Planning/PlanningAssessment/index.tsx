import React, { useState, useEffect, useCallback } from 'react';
import View from './View';
import { TableColumn } from 'react-data-table-component';
import { usePerencanaan } from '../PerencanaanContext';
import assessmentListApi from '../../Helper/services/api/assessmentListApi';
import { useQuery } from 'react-query';
import { PageTitle, PageLink } from '../../../../_metronic/layout/core';
import { IGetListAssessmentsResponse } from './_model';
import {
	getIdUnitLocalStorage,
	getNewPKATLocalStorage,
	getInitialValueNewPKAT,
	removeIdUnitLocalStorage,
	removeNewPKATLocalStorage,
} from './_helper';
import axios from 'axios';
import {
	getBaseUrl,
	headersDefault,
	headersMultipart,
} from '../../Helper/services/utils';
import { useNavigate } from 'react-router-dom';
import { alertAfterAction } from '../../Helper/Alert/alertAfterAction';

type Props = {
	pageTitle: string;
	breadcrumb: PageLink[] | undefined;
};

const AssessmentPage = ({ breadcrumb, pageTitle }: Props) => {
	const { auditPlan, setAuditPlan } = usePerencanaan();
	const [timer, setTimer] = useState<any>(null);
	const [search, setSearch] = useState('');
	const [period, setPeriod] = useState<any>();
	const [loadingCheck, setLoadingCheck] = useState<boolean>(false);
	const tempAuditPlanLocalStorage = JSON.parse(
		localStorage.getItem('idUnit') ?? '[]'
	);
	const navigate = useNavigate();
	const BASE_URL = getBaseUrl();

	const onSelectChange = (selectedRows: PlanningAssessementType) => {
		setAuditPlan((prev: PlanningAssessementType[]) => {
			// check if selectedRows.idUnit already exist in auditPlan
			const isExist = prev.find(
				(item: any) => item.id === selectedRows.id
			);

			if (!isExist) {
				localStorage.setItem(
					'idUnit',
					JSON.stringify([...tempAuditPlanLocalStorage, selectedRows])
				);
				return [...prev, selectedRows]; // if not select same audit plan
			} else {
				return prev; // if select same audit plan
			}
		});
	};

	const {
		data: PlanningAssessmentLists,
		isLoading: PlanningAssessmentListsLoading,
	} = useQuery<IGetListAssessmentsResponse>(
		['PlanningAssessmentLists', search, period],
		() => assessmentListApi.planningAssessment(search, period),
		{
			refetchOnWindowFocus: false,
			// onSuccess: (response) => {
			// setFooter(response?.page);
			// setRowPerPage(response?.page?.perPage);
			// },
		}
	);

	const handleCheckSameAudit = async () => {
		const data = auditPlan.map((data: any) => ({
			id: data.auditeId,
			tahun: data.tahun,
		}));
		try {
			setLoadingCheck(true);
			await axios({
				method: 'POST',
				url: `${BASE_URL}/pkat/check`,
				headers: headersDefault,
				data,
			});
			navigate('/planning/pkat/add');
		} catch (error) {
			setLoadingCheck(false);
			alertAfterAction(
				'Add New Audit Plan',
				'Plan in selected period is already exist. You can only have one plan in one period.',
				false
			);
		}
	};

	//Function to pause typing search until 0.6s befor send to API
	const handleSearch = (pencarian: string) => {
		clearTimeout(timer);
		setTimer(
			setTimeout(() => {
				setSearch(pencarian);
			}, 600)
		);
	};

	//Function to pause typing search until 0.6s befor send to API
	const handlePeriodFilter = (period?: number) => {
		clearTimeout(timer);
		setTimer(
			setTimeout(() => {
				setPeriod(period);
			}, 600)
		);
	};

	const columns: TableColumn<PlanningAssessementType>[] = [
		{
			name: 'Auditee',
			selector: (row: PlanningAssessementType) => row.auditeName,
			width: '30%',
			sortable: true,
			grow: 2,
			cell: (row: PlanningAssessementType) => {
				return (
					<>
						<div className="d-flex flex-column">
							<span className="text-muted fs-8">
								{row.auditePath?.map(
									(item: string, key: React.Key) =>
										item && (
											<label
												key={key}
											>{`${item} >`}</label>
										)
								)}
							</span>
							<span className="fw-semibold">
								{row.auditeName}
							</span>
						</div>
					</>
				);
			},
		},
		{
			name: 'Period',
			selector: (row: PlanningAssessementType) => row.tahun,
			width: '13%',
			center: true,
			sortable: true,
		},
		{
			name: 'Risk Score',
			selector: (row: PlanningAssessementType) => row.nilai,
			width: '13%',
			center: true,
			sortable: true,
			cell: (row: PlanningAssessementType) => {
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
			name: 'Previous Audit',
			selector: (row: PlanningAssessementType) => row.auditeAuditLast,
			width: '13%',
			center: true,
			sortable: true,
			style: 'text-align: center',
			cell: (row: PlanningAssessementType) => {
				return (
					<span className="fw-semibold">
						{row.auditeAuditLast ? row.auditeAuditLast : '-'}
					</span>
				);
			},
		},
		{
			name: 'Current Audit',
			selector: (row: PlanningAssessementType) => row.auditeAuditNow,
			width: '16%',
			center: true,
			sortable: true,
			style: 'text-align: center',
			cell: (row: PlanningAssessementType) => {
				return row.auditeAuditNow ? (
					<span className="fw-semibold">{row.auditeAuditNow}</span>
				) : (
					'-'
				);
			},
		},
		{
			name: '',
			width: '10%',
			center: true,
			cell: (row: PlanningAssessementType) => (
				<button
					className="btn btn-sm btn-icon btn-bg-light btn-active-color-primary rounded-circle"
					style={{ aspectRatio: '1 / 1' }}
					title="Choose Auditee"
					onClick={() => onSelectChange(row)}
				>
					<i className="fa fa-arrow-right fw-bold"></i>
				</button>
			),
		},
	];

	const handlePageAfterRendered = useCallback(() => {
		const auditPlanLocalStorage = getIdUnitLocalStorage();
		if (auditPlanLocalStorage !== null && auditPlanLocalStorage !== '[]') {
			const idUnit = JSON.parse(auditPlanLocalStorage);
			const newPkat = getNewPKATLocalStorage();
			if (newPkat !== null && newPkat !== '[]') {
				const newPkatParsed = JSON.parse(newPkat);
				const initialValues = getInitialValueNewPKAT(idUnit);
				if (
					JSON.stringify(initialValues) ===
					JSON.stringify(newPkatParsed)
				) {
					removeIdUnitLocalStorage();
					removeNewPKATLocalStorage();
					setAuditPlan([]);
				} else {
					setAuditPlan(idUnit);
				}
			} else {
				removeIdUnitLocalStorage();
				removeNewPKATLocalStorage();
				setAuditPlan([]);
			}
		} else {
			setAuditPlan([]);
			removeNewPKATLocalStorage();
			removeIdUnitLocalStorage();
		}
	}, []);

	useEffect(() => {
		handlePageAfterRendered();
	}, []);

	return (
		<>
			<PageTitle breadcrumbs={breadcrumb}>{pageTitle}</PageTitle>
			<View
				column={columns}
				data={PlanningAssessmentLists?.data || []}
				handlerSearch={handleSearch}
				period={period}
				handlePeriodFilter={handlePeriodFilter}
				isLoading={PlanningAssessmentListsLoading}
				handleCheckSameAudit={handleCheckSameAudit}
				loadingCheck={loadingCheck}
			/>
		</>
	);
};

export default AssessmentPage;
