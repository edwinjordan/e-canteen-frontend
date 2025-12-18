import React, { useContext } from 'react';
import View from './View';
import { useQuery } from 'react-query';
import auditExternalsApi from '../../../Helper/services/api/auditeExternalApi';
import { useNavigate, useParams } from 'react-router-dom';
import { MonitoringContext } from '../../../Monitoring/MonitoringContext';
import axios from 'axios';
import { getBaseUrl, headersDefault } from '../../../Helper/services/utils';
import { alertAfterAction } from '../../../Helper/Alert/alertAfterAction';

const Index = () => {
	const eksternalTemuanId = useParams();
	const navigateTo = useNavigate();

	const { statusExternal, setStatusExternal } = useContext(MonitoringContext);

	const {
		data: auditExternal,
		isLoading: auditExternalLoading,
		refetch: auditExternalRefetch,
	} = useQuery(
		['auditExternal', eksternalTemuanId?.eksternalTemuanId],
		() =>
			auditExternalsApi.getAuditExternal(
				eksternalTemuanId?.eksternalTemuanId
			),
		{
			refetchOnWindowFocus: false,
			enabled: !!eksternalTemuanId?.eksternalTemuanId,
			onSuccess: (data) => { },
		}
	);

	const {
		data: approver,
		isLoading: approverLoading,
		refetch: approverRefetch,
	} = useQuery(
		['approver', eksternalTemuanId?.eksternalTemuanId],
		() =>
			auditExternalsApi.approverExternal(
				eksternalTemuanId?.eksternalTemuanId
			),
		{
			refetchOnWindowFocus: false,
			enabled: !!eksternalTemuanId?.eksternalTemuanId,
			onSuccess: (data) => { },
		}
	);

	const {
		data: history,
		isLoading: historyLoading,
		refetch: historyRefetch,
	} = useQuery(
		['history', eksternalTemuanId?.eksternalTemuanId],
		() =>
			auditExternalsApi.historyExternal(
				eksternalTemuanId?.eksternalTemuanId
			),
		{
			refetchOnWindowFocus: false,
			enabled: !!eksternalTemuanId?.eksternalTemuanId,
			onSuccess: (data) => { },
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
		navigateTo(-1);
		await axios({
			url: `${getBaseUrl()}/audit-eksternal/${eksternalTemuanId?.eksternalTemuanId
					? eksternalTemuanId?.eksternalTemuanId
					: ''
				}/approval`,
			method: 'POST',
			headers: headersDefault,
		}).then((res) => {
			if (res?.data?.success) {
				setStatusExternal('Approve');
				alertAfterAction(
					'Audite External',
					res?.data?.message,
					res?.data?.success
				);
			} else {
				setStatusExternal('');
				alertAfterAction('Audite External', 'Somethings Wrong!', false);
			}
		});
	};

	const rejectHandler = async (dataReject: any) => {
		const dataForm = {
			message: dataReject,
		};
		await axios({
			url: `${getBaseUrl()}/audit-eksternal/${eksternalTemuanId?.eksternalTemuanId
					? eksternalTemuanId?.eksternalTemuanId
					: ''
				}/approval`,
			method: 'DELETE',
			headers: headersDefault,
			data: dataForm,
		}).then((res) => {
			if (res?.data?.success) {
				navigateTo(-1);
				setStatusExternal('Reject');
				alertAfterAction(
					'Audite External',
					res?.data?.message,
					res?.data?.success
				);
			} else {
				setStatusExternal('');
				alertAfterAction('Audite External', 'Somethings Wrong!', false);
			}
		});
	};

	return (
		<View
			data={auditExternal?.data}
			isLoading={auditExternalLoading}
			statusExternal={false}
			approveHandler={approveHandler}
			rejectHandler={rejectHandler}
			approverExternal={approver}
			approverExternalLoading={approverLoading}
			approverExternalRefetch={approverRefetch}
			historyExternal={history}
			historyExternalLoading={historyLoading}
			historyExternalRefetch={historyRefetch}
		/>
	);
};

export default Index;
