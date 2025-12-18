import { getBaseUrl, headersDefault, headersMultipart } from '../utils/index';
import axios from 'axios';

const findingsRatingApi = (() => {
	const BASE_URL = getBaseUrl();

	const getAllFindingsRating = async (page: number, rowsPerPage: number) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/rating-temuan/?page=${page}&item=${rowsPerPage}`,
			headers: headersDefault,
		});
		return response.data;
	};

	return {
		getAllFindingsRating,
	};
})();

export default findingsRatingApi;
