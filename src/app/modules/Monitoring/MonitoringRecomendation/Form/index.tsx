import React, { useState } from 'react';
import View from './View';
import { useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery } from 'react-query';
import monitoringRecommendationApi from '../../../Helper/services/api/monitoringRecommendationApi';
import * as Yup from 'yup';
import Swal from 'sweetalert2';

export const ValidationScheme = Yup.object({
	status: Yup.number().required('Required!'),
	evidence: Yup.string().when('status', {
		is: 1,
		then: Yup.string().required('Required!'),
		otherwise: Yup.string(),
	}),
	fileEvidences: Yup.array().when('status', {
		is: 1,
		then: Yup.array().required('Required'),
		otherwise: Yup.array(),
	}),
});

const MonitoringRekomendasiEditPage = () => {
	const [initValues, setInitValues] = useState({
		evidence: '',
		fileEvidences: [],
		deletedFileIds: [],
	});
	const params = useParams();
	const navigate = useNavigate();

	const {
		data: monitoringRecommendation,
		isLoading: monitoringRecommendationLoading,
		refetch: monitoringRecommendationRefetch,
	} = useQuery(
		['monitoringRecommendation'],
		() =>
			monitoringRecommendationApi.getMonitoringRecommendation(
				params.id || '',
				params.scope || ''
			),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				if (response.success) {
					setInitValues({
						...initValues,
						evidence: response.data.evidence || '',
						fileEvidences: response.data.fileEvidences || [],
					});
				}
			},
		}
	);

	const {
		isLoading: updateMonitoringRecommendationLoading,
		mutate: updateMonitoringRecommendation,
	} = useMutation(
		({ data, action }: any) =>
			monitoringRecommendationApi.updateMonitoringRecommendation({
				id: params.id || '',
				scope: params.scope || '',
				data,
				action,
			}),
		{
			onSuccess: (response: any) => {
				if (response.success) {
					Swal.fire(
						'Updated!',
						'Your monitoring recommendation has been updated.',
						'success'
					).then(() => {
						navigate(-1);
					});
				}
			},
			onError: async (error: any) => {
				await Swal.fire({
					icon: 'error',
					title: error.message,
				});
			},
		}
	);

	const isFile = (input: any) => 'File' in window && input instanceof File;

	const onSubmit = (values: any) => {
		const formData = new FormData();
		const action = values.status === 1 ? 'submit' : '';

		formData.append('evidence', values.evidence);
		values.fileEvidences.forEach((file: any) => {
			if (isFile(file)) {
				formData.append('fileEvidences[]', file);
			}
		});
		values.deletedFileIds.forEach((fileId: any) => {
			formData.append('deletedFileIds[]', fileId);
		});

		updateMonitoringRecommendation({ data: formData, action });
	};

	return (
		<View
			data={monitoringRecommendation?.data}
			initialValues={initValues}
			isLoading={monitoringRecommendationLoading}
			ValidationScheme={ValidationScheme}
			onSubmit={onSubmit}
		/>
	);
};

export default MonitoringRekomendasiEditPage;
