import { getBaseUrl, headersDefault, headersMultipart } from '../utils/index';
import axios from 'axios';

const statusRecomendationApi = (() => {
	const BASE_URL = getBaseUrl();
	const getStatusRecomendationComboBox = async () => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/status-rekomendasi?item=${2000}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getStatusRecomendation = async (id: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/status-rekomendasi/${id}`, // masukkan endpoint show all(post)
			headers: headersDefault,
		});
		return response.data;
	};
	const getlStatusRecomendationlist = async (
		page = 1,
		item = 25,
		search = ''
	) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/status-rekomendasi?page=${page}&item=${item}&search=${search}`,
			headers: headersDefault,
		});
		return response.data;
	};
	const handleSearch = async (search = '') => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/status-rekomendasi?search=${search}`,
			headers: headersDefault,
		});
		return response.data;
	};

	return {
		getStatusRecomendation,
		handleSearch,
		getStatusRecomendationComboBox,
		getlStatusRecomendationlist,
	};
})();

export default statusRecomendationApi;
