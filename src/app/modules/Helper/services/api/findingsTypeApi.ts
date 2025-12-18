import { getBaseUrl, headersDefault, headersMultipart } from '../utils/index';
import axios from 'axios';

const findingsTypeApi = (() => {
	const BASE_URL = getBaseUrl();

	const getAllFindingsType = async (
		search: string,
		page: number,
		rowsPerPage: number
	) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/tipe-temuan`,
			params: {
				search,
				page,
				item: rowsPerPage,
			},
			headers: headersDefault,
		});
		return response.data;
	};

	const createFindingType = async (dataForm: FindingsType) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/tipe-temuan/ `,
			headers: headersDefault,
			data: dataForm,
		});
		return response.data;
	};

	return {
		getAllFindingsType,
		createFindingType,
	};
})();

export default findingsTypeApi;
