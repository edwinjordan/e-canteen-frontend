import { getBaseUrl, headersDefault } from '../utils/index';
import axios from 'axios';

const lhaApi = (() => {
	const BASE_URL = getBaseUrl();

	const getLhaList = async (
		page: number,
		item: number | null,
		search = ''
	) => {
		const params = {
			mode: 'list',
			search,
			page,
			item,
		};

		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/lha`,
			headers: headersDefault,
			params,
		});
		return response.data;
	};

	const getAddLhaList = async () => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/lha/?mode=add`,
			headers: headersDefault,
		});
		return response.data;
	};

	const generateLha = async (data: any) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/generate-lha`,
			headers: headersDefault,
			data,
		});
		return response.data;
	};

	const getLhaTemplateDoc = async (lhaId: any) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/lha/${lhaId}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const showDoc = async (lhaId: string, docId: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/lha/${lhaId}/dokumen/${docId}`,
			headers: headersDefault,
			responseType: 'arraybuffer',
		});
		return response.data;
	};

	const getHistory = async (id: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/audit-real-lha/${id}/riwayat`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getApprover = async (id: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/audit-real-penyetuju/${id}/penyetuju`,
			headers: headersDefault,
		});
		return response.data;
	};

	const downloadDocs = async (lhaId: string, docId: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/lha/${lhaId}/dokumen/${docId}?action=download`,
			headers: headersDefault,
			responseType: 'blob',
		});
		return response.data;
	};

	const getDetailAudit = async (id: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/audit-real/${id}/program?action=review`,
			headers: headersDefault,
		});
		return response.data.data;
	}

	return {
		getLhaList,
		getAddLhaList,
		generateLha,
		getLhaTemplateDoc,
		showDoc,
		downloadDocs,
		getApprover,
		getHistory,
		getDetailAudit
	};
})();

export default lhaApi;
