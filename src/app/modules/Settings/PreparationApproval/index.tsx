import React, { useState } from 'react';
import View from './View';
import { ReactSortable } from 'react-sortablejs';
import { useQuery } from 'react-query';
import auditeesApi from '../../../modules/Helper/services/api/auditeesApi';
import approvalApi from '../../../modules/Helper/services/api/approvalApi';
import employeesApi from '../../../modules/Helper/services/api/employeesApi';
import { headersMultipart, url } from '../../../modules/Planning/CustomHelper';
import axios from 'axios';
import { headersDefault } from '../../../modules/Helper/services/utils';
import { alertAfterAction } from '../../Helper/Alert/alertAfterAction';

interface ListType {
	pegawaiId: string;
	sort: number;
}

const Index = () => {
	const {
		data: approvalPerencanaan,
		isLoading: approvalPerencanaanLoading,
		refetch: approvalPerencanaanRefetch,
	} = useQuery(
		['approvalPerencanaan'],
		() => approvalApi.getAllApproval('perencanaan'),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {},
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
			url: `${url}/pengaturan-penyetuju/${mode}`,
			headers: headersDefault,
			data: formData,
		})
			.then((res) => {
				if (res?.data?.success) {
					approvalPerencanaanRefetch();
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
			data={approvalPerencanaan?.data}
			auditors={auditors}
			isLoadingAuditor={auditorsLoading}
			isLoading={approvalPerencanaanLoading}
			submitHandler={submitHandler}
		/>
	);
};

export default Index;
