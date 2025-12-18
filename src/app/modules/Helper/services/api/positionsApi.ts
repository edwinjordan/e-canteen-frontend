import { getBaseUrl, headersDefault, headersMultipart } from '../utils/index';
import axios from 'axios';

const positonsApi = (() => {
	const BASE_URL = getBaseUrl();
	const getPositionsComboBox = async () => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/positions/combobox`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getpositions = async (id: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/positions/${id}`, // masukkan endpoint show all(post)
			headers: headersDefault,
		});
		return response.data;
	};
	const getlPositionslist = async (page = 1, item = 25, search = '') => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/positions?page=${page}&item=${item}&search=${search}`,
			headers: headersDefault,
		});
		return response.data;
	};
	const handleSearch = async (search = '') => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/positions?search=${search}`,
			headers: headersDefault,
		});
		return response.data;
	};

	return {
		getpositions,
		handleSearch,
		getPositionsComboBox,
		getlPositionslist,
	};
})();

export default positonsApi;
