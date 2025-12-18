import { getBaseUrl, headersDefault, headersMultipart } from '../utils/index';
import axios from 'axios';

const riskAssessmentApi = (() => {
	const BASE_URL = getBaseUrl();

	const getRiskAssessment = async (year: number, audite: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/resiko-penilaian?tahun=${year}&audite=${audite}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getCriteriaOption = async () => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/kriteria-resiko-grup-active`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getLevelResiko = async (id: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/level-resiko-grup/${id}`,
			headers: headersDefault,
		});
		return response.data;
	};
	const getLevelResikoActive = async () => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/level-resiko-grup-active`,
			headers: headersDefault,
		});
		return response.data;
	};

	return {
		getRiskAssessment,
		getCriteriaOption,
		getLevelResiko,
		getLevelResikoActive,
	};
})();

export default riskAssessmentApi;
