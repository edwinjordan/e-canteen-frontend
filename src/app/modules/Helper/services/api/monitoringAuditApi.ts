import { getBaseUrl, headersDefault } from '../utils/index';
import axios from 'axios';

const monitoringAuditApi = (() => {
	const BASE_URL = getBaseUrl();

	const getGanttChart = async (year: number, type: string) => {
		const response = await axios({
			method: 'GET',
			url: `${getBaseUrl()}/pkat-monitoring/?periode=${year}&filter-type=${type}`,
			headers: headersDefault,
		});
		return response.data;
	};

	return {
		getGanttChart,
	};
})();

export default monitoringAuditApi;
