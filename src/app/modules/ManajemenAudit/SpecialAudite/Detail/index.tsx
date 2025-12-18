import React from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import { getBaseUrl, headersMultipart } from '../../../Helper/services/utils';
import auditKhususApi from '../../../Helper/services/api/auditKhususApi';
import { useQuery } from 'react-query';
import View from './View';
import { alertAfterAction } from '../../../Helper/Alert/alertAfterAction';

const DetailAuditKhusus = () => {
	const { id } = useParams();
	const { totalBudget } = useParams();
	const navigateTo = useNavigate();

	const {
		data: special,
		isLoading: specialLoader,
		refetch: specialRefetch,
	} = useQuery(
		['special', id],
		() => auditKhususApi.getSpecialAudite(id ? id : ''),
		{
			refetchOnWindowFocus: false,
			onSuccess: () => {},
		}
	);

	const approveHandler = async () => {
		await axios({
			method: 'POST',
			url: `${getBaseUrl()}/audit-khusus-approval/${id}`,
			headers: headersMultipart,
		}).then((res) => {
			if (res?.data?.success) {
				navigateTo(-1);
				alertAfterAction(
					'Special Audite',
					res?.data?.message,
					res?.data?.success
				);
			} else {
				alertAfterAction(
					'Special Audite',
					res?.data?.message,
					res?.data?.success
				);
			}
		});
	};

	const rejectHandler = async (message?: string) => {
		await axios({
			method: 'DELETE',
			url: `${getBaseUrl()}/audit-khusus-approval/${id}`,
			params: { message },
			headers: headersMultipart,
		}).then((res) => {
			alertAfterAction(
				'Special Audite',
				res?.data?.message,
				res?.data?.success
			);
			if (res?.data?.success) {
				navigateTo(-1);
			}
		});
	};

	return (
		<div className="container-fluid">
			<div className="row">
				<View
					approveHandler={approveHandler}
					rejectHandler={rejectHandler}
					special={special}
					specialLoader={specialLoader}
				/>
			</div>
		</div>
	);
};

export default DetailAuditKhusus;
