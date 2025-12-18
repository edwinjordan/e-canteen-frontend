import { getBaseUrl, headersDefault, headersMultipart } from '../utils/index';
import axios from 'axios';

const auditExternalApi = (() => {
	const BASE_URL = getBaseUrl();

	const getAllAuditExternals = async (page: number, item: number) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/audit-eksternal/?page=${page}&item=${item}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getAuditExternal = async (id: any) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/audit-eksternal/${id}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const createAuditExternal = async (data: any, action: string) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/audit-eksternal${
				action ? `?action=${action}` : ''
			}`,
			headers: headersDefault,
			data,
		});
		return response.data;
	};

	const updateAuditExternal = async ({ id, data, action }: any) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/audit-eksternal/${id}${
				action ? `?action=${action}` : ''
			}`,
			headers: headersDefault,
			data,
		});
		return response.data;
	};

	const deleteAuditExternal = async (id: any) => {
		const response = await axios({
			method: 'DELETE',
			url: `${BASE_URL}/audit-eksternal/${id}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getAuditTypes = async () => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/tipe-audit`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getActivityTypes = async () => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/jenis-kegiatan`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getFindingRatings = async () => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/rating-temuan?no-paging=1`,
			headers: headersDefault,
		});
		return response.data;
	};

	const ratingCombo = async () => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/rating-temuan/combobox`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getFindingCategories = async () => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/kategori-temuan?no-paging=1`,
			headers: headersDefault,
		});
		return response.data;
	};

	const approverExternal = async (id?: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/audit-eksternal-penyetuju/${id}/penyetuju`,
			headers: headersDefault,
		});
		return response.data;
	};

	const historyExternal = async (id?: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/audit-eksternal/${id}/riwayat`,
			headers: headersDefault,
		});
		return response.data;
	};

	return {
		getAllAuditExternals,
		getAuditExternal,
		createAuditExternal,
		updateAuditExternal,
		deleteAuditExternal,
		getAuditTypes,
		getActivityTypes,
		ratingCombo,
		getFindingRatings,
		getFindingCategories,
		historyExternal,
		approverExternal,
	};
})();

export default auditExternalApi;
