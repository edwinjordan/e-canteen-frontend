import { getBaseUrl, headersDefault, headersMultipart } from '../utils/index';
import axios from 'axios';

const levelRiskApi = (() => {
	const BASE_URL = getBaseUrl();

	const getAllLevelRiskApi = async (
		search: string,
		page: number,
		item: number
	) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/level-resiko-grup/?page=${page}&item=${item}`,
			params: {
				search,
				page,
				item,
			},
			headers: headersDefault,
		});
		return response.data;
	};

	return {
		getAllLevelRiskApi,
	};
})();

export default levelRiskApi;
