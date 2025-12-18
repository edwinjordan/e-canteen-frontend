import React, { useState, useContext } from 'react';
import View from './View';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery } from 'react-query';
import lhaApi from '../../../Helper/services/api/lhaApi';
import dayjs from 'dayjs';
import { headersMultipart, url } from '../../../Planning/CustomHelper';
import axios from 'axios';
import { ImplementationContext } from '../../ImplementationContext';
import ReviewLha from '../PreviewAuthor';
import { alertAfterAction } from '../../../Helper/Alert/alertAfterAction';

const PreviewLha = () => {
	const { id } = useParams();
	const navigateTo = useNavigate();
	const [initialValues, setInitialValues] = useState({});
	const [frameYPosition, setFrameYPosition] = useState(0);
	const [frameLoading, setFrameLoading] = useState(true);

	const {
		data: lhaTemplateDoc,
		isLoading: lhaTemplateDocLoading,
		refetch: lhaTemplateDocRefetch,
	} = useQuery(['lhaTemplateDoc', id], () => lhaApi.getLhaTemplateDoc(id), {
		refetchOnWindowFocus: false,
		onSuccess: (response) => {
			if (response.success) {
				setInitialValues(response.data);
			}
		},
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

	const onFormChange = (event: any) => {
		setFrameLoading(true);
	};

	const onSubmit = async (values: any) => {
		const formData = new FormData();
		formData.append(
			'tgl',
			values.tgl === null ? dayjs(new Date(), 'dd-mm-yyyy') : values.tgl
		);
		formData.append('noLha', values.noLha === null ? '' : values.noLha);
		formData.append('goals', values.goals);
		formData.append('prelimenary', values.prelimenary);
		formData.append('criteria', values.criteria);

		await axios({
			method: 'POST',
			url: `${url}/lha/${id}/?action=submit`,
			headers: headersMultipart,
			data: formData,
		})
			.then(function (res) {
				alertAfterAction(
					'Final Report',
					res?.data?.message,
					res?.data?.success
				);
				res?.data?.success && navigateTo(-1);
			})
			.catch(() =>
				alertAfterAction('Final Report', 'Somethings Wrong !', false)
			);
	};

	return (
		<View
			initialValues={initialValues}
			frameLoading={frameLoading}
			onFrameLoad={onFrameLoad}
			onFormChange={onFormChange}
			onSubmit={onSubmit}
			historyLha={historyLha}
			historyLhaLoading={historyLhaLoading}
		/>
	);
};

export default PreviewLha;
