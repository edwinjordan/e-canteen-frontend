import { getBaseUrl, headersDefault, headersMultipart } from '../utils/index';
import axios from 'axios';

const activityTypeApi = (() => {
	const BASE_URL = getBaseUrl();

	const getAllActivityType = async (
		search: string,
		page: number,
		item: number
	) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/jenis-kegiatan/?page=${page}&item=${item}`,
			headers: headersDefault,
			params: {
				search,
				page,
				item,
			},
		});
		return response.data;
	};

	const getDetailType = async (id: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/jenis-kegiatan/${id}`,
			headers: headersDefault,
		});
		return response.data;
	};

	return {
		getAllActivityType,
		getDetailType,
	};
})();

export default activityTypeApi;
