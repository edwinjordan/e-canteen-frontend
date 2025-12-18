import { getBaseUrl, headersDefault, headersMultipart } from '../utils/index';
import axios from 'axios';

const auditeesApi = (() => {
	const BASE_URL = getBaseUrl();

	const createProgram = async () => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/audit-program-template`,
			headers: headersMultipart,
		});
		return response.data.data;
	};

	const getProgramsList = async (page: number) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/audit-program-template/?page=${page}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const deleteProgramList = async (id: string) => {
		const response = await axios({
			method: 'DELETE',
			url: `${BASE_URL}/audit-program-template/${id}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getAuditeeslist = async (
		page?: number,
		item?: number,
		search?: string,
		sort?: string
	) => {
		const params: any = {};
		if (search) {
			params.search = search ?? '';
		}
		if (sort) {
			params.sort = sort ?? '';
		}
		params.page = page ?? 25;
		params.item = item ?? 1;

		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/audite`,
			headers: headersDefault,
			params,
		});
		return response.data;
	};

	const getAllAuditeeslist = async () => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/audite`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getAuditeesComboBox = async () => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/audite?item=${2000}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getAudite = async (idAudite: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/audite/${idAudite}`, // masukkan endpoint show all(post)
			headers: headersDefault,
		});
		return response.data;
	};

	const deleteAudite = async (idAudite: string) => {
		const response = await axios({
			method: 'DELETE',
			url: `${BASE_URL}/audite/${idAudite}`, // masukkan endpoint show all(post)
			headers: headersDefault,
		});
		return response.data;
	};

	const getStaffs = async () => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/pegawai?sort=id.desc-name.asc&item=100`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getAuditor = async () => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/auditor/`,
			headers: headersDefault,
			// filter = [{ t: 'exact', f: 'isauditor', v: '1' }],
		});
		return response.data;
	};

	const auditeesSearch = async (search = '') => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/audite?search=${search}`,
			headers: headersDefault,
		});
		return response.data;
	};

	return {
		createProgram,
		getProgramsList,
		deleteProgramList,
		getAuditeeslist,
		getAuditeesComboBox,
		getAudite,
		deleteAudite,
		getStaffs,
		auditeesSearch,
		getAllAuditeeslist,
		getAuditor,
	};
})();

export default auditeesApi;
