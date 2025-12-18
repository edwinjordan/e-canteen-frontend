import { getBaseUrl, headersDefault } from '../utils/index';
import axios from 'axios';

const employeeApi = (() => {
	const BASE_URL = getBaseUrl();

	const getEmployees = async (query: string, page = 1) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/pegawai/?item=15&page=${page}&search=${query}`,
			headers: headersDefault,
		});
		return response.data;
	};
	return {
		getEmployees,
	};
})();

export default employeeApi;
