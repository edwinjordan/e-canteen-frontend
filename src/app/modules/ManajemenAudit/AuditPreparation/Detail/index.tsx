import axios from 'axios';
import React from 'react';
import { useQuery } from 'react-query';
import { useNavigate, useParams } from 'react-router-dom';
import auditRealApi from '../../../Helper/services/api/auditRealApi';

import {
	getBaseUrl,
	headersMultipart,
} from '../../../Helper/services/utils/index';
import View from './View';
import { alertAfterAction } from '../../../Helper/Alert/alertAfterAction';
import auditPreparationApi from '../../../Helper/services/api/auditPreparationApi';
import ModalHistory from '../../../Helper/History/ModalHistory';

const DetailAuditPreparation: React.FC = () => {
	const { id } = useParams();
	const BASE_URL = getBaseUrl();
	const navigateTo = useNavigate();

	const { data: dataAuditReal, isLoading: loaderAuditReal } = useQuery(
		['audit-real', id],
		() => auditRealApi.getAuditReal(id ? id : ''),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {},
		}
	);

	const { data: auditors } = useQuery(
		['auditors', id],
		() => auditRealApi.getAuditor(id ? id : ''),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {},
		}
	);

	const { data: proses } = useQuery(
		['proses', id],
		() => auditRealApi.getProcess(id ? id : ''),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {},
		}
	);

	const {
		data: approverData,
		isLoading: approverDataLoading,
		refetch: approverDataRefetch,
	} = useQuery(
		['approverData'],
		() => auditPreparationApi.getApproverList(id ? id : ''),
		{
			refetchOnWindowFocus: false,
			enabled: !!id,
			onSuccess: (response) => {},
			onError: (err) => {
				alertAfterAction(
					'Cant Get Approver',
					'Somethings get wrong!',
					false
				);
			},
		}
	);

	const {
		data: historiesData,
		isLoading: historiesDataLoading,
		refetch: historiesDataRefetch,
	} = useQuery(
		['historiesData'],
		() => auditPreparationApi.getHistoryAuditPreparation(id ? id : ''),
		{
			refetchOnWindowFocus: false,
			enabled: !!id,
			onSuccess: (response) => {},
			onError: (err) => {
				alertAfterAction(
					'Cant Get History',
					'Somethings get wrong!',
					false
				);
			},
		}
	);

	const approveHandler = async () => {
		await axios({
			method: 'POST',
			url: `${BASE_URL}/audit-real/${id}/approval`,
			headers: headersMultipart,
		}).then((res) => {
			if (res?.data?.success) {
				navigateTo(-1);
				alertAfterAction(
					'Audit Preparation',
					'Successfully Approve data!',
					true
				);
			} else {
				alertAfterAction(
					'Audit Preparation',
					'Somethings get wrong!',
					false
				);
			}
		});
	};
	const rejectHandler = async (message: any) => {
		const formData = { message };
		await axios({
			method: 'DELETE',
			url: `${BASE_URL}/audit-real/${id}/approval`,
			headers: headersMultipart,
			data: formData,
		}).then((res) => {
			if (res?.data?.success) {
				navigateTo(-1);
				alertAfterAction(
					'Audit Preparation',
					'Successfully Reject data!',
					true
				);
			} else {
				alertAfterAction(
					'Audit Preparation',
					'Somethings get wrong!',
					false
				);
			}
		});
	};

	return (
		<>
			<View
				approveHandler={approveHandler}
				auditors={auditors?.data}
				dataAuditReal={dataAuditReal}
				proses={proses}
				rejectHandler={rejectHandler}
				isLoading={loaderAuditReal && historiesDataLoading}
				historiesData={historiesData}
				historiesDataLoading={historiesDataLoading}
				approverData={approverData}
				approverDataLoading={approverDataLoading}
			/>
		</>
	);
};

export default DetailAuditPreparation;
