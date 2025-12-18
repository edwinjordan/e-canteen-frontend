import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import View from './View';
import { useMutation, useQuery } from 'react-query';
import notisiApi from '../../../Helper/services/api/notisiApi';
import { alertAfterAction } from '../../../Helper/Alert/alertAfterAction';
import { useAuth } from '../../../auth';

const PreviewNotisiPage = () => {
	const { id: auditeId } = useParams() as { id: string };
	const [initialValues, setInitialValues] = useState({});
	const [docUrl, setDocUrl] = useState('');
	const [docId, setDocId] = useState('');
	const [statusDoc, setStatusDoc] = useState('');
	const [action, setAction] = useState('submit');
	const navigate = useNavigate();
	const { currentUser } = useAuth();
	const isChiefAudite = currentUser?.data?.Pegawai?.pegawai_kepala_audite_id
		? true
		: false;

	const { isLoading: docsLoading, refetch: docsRefetch } = useQuery(
		['docs', auditeId],
		() => notisiApi.getDocs(auditeId),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				if (response.success) {
					setDocId(response.data[0].id);
					setInitialValues({
						docName: response.data[0].name,
					});
				}
			},
		}
	);

	const {
		data: notisi,
		isLoading: notisiLoading,
		refetch: notisiRefetch,
	} = useQuery(['notisi', auditeId], () => notisiApi.getNotisi(auditeId), {
		refetchOnWindowFocus: false,
		onSuccess: (response) => {
			setStatusDoc(response?.data?.notisiStatusName);
		},
	});

	const { isLoading: loadingUploadDoc, mutate: uploadDoc } = useMutation(
		(data: any) => notisiApi.uploadDoc(auditeId, data),
		{
			onSuccess: (response) => {
				alertAfterAction(
					'Preview Notisi',
					response?.message,
					response?.success
				);
				if (response.success) {
					// 	alertAfterAction(
					// 		'Preview Notisi 2',
					// 		response.message,
					// 		response.success,
					// 		true
					// 	);
					navigate('/implementation/notisi');
				}
			},
			onError: () => {},
		}
	);

	const { isLoading: docLoading, refetch: docRefetch } = useQuery(
		['doc', [auditeId, docId]],
		() => notisiApi.showDoc(auditeId, docId),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				const file = new Blob([response], { type: 'application/pdf' });
				const fileURL = URL.createObjectURL(file);
				setDocUrl(fileURL);
			},
		}
	);

	const handleSubmit = (values: any) => {
		const formData = new FormData();
		formData.append('file', values.doc);
		uploadDoc(formData);
	};

	return (
		<View
			initialValues={initialValues}
			docUrl={docUrl}
			setDocUrl={setDocUrl}
			setAction={setAction}
			handleSubmit={handleSubmit}
			isChiefAudite={isChiefAudite}
			statusDoc={statusDoc}
		/>
	);
};

export default PreviewNotisiPage;
