import React, { useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import View from './View';
import { useMutation, useQuery } from 'react-query';
import ratlrApi from '../../../Helper/services/api/ratlrApi';
import Swal from 'sweetalert2';
import { alertAfterAction } from '../../../Helper/Alert/alertAfterAction';

const PreviewRatlrPage = () => {
	const { id } = useParams() as { id: string };
	const [initialValues, setInitialValues] = useState({});
	const [docUrl, setDocUrl] = useState('');
	const [docId, setDocId] = useState('');
	const navigate = useNavigate();
	const { state } = useLocation() as any;

	const { isLoading: docsLoading, refetch: docsRefetch } = useQuery(
		['docs', id],
		() => ratlrApi.getDocs(id),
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

	const { isLoading: loadingUploadDoc, mutate: uploadDoc } = useMutation(
		(data: any) => ratlrApi.uploadDoc(id, data),
		{
			onSuccess: (response) => {
				alertAfterAction(
					'Preview Remediation',
					response?.message,
					response?.success
				);
				if (response.success) {
					navigate('/implementation/ratlr');
				}
			},
			onError: () => {},
		}
	);

	const { isLoading: docLoading, refetch: docRefetch } = useQuery(
		['doc', [id, docId]],
		() => ratlrApi.showDoc(id, docId),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				const file = new Blob([response], { type: 'application/pdf' });
				const fileURL = URL.createObjectURL(file);
				setDocUrl(fileURL);

				const downloadLink = document.createElement('a');
				downloadLink.href = fileURL;
				downloadLink.download = `${docId}.pdf`;
				document.body.appendChild(downloadLink);
			},
		}
	);
	const handleSubmit = (values: any) => {
		if (state?.isSubmitted) {
			return;
		}

		const formData = new FormData();
		formData.append('file', values.doc);
		uploadDoc(formData);
	};

	return (
		<View
			id={id}
			initialValues={initialValues}
			docUrl={docUrl}
			setDocUrl={setDocUrl}
			navigate={navigate}
			handleSubmit={handleSubmit}
			isSubmitted={state?.isSubmitted}
		/>
	);
};

export default PreviewRatlrPage;
