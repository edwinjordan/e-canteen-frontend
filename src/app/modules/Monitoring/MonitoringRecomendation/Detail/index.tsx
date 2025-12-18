import React, { useState } from 'react';
import View from './View';
import { useQuery } from 'react-query';
import monitoringRecommendationApi from '../../../Helper/services/api/monitoringRecommendationApi';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import {
	getBaseUrl,
	headersDefault,
} from '../../../Helper/services/utils/index';
import { alertAfterAction } from '../../../Helper/Alert/alertAfterAction';

const Index = () => {
	const params = useParams();
	const navigate = useNavigate();
	const [statusRekomendasi, setstatusRekomendasi] = useState<boolean>();

	const {
		data: monitoringRecommendation,
		isLoading: monitoringRecommendationLoading,
		refetch: monitoringRecommendationRefetch,
	} = useQuery(
		['monitoringRecomendation', params?.id ? params?.id : ''],
		() =>
			monitoringRecommendationApi.getMonitoringRecommendation(
				params.id ? params.id : '',
				params.scope ? params.scope : ''
			),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {},
		}
	);

	const {
		data: approver,
		isLoading: approverLoading,
		refetch: approverRefetch,
	} = useQuery(
		['approver', params?.id ? params?.id : ''],
		() =>
			monitoringRecommendationApi.approverRecommendation(
				monitoringRecommendation.data.auditId,
				params.scope
			),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {},
			enabled: false,
		}
	);

	const {
		data: history,
		isLoading: historyLoading,
		refetch: historyRefetch,
	} = useQuery(
		['history', params?.id ? params?.id : ''],
		() =>
			monitoringRecommendationApi.historyRecommendation(
				monitoringRecommendation.data.tindakLanjutId,
				params.scope
			),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {},
			enabled: false,
		}
	);

	const disbaledButton = (statusApprove: string) => {
		if (statusApprove === 'Approve' || statusApprove === 'Reject') {
			return true;
		} else {
			return false;
		}
	};

	const approveHandler = async () => {
		await axios({
			url: `${getBaseUrl()}/monitoring-rekomendasi/${
				params?.scope || ''
			}/${monitoringRecommendation.data?.tindakLanjutId || ''}/approval`,
			method: 'POST',
			headers: headersDefault,
		}).then((res) => {
			if (res?.data?.success) {
				setstatusRekomendasi(true);
				alertAfterAction(
					'Monitoring Recomendation',
					res?.data?.message,
					res?.data?.success
				);
				navigate(-1);
			} else {
				setstatusRekomendasi(false);
				alertAfterAction(
					'Monitoring Recomendation',
					res?.data?.message,
					false
				);
				navigate(-1);
			}
		});
	};

	const rejectHandler = async (dataReject: any) => {
		const dataForm = {
			message: dataReject,
		};
		await axios({
			url: `${getBaseUrl()}/monitoring-rekomendasi/${
				params?.scope ? params?.scope : ''
			}/${
				monitoringRecommendation?.data?.tindakLanjutId
					? monitoringRecommendation?.data?.tindakLanjutId
					: ''
			}/approval`,
			method: 'DELETE',
			headers: headersDefault,
			data: dataForm,
		}).then((res) => {
			if (res?.data?.success) {
				setstatusRekomendasi(true);
				alertAfterAction(
					'Monitoring Recomendation',
					res?.data?.message,
					res?.data?.success
				);
				navigate(-1);
			} else {
				setstatusRekomendasi(false);
				alertAfterAction(
					'Monitoring Recomendation',
					res?.data?.message,
					false
				);
				navigate(-1);
			}
		});
	};

	return (
		<View
			data={monitoringRecommendation?.data}
			isLoading={monitoringRecommendationLoading}
			approveHandler={approveHandler}
			rejectHandler={rejectHandler}
			statusRecomendation={statusRekomendasi}
			approverRecommendation={approver}
			approverRecommendationLoading={approverLoading}
			approverRecommendationRefetch={approverRefetch}
			historyRecommendation={history}
			historyRecommendationLoading={historyLoading}
			historyRecommendationRefetch={historyRefetch}
		/>
	);
};

export default Index;
