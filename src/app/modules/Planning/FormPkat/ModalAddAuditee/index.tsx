import React, { useState } from 'react';
import View from './View';
import { TableColumn } from 'react-data-table-component';
import { usePerencanaan } from '../../PerencanaanContext';
import { useQuery } from 'react-query';
import { IGetListAssessmentsResponse } from './_model';
import assessmentListApi from '../../../Helper/services/api/assessmentListApi';

type Props = {
	values: any;
	setFieldValue: any
};

const Index = ({values, setFieldValue}: Props) => {
	const { auditPlan, setAuditPlan } = usePerencanaan();
	const [timer, setTimer] = useState<any>(null);
	const [search, setSearch] = useState('');
	const tempAuditPlanLocalStorage = JSON.parse(
		localStorage.getItem('idUnit') ?? '[]'
	);

	const onSelectChange = (selectedRows: PlanningAssessementType) => {
		setAuditPlan((prev: PlanningAssessementType[]) => {
			const isExist = prev.find(
				(item: any) => item.auditeId === selectedRows.auditeId
			);

			const checkPrev = values.audit.find(
				(item: any) => item.auditeId === selectedRows.auditeId
			);

			if (!isExist && !checkPrev) {
				localStorage.setItem(
					'idUnit',
					JSON.stringify([...tempAuditPlanLocalStorage, selectedRows])
				);

					const newData = {
						auditeId: selectedRows.auditeId,
						auditeName: selectedRows.auditeName,
						auditPlan: [
							{
								jenisKegiatanId: 'yeefrtie4q2kpseyeeacx91xw5auis58',
								tipeId: '',
								start: '',
								duration: 0,
								end: '',
								judul: '',
								lingkup: '',
								keterangan: '',
								auditeId: selectedRows.auditeId,
								auditor: [
									{
										pegawaiId: '',
										sort: 0,
									},
									{
										pegawaiId: '',
										sort: 1,
									},
								],
								budget: [
									{
										rincian: '',
										keterangan: '',
										biaya: '',
									},
								],
								totalBudget: 0,
								auditTypes: [],
							},
						],
					}

					const dataAudit = [...values.audit]
					dataAudit.splice(dataAudit.length, 0 , newData)
					setFieldValue('audit', dataAudit)
				
				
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
		['PlanningAssessmentLists', search],
		() => assessmentListApi.planningAssessment(search),
		{
			refetchOnWindowFocus: false,
			// onSuccess: (response) => {
			// setFooter(response?.page);
			// setRowPerPage(response?.page?.perPage);
			// },
		}
	);

	//Function to pause typing search until 0.6s befor send to API
	const handleSearch = (pencarian: string) => {
		clearTimeout(timer);
		setTimer(
			setTimeout(() => {
				setSearch(pencarian);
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
					type='button'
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

	return (
		<>
			<View
				column={columns}
				data={PlanningAssessmentLists?.data || []}
				handlerSearch={handleSearch}
				isLoading={PlanningAssessmentListsLoading}
				values={values}
				setFieldValue={setFieldValue}
			/>
		</>
	);
};

export default Index;
