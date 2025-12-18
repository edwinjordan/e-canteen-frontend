import React, { useState } from 'react';
import View from './View';
import { ReactSortable } from 'react-sortablejs';
import { useQuery } from 'react-query';
import approvalApi from '../../../modules/Helper/services/api/approvalApi';
import employeesApi from '../../../modules/Helper/services/api/employeesApi';
import axios from 'axios';
import {
	getBaseUrl,
	headersMultipart,
} from '../../../modules/Helper/services/utils';
import { alertAfterAction } from '../../Helper/Alert/alertAfterAction';

const Index = () => {
	const [dataMonitoring, setDataMonitoring] = useState<Employee[]>([]);

	const {
		data: approvalMonitoring,
		isLoading: approvalMonitoringLoading,
		refetch: approvalMonitoringRefetch,
	} = useQuery(
		['approvalMonitoring'],
		() => approvalApi.getAllApproval('monitoring'),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				setDataMonitoring(response.data);
			},
		}
	);

	const {
		data: auditors,
		isLoading: auditorsLoading,
		refetch: auditorsRefetch,
	} = useQuery(['auditors'], () => employeesApi.getAuditor(), {
		refetchOnWindowFocus: false,
		onSuccess: (response) => {},
	});

	const submitHandler = async (data: any, mode: string) => {
		const formData = new FormData();
		for (let index = 0; index < data.length; index++) {
			formData.append(`data[${index}][pegawaiId]`, data[index].pegawaiId);
			formData.append(`data[${index}][sort]`, data[index].sort);
		}
		await axios({
			method: 'POST',
			url: `${getBaseUrl()}/pengaturan-penyetuju/${mode}`,
			headers: headersMultipart,
			data: formData,
		})
			.then((res) => {
				if (res?.data?.success) {
					approvalMonitoringRefetch();
					auditorsRefetch();
					alertAfterAction(
						'Monitoring Approval',
						res?.data?.message,
						res?.data?.success
					);
				} else {
					alertAfterAction(
						'Monitoring Approval',
						res?.data?.message,
						res?.data?.success
					);
				}
			})
			.catch(() => {
				alertAfterAction(
					'Monitoring Approval',
					'Somethings Wrong',
					false
				);
			});
	};

	return (
		<View
			data={approvalMonitoring?.data}
			auditors={auditors}
			isLoadingAuditor={auditorsLoading}
			isLoading={approvalMonitoringLoading}
			submitHandler={submitHandler}
		/>
	);
};

export default Index;
