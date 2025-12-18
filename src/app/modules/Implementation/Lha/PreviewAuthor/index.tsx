import React, { useState } from 'react';
import View from './View';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from 'react-query';
import lhaApi from '../../../Helper/services/api/lhaApi';
import axios from 'axios';
import { headersMultipart, url } from '../../../Planning/CustomHelper';
import { alertAfterAction } from '../../../Helper/Alert/alertAfterAction';

const Index = () => {
	const { id } = useParams() as { id: string };
	const [docId, setDocId] = useState('');
	const [docUrl, setDocUrl] = useState('');
	const [initialValues, setInitialValues] = useState({});
	const [frameYPosition, setFrameYPosition] = useState(0);
	const [frameLoading, setFrameLoading] = useState(true);

	const navigateTo = useNavigate();

	const {
		data: lhaTemplateDoc,
		isLoading: lhaTemplateDocLoading,
		refetch: lhaTemplateDocRefetch,
	} = useQuery(['lhaTemplateDoc', id], () => lhaApi.getLhaTemplateDoc(id), {
		refetchOnWindowFocus: false,
		onSuccess: (response) => {
			if (response.success) {
				setDocId(response.data.document);
				setInitialValues(response.data);
			}
		},
	});

	const { isLoading: docLoading, refetch: docRefetch } = useQuery(
		['doc', [id, docId]],
		() => {
			if (!id || !docId) {
				return;
			}
			return lhaApi.showDoc(id, docId);
		},
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				const file = new Blob([response], { type: 'application/pdf' });
				const fileURL = URL.createObjectURL(file);
				setDocUrl(fileURL);
			},
		}
	);

	const {
		data: approvalLha,
		isLoading: approvalLhaLoading,
		refetch: approvalLhaRefetch,
	} = useQuery(['approvalLha'], () => lhaApi.getApprover(id || ''), {
		refetchOnWindowFocus: false,
		enabled: !!id,
		onSuccess: (res) => {},
	});

	const {
		data: historyLha,
		isLoading: historyLhaLoading,
		refetch: historyLhaRefetch,
	} = useQuery(['historyLha'], () => lhaApi.getHistory(id || ''), {
		refetchOnWindowFocus: false,
		enabled: !!id,
		onSuccess: (res) => {},
	});

	const onFrameLoad = (event: any) => {
		const contentWindow = event.target.contentWindow;
		contentWindow.scrollTo(0, frameYPosition);
		contentWindow.addEventListener('scroll', (scrollEvent: any) => {
			setFrameYPosition(scrollEvent.target.documentElement.scrollTop);
		});
		setFrameLoading(false);
	};

	const handlerApprove = async () => {
		await axios({
			method: 'POST',
			url: `${url}/lha/${id}/approval`,
			headers: headersMultipart,
		})
			.then((res) => {
				navigateTo(-1);
				alertAfterAction(
					'Final Report',
					res?.data?.message,
					res?.data?.success
				);
			})
			.catch(() => {
				alertAfterAction('Final Report', 'Somethings Wrong !', false);
			});
	};

	const handlerReject = async (message: any) => {
		const formData = { message };
		await axios({
			method: 'DELETE',
			url: `${url}/lha/${id}/approval`,
			params: { message },
			headers: headersMultipart,
			data: formData,
		})
			.then((res) => {
				navigateTo(-1);
				alertAfterAction(
					'Final Report',
					res?.data?.message,
					res?.data?.success
				);
			})
			.catch(() => {
				alertAfterAction('Final Report', 'Somethings Wrong !', false);
			});
	};

	return (
		<View
			isLoading={lhaTemplateDocLoading}
			initialValues={initialValues}
			docUrl={docUrl}
			frameLoading={frameLoading}
			onFrameLoad={onFrameLoad}
			handlerReject={handlerReject}
			handlerApprove={handlerApprove}
			historyLha={historyLha}
			historyLhaLoading={historyLhaLoading}
			approvalLha={approvalLha}
			approvalLhaLoading={approvalLhaLoading}
		/>
	);
};

export default Index;
