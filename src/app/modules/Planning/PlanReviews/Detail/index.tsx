import React, { useState } from 'react';
import View from './View';
import { PageTitle } from '../../../../../_metronic/layout/core';
import { useQuery } from 'react-query';
import pkatApi from '../../../Helper/services/api/pkatApi';
import { useNavigate, useParams } from 'react-router-dom';
// eslint-disable-next-line import/named
import {
	getBaseUrl,
	headersDefault,
	headersMultipart,
} from '../../../Helper/services/utils';
import axios from 'axios';
import { alertAfterAction } from '../../../Helper/Alert/alertAfterAction';

type Props = {
	pageTitle: string;
	breadcrumb: any;
};

const PageName: React.FC<Props> = ({ breadcrumb, pageTitle }) => {
	const { id } = useParams();
	const navigateTo = useNavigate();
	const [task, setTask] = useState<any>([]);
	const [table, setTable] = useState<any>([]);

	const {
		data: detailPkat,
		isLoading: detailPkatLoading,
		refetch: detailPkatRefetch,
	} = useQuery(['detailPkat'], () => pkatApi.getPkat(id || ''), {
		refetchOnWindowFocus: false,
		enabled: !!id,
		onSuccess: (res) => {
			const itemArray: Array<any> = [];
			res?.data?.audit?.forEach((unit: any) => {
				unit?.auditPlan?.forEach((item: any) => {
					itemArray.push(item);
				});
			});
			setTable(itemArray);

			//Spreading gantt data from
			const gantt: any[] = [];
			itemArray.forEach((item: any) => {
				gantt.push({
					start: new Date(item?.start),
					end: new Date(item?.end),
					name: item?.judul,
					id: item?.id,
					type: 'task',
					progress: 100,
					styles: {
						progressColor: '#3D93F5',
						progressSelectedColor: '#ff9e0d',
					},
				});
			});
			setTask(gantt);
		},
	});

	const {
		data: historyPkat,
		isLoading: historyPkatLoading,
		refetch: historyPkatRefetch,
	} = useQuery(['historyPkat'], () => pkatApi.getHistory(id || ''), {
		refetchOnWindowFocus: false,
		enabled: false,
		onSuccess: (res) => {},
	});

	const {
		data: approvalPkat,
		isLoading: approvalPkatLoading,
		refetch: approvalPkatRefetch,
	} = useQuery(['approvalPkat'], () => pkatApi.getApproval(id || ''), {
		refetchOnWindowFocus: false,
		enabled: false,
		onSuccess: (res) => {},
	});

	const handleAcceptAuditPlan = () => {
		axios({
			method: 'POST',
			url: `${getBaseUrl()}/pkat-approval/${id ? id : ''}`,
			headers: headersDefault,
		}).then((res) => {
			if (res?.data?.success) {
				navigateTo(-1);
				alertAfterAction(
					'Approval Audit Plan',
					'Successfully Approved Audit Plan',
					true
				);
			} else {
				alertAfterAction(
					'Approval Audit Plan',
					'Somethings Wrong to procces',
					false
				);
			}
		});
	};

	const handleRejectAuditPlan = (values: any) => {
		//menggunakan format json raw
		const dataForm = {
			message: values,
		};

		// menggunakan format form data
		const formData = new FormData();
		formData.append('message', values);

		axios({
			method: 'DELETE',
			url: `${getBaseUrl()}/pkat-approval/${id ? id : ''}`,
			headers: headersDefault,
			data: dataForm, //pilih salah satu format data form nya
		})
			.then((res) => {
				if (res?.data?.success) {
					navigateTo(-1);
					alertAfterAction(
						'Reject Audit Plan',
						'Successfully Reject Audit Plan',
						true
					);
				} else {
					alertAfterAction(
						'Reject Audit Plan',
						'Somethings Wrong to procces',
						false
					);
				}
			})
			.catch((res) =>
				alertAfterAction(
					'Fail Reject Audit Plan',
					res?.data?.message,
					false
				)
			);
	};

	return (
		<>
			<PageTitle breadcrumbs={breadcrumb}>{pageTitle}</PageTitle>
			<View
				data={detailPkat?.data}
				isLoading={detailPkatLoading}
				gantt={task}
				table={table}
				handleAcceptAuditPlan={handleAcceptAuditPlan}
				handleRejectAuditPlan={handleRejectAuditPlan}
				dataHistory={historyPkat}
				historyLoading={historyPkatLoading}
				getHistory={historyPkatRefetch}
				approvalPkat={approvalPkat}
				approvalPkatLoading={approvalPkatLoading}
				approvalPkatRefetch={approvalPkatRefetch}
			/>
		</>
	);
};

export default PageName;
