import { getBaseUrl, headersDefault, headersMultipart } from '../utils/index';
import axios from 'axios';

const pkatApi = (() => {
	const BASE_URL = getBaseUrl();

	const getAllPkat = async (
		page: number,
		search: string,
		item: number,
		period: number
	) => {
		let url = `${BASE_URL}/pkat/?page=${page}&item=${item}&search=${search}`;

		if (period) {
			url += `&year=${period}`;
		}
		const response = await axios({
			method: 'GET',
			url,
			headers: headersDefault,
		});
		return response.data;
	};

	const getReviewPkat = async (
		page: number,
		search: string,
		item: number
	) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/pkat-review/?page=${page}&item=${item}&search=${search}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getPkat = async (id: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/pkat/${id}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const comboActivityType = async () => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/jenis-kegiatan/?item=${100}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const comboAuditeType = async (idKegiatan: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/tipe-audit/?filter=[{"t":"exact","f":"detailJenisKegiatanId","v":"${idKegiatan}"}]`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getApproval = async (id: string) => {
		const response = await axios({
			method: 'GET',
			url: `${getBaseUrl()}/pkat-penyetuju/${id}/penyetuju`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getHistory = async (id: string) => {
		const response = await axios({
			method: 'GET',
			url: `${getBaseUrl()}/pkat/${id || ''}/riwayat`,
			headers: headersDefault,
		});
		return response.data;
	};

	return {
		getAllPkat,
		comboActivityType,
		comboAuditeType,
		getPkat,
		getHistory,
		getApproval,
		getReviewPkat,
	};
})();

export default pkatApi;
