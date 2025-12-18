import React, { useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { useQuery } from 'react-query';
import kkaApi from '../../../../Helper/services/api/kkaApi';
import LoaderTable from '../../../../Helper/LoaderComponents/LoaderTable';
import View from './View';
import { getBaseUrl, headersDefault } from '../../../../Helper/services/utils';
import axios from 'axios';
import { alertAfterAction } from '../../../../Helper/Alert/alertAfterAction';
import auditeesApi from '../../../../Helper/services/api/auditeesApi';

function EditProcedureKkaPage() {
	const { procedureId } = useParams() as { procedureId: string };
	const navigateTo = useNavigate();

	const { data: temuan, isLoading: temuanLoading } = useQuery(
		['temuan', procedureId],
		() => kkaApi.getTemuanPaging(procedureId ? procedureId : ''),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => { },
			onError: (error: Error) => {
				alert(error.message);
			},
		}
	);

	//get All Auditees on Combobox
	const { data: comboAuditees } = useQuery(
		['comboAuditees'],
		() => auditeesApi.getAuditeesComboBox(),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => { },
		}
	);

	// get All attachment
	const { data: attachment, refetch: refetchAttachment } = useQuery(
		['attachment', procedureId],
		() => kkaApi.getAttachment(procedureId ? procedureId : ''),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => { },
		}
	);

	const handlerSubmit = async (values: any) => {

		const data = {
			temuan: values.temuan,
			condition: values.condition ? values.condition : temuan?.data?.Condition,
		};

		await axios({
			method: 'POST',
			url: `${getBaseUrl()}/audit-real-prosedur/${procedureId}`,
			headers: headersDefault,
			data,
		})
			.then((res) => {
				alertAfterAction(
					'Edit Temuan',
					res?.data?.message,
					res?.data?.success
				);
				if (res?.data?.success) {
					navigateTo(-1);
				} else {
					null;
				}
			})
			.catch(() =>
				alertAfterAction('Edit Temuan', 'Somethings Wrong!', false)
			);
	}

	const [isLoadingAttachment, setIsLoadingAttachment] = useState(false);
	const handlerAttachment = async (values: any) => {
		setIsLoadingAttachment(true);
		const formData = new FormData();
		formData.append('file', values);

		await axios({
			method: 'POST',
			url: `${getBaseUrl()}/audit-real-prosedur/${procedureId}/doc`,
			headers: headersDefault,
			data: formData,
		})
			.then((res) => {
				setIsLoadingAttachment(false);
				alertAfterAction(
					'Upload Attachment',
					res?.data?.message,
					res?.data?.success
				);
				refetchAttachment();
			})
			.catch(() => {
				setIsLoadingAttachment(false);
				alertAfterAction('Upload Attachment', 'Somethings Wrong!', false)
			});
	};

	const handleDeleteAttachment = async (dokumenId: string) => {
		setIsLoadingAttachment(true);
		await axios({
			method: 'DELETE',
			url: `${getBaseUrl()}/audit-real-prosedur/${procedureId}/doc/${dokumenId}`,
			headers: headersDefault,
		})
			.then((res) => {
				setIsLoadingAttachment(false);
				alertAfterAction(
					'Delete Attachment',
					res?.data?.message,
					res?.data?.success
				);
				refetchAttachment();
			})
			.catch(() => {
				setIsLoadingAttachment(false);
				alertAfterAction('Delete Attachment', 'Somethings Wrong!', false)
			});
	};

	const auditPaperInformation: AuditPaper = temuan?.data;
	const formValues: ResponseTemuan = temuan?.data;

	if (temuanLoading) return <LoaderTable />;

	return (
		<View
			attachment={attachment?.data}
			isLoadingAttachment={isLoadingAttachment}
			comboAuditees={comboAuditees?.data}
			auditPaperInformation={auditPaperInformation}
			formValues={formValues}
			procedureId={procedureId}
			handlerSubmit={handlerSubmit}
			handlerAttachment={handlerAttachment}
			handleDeleteAttachment={handleDeleteAttachment}
		/>
	);
}

export default EditProcedureKkaPage;
