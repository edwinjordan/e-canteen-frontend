import React, { useEffect, useState } from 'react';
import { PageLink, PageTitle } from '../../../../../_metronic/layout/core';
import { usePerencanaan } from '../../PerencanaanContext';
import View from './View';
import { useQuery } from 'react-query';
import auditeesApi from '../../../Helper/services/api/auditeesApi';
import riskAssessmentApi from '../../../Helper/services/api/riskAssessmentApi';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import {
	getBaseUrl,
	getCurrentYear,
	headersDefault,
} from '../../../Helper/services/utils';
import { alertAfterAction } from '../../../Helper/Alert/alertAfterAction';

type Props = {
	breadCumb: PageLink[];
	pageTitle: string;
};

const FormAssessmentLists: React.FC<Props> = ({ breadCumb, pageTitle }) => {
	const { unitAudite } = usePerencanaan();
	const { auditeId } = useParams();
	const navigateTo = useNavigate();
	// const paramsMode = useParams();
	const [nilai, setNilai] = useState<any>([]);
	const [labels, setLabels] = useState<any>([]);
	const [labelActive, setLabelActive] = useState<any>([]);
	const [dropdownRiskCriteria, setDropdownRiskCriteria] = useState<any>({});
	const [totalRisk, setTotalRisk] = useState<number>(0);
	const [formValues, setFormValues] = useState<RiskAssessmentForm>({
		id: '',
		tahun: getCurrentYear().toString(),
		auditeId: '',
		kriteriaResikoGrupId: '',
		levelResikoGrupId: '',
		detail: [],
		nilai: 0,
	});

	const [filter, setFilter] = useState<any>({
		auditeId: auditeId || '',
		tahun: unitAudite?.tahun || getCurrentYear().toString(),
	});

	const years = [
		{ value: 2017, label: 2017 },
		{ value: 2018, label: 2018 },
		{ value: 2019, label: 2019 },
		{ value: 2020, label: 2020 },
		{ value: 2021, label: 2021 },
		{ value: 2022, label: 2022 },
		{ value: 2023, label: 2023 },
		{ value: 2024, label: 2024 },
		{ value: 2025, label: 2025 },
	];

	// const [years, setYears] = useState<number[]>([2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025]);

	const {
		data: optionAuditees,
		isLoading: optionAuditeesLoading,
		refetch: optionAuditeesRefetch,
	} = useQuery(['optionAuditees'], () => auditeesApi.getAuditeesComboBox(), {
		refetchOnWindowFocus: false,
	});

	const {
		data: levelCriteriaActive,
		isLoading: levelCriteriaActiveLoading,
		refetch: levelCriteriaAciveRefetch,
	} = useQuery(
		['levelCriteriaActive'],
		() => riskAssessmentApi.getLevelResikoActive(),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				setLabelActive(response?.data[0]?.levelResiko);
			},
		}
	);

	const {
		data: optionCriterias,
		isLoading: optionCriteriasLoading,
		refetch: optionCriteriasRefetch,
	} = useQuery(
		['optionCriterias'],
		() => riskAssessmentApi.getCriteriaOption(),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				setDropdownRiskCriteria(response?.data);
			},
		}
	);

	const {
		data: levelCriteria,
		isLoading: levelCriteriaLoading,
		refetch: levelCriteriaRefetch,
	} = useQuery(
		['levelCriteria', formValues.levelResikoGrupId],
		() =>
			riskAssessmentApi.getLevelResiko(
				formValues.levelResikoGrupId ? formValues.levelResikoGrupId : ''
			),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				setLabels(response?.data?.levelResiko);
			},
			enabled: !!formValues.levelResikoGrupId,
		}
	);

	const { isLoading: getFieldRiskLoading, data: getFieldRisk } = useQuery(
		['getFieldRisk', filter.auditeId, filter.tahun],
		() =>
			riskAssessmentApi.getRiskAssessment(filter.tahun, filter.auditeId),
		{
			refetchOnWindowFocus: false,
			onSuccess: (res) => {
				// setFormValues({
				// 	id: res?.data?.id || '',
				// 	tahun: filter?.tahun,
				// 	auditeId: filter?.auditeId,
				// 	kriteriaResikoGrupId: res?.data?.kriteriaResikoGrupId,
				// 	levelResikoGrupId: res?.data?.levelResikoGrupId,
				// 	detail: res?.data?.detail,
				// 	nilai: res?.data?.nilai,
				// });
			},
			enabled: !!filter.auditeId && !!filter.tahun,
		}
	);

	const handleCreateRiskAssessment = async (values: RiskAssessmentForm) => {
		if (values.id) {
			const formData = new FormData();
			formData.append('auditeId', values.auditeId);
			formData.append('kriteriResikoGrupId', values.kriteriaResikoGrupId);
			formData.append('levelResikoGrupId', values.levelResikoGrupId);
			formData.append('nilai', values.nilai.toString());
			formData.append('tahun', values.tahun.toString());
			formData.append('detail', JSON.stringify(values.detail));
			await axios({
				method: 'POST',
				url: `${getBaseUrl()}/resiko-penilaian/${values.id}`,
				headers: headersDefault,
				data: formData,
			}).then((res) => {
				alertAfterAction(
					pageTitle,
					res.data?.message,
					res.data?.success
				);
				res?.data?.success ? navigateTo(-1) : null;
			});
		} else {
			const formData = new FormData();
			formData.append('auditeId', values.auditeId);
			formData.append('kriteriResikoGrupId', values.kriteriaResikoGrupId);
			formData.append('levelResikoGrupId', values.levelResikoGrupId);
			formData.append('nilai', values.nilai.toString());
			formData.append('tahun', values.tahun.toString());
			formData.append('detail', JSON.stringify(values.detail));
			await axios({
				method: 'POST',
				url: `${getBaseUrl()}/resiko-penilaian`,
				headers: headersDefault,
				data: formData,
			}).then((res) => {
				alertAfterAction(
					pageTitle,
					res.data?.message,
					res.data?.success
				);
				res?.data?.success ? navigateTo(-1) : null;
			});
		}
	};

	useEffect(() => {
		if (getFieldRisk) {
			setFormValues({
				id: getFieldRisk?.data?.id ? getFieldRisk.data?.id : '',
				tahun: filter?.tahun,
				auditeId: filter?.auditeId,
				kriteriaResikoGrupId: getFieldRisk?.data?.kriteriaResikoGrupId,
				levelResikoGrupId: getFieldRisk?.data?.levelResikoGrupId,
				detail: getFieldRisk?.data?.detail,
				nilai: getFieldRisk?.data?.nilai,
			});
		}
	}, [getFieldRisk]);

	// Realtime render to calculate total
	useEffect(() => {
		setTotalRisk(0);
		nilai?.forEach((item: any) => {
			const total = item.nilai * (item.bobot / 100);
			setTotalRisk((prev: number) => prev + total);
		});
	}, [nilai, totalRisk]);

	const optionAudit: Array<{
		[x: string]: string;
		value: string;
		label: string;
	}> = (optionAuditees?.data || [])?.map((item: any) => {
		return {
			value: item.id,
			label: item.name,
		};
	});

	return (
		<>
			<PageTitle breadcrumbs={breadCumb}>{pageTitle}</PageTitle>
			<View
				filter={filter}
				formValues={formValues}
				setNilai={setNilai}
				totalRisk={totalRisk}
				years={years}
				optionAuditees={optionAudit}
				getRisk={getFieldRisk}
				isFormLoading={getFieldRiskLoading}
				setFilter={setFilter}
				dropDownRiskCriteria={dropdownRiskCriteria}
				handleCreateRiskAssessment={handleCreateRiskAssessment}
				getLabelCriteria={
					formValues.levelResikoGrupId ? labels : labelActive
				}
			/>
		</>
	);
};

export default FormAssessmentLists;
