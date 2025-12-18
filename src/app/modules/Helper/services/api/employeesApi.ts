import { getBaseUrl, headersDefault } from '../utils/index';
import axios from 'axios';

const employeesApi = (() => {
	const BASE_URL = getBaseUrl();

	const getAllEmployees = async (
		page: number,
		item: number,
		search: string,
		sortValue: any
	) => {
		interface Props {
			page?: number;
			item?: number;
			search?: string;
			sort?: string;
		}
		const param: Props = {};
		param.item = item;
		param.page = page;
		if (search != '') param.search = search;
		if (sortValue != '') param.sort = sortValue;
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/pegawai/`,
			headers: headersDefault,
			params: param,
		});
		return response.data;
	};

	const getAuditor = async () => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/auditor/?item=100`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getEmployee = async (id: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/pegawai/${id}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getUserProfile = async (id: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/pegawai/${id}`,
			headers: headersDefault,
		});
		return response.data;
	};

	return {
		getAllEmployees,
		getAuditor,
		getEmployee,
		getUserProfile,
	};
})();

export default employeesApi;
