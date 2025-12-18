import { getBaseUrl, headersDefault, headersMultipart } from '../utils/index';
import axios from 'axios';

const auditKhususApi = (() => {
	const BASE_URL = getBaseUrl();

	const getAllSpecialAuditees = async (
		page: number,
		search: string,
		perPage: number = 10,
		sort: string
	) => {
		const params: any = {
			page: page,
		};
		if (search) {
			params['search'] = search;
		}
		if (sort) {
			params['sort'] = sort;
		}
		if (perPage) {
			params['item'] = perPage;
		}

		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/audit-khusus`,
			headers: headersDefault,
			params: params,
		});
		return response.data;
	};

	const getSpecialAudite = async (id: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/audit-khusus/${id}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const deleteSpecialAudite = async (id: string) => {
		const response = await axios({
			method: 'DELETE',
			url: `${BASE_URL}/audit-khusus/${id}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const createOrUpdateSpecialAudite = async (formData?: any, id?: string) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/audit-khusus/`,
			headers: headersMultipart,
			data: formData,
		});
		return response.data;
	};

	return {
		getAllSpecialAuditees,
		getSpecialAudite,
		deleteSpecialAudite,
		createOrUpdateSpecialAudite,
	};
})();

export default auditKhususApi;
