import { getBaseUrl, headersDefault, headersMultipart } from '../utils/index';
import axios from 'axios';

const findingCategoriesApi = (() => {
	const BASE_URL = getBaseUrl();

	const getFindingCategorieslist = async (
		search: string,
		page: number,
		item: number
	) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/kategori-temuan`,
			headers: headersDefault,
			params: {
				search,
				page,
				item,
			},
		});
		return response.data;
	};

	const comboFindingCategories = async () => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/kategori-temuan/combobox`,
			headers: headersDefault,
		});
		return response?.data?.data;
	};

	return {
		getFindingCategorieslist,
		comboFindingCategories,
	};
})();

export default findingCategoriesApi;
