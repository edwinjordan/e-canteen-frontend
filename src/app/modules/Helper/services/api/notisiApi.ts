import { getBaseUrl, headersDefault } from '../utils/index';
import axios from 'axios';

const notisiApi = (() => {
	const BASE_URL = getBaseUrl();

	const getNotisiList = async (
		page: number,
		item: number,
		search: string
	) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/notisi?page=${page}&item=${item}&search=${search}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getNotisi = async (auditeRealId: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/notisi/${auditeRealId}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const updateRecommendation = async (
		tindakLanjutId: string,
		data: { description: string }
	) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/tindak-lanjut/${tindakLanjutId}?action=rekomendasi`,
			headers: headersDefault,
			data,
		});
		return response.data;
	};

	const addComment = async (
		tindakLanjutId: string,
		data: { comment: string }
	) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/tindak-lanjut/${tindakLanjutId}/comment`,
			headers: headersDefault,
			data,
		});
		return response.data;
	};

	const submitApproval = async (auditeId: string, data: any) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/tindak-lanjut/${auditeId}/approval?action=submit`,
			headers: headersDefault,
			data,
		});
		return response.data;
	};

	async function getDocs(auditId: string, download = false) {
		const url = download
			? `${BASE_URL}/notisi/${auditId}/dokumen?action=download`
			: `${BASE_URL}/notisi/${auditId}/dokumen`;

		const response = await axios({
			method: 'GET',
			url,
			headers: headersDefault,
			responseType: download ? 'blob' : 'json',
		});
		return response.data;
	}

	const uploadDoc = async (auditeId: string, data: any) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/notisi/${auditeId}/dokumen`,
			headers: headersDefault,
			data,
		});
		return response.data;
	};

	const showDoc = async (
		auditId: string,
		docId: string,
		download = false
	) => {
		const url = download
			? `${BASE_URL}/notisi/${auditId}/dokumen/${docId}?action=download`
			: `${BASE_URL}/notisi/${auditId}/dokumen/${docId}`;
		const response = await axios({
			method: 'GET',
			url,
			headers: headersDefault,
			responseType: 'arraybuffer',
		});
		return response.data;
	};

	return {
		getNotisiList,
		getNotisi,
		updateRecommendation,
		addComment,
		submitApproval,
		getDocs,
		uploadDoc,
		showDoc,
	};
})();

export default notisiApi;
