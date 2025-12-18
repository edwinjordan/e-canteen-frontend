import { getBaseUrl, headersDefault, headersMultipart } from '../utils/index';
import axios from 'axios';

const auditeTypeApi = (() => {
	const BASE_URL = getBaseUrl();

	const createAuditeType = async () => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/audit-program-template`,
			headers: headersMultipart,
		});
		return response.data.data;
	};

	const getAuditeTypeList = async (
		search: string,
		page: number,
		item: number
	) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/tipe-audit`,
			params: {
				page,
				item,
				search,
			},
			headers: headersDefault,
		});
		return response.data;
	};

	const deleteAuditeeType = async (id: string) => {
		const response = await axios({
			method: 'DELETE',
			url: `${BASE_URL}/tipe-audit/${id}`,
			headers: headersDefault,
		});
		return response;
	};

	const comboAuditType = async () => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/tipe-audit/combobox`,
			headers: headersDefault,
		});
		return response?.data?.data;
	};

	return {
		createAuditeType,
		getAuditeTypeList,
		deleteAuditeeType,
		comboAuditType,
	};
})();

export default auditeTypeApi;
