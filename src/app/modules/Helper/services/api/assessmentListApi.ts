import { getBaseUrl, headersDefault, headersMultipart } from '../utils/index';
import axios from 'axios';

const assessmentListApi = (() => {
	const BASE_URL = getBaseUrl();

	const getAssesmentLists = async (
		id: string,
		page: number,
		item: number,
		year = new Date().getFullYear().toString()
	) => {
		const response = await axios({
			url: `${getBaseUrl()}/assessment-list/?audite=${id}&page=${page}&item=${item}&year=${year}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const planningAssessment = async (search: string, period?: string) => {
		let urladdress = `${getBaseUrl()}/assessment-list/?search=${search}`;
		if (period) {
			urladdress += `&year=${period}`;
		}
		const response = await axios({
			method: 'GET',
			url: urladdress,
			headers: headersDefault,
		});
		return response.data;
	};

	const getDetailAssessmentList = async (assesmentId: string) => {
		const response = await axios({
			method: 'GET',
			url: `${getBaseUrl()}/resiko-penilaian/${assesmentId}`,
			headers: headersDefault,
		});
		return response.data;
	};

	return {
		getAssesmentLists,
		planningAssessment,
		getDetailAssessmentList,
	};
})();

export default assessmentListApi;
