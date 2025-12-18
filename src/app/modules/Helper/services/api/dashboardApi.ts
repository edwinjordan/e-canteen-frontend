import { getBaseUrl, headersDefault } from '../utils/index';
import axios from 'axios';

const dashboardApi = (() => {
	const BASE_URL = getBaseUrl();

	const getAllContentDashboard = async (year: number) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/dashboard/?year=${year}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getFilterItemsComboInternal = async () => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/dashboard/combo-internal`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getFilterItemsComboInternalExternal = async () => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/dashboard/combo-internal-eksternal`,
			headers: headersDefault,
		});

		return response.data;
	};

	const getAssignmentOnProgress = async (
		year: number,
		id: string | string[]
	) => {
		if (id == null) {
			return;
		}
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/dashboard/penugasan-on-progress/?year=${year}&filter=${id}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getPlanningAndRealization = async (
		year: number,
		id: string | string[]
	) => {
		if (id == null) {
			return;
		}
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/dashboard/perencanaan-realisasi/?year=${year}&filter=${id}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getFoundRating = async (year: number, id: string | string[]) => {
		if (id == null) {
			return;
		}
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/dashboard/rating-temuan/?year=${year}&filter=${id}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getFollowupMonitoring = async (
		year: number,
		id: string | string[]
	) => {
		if (id == null) {
			return;
		}
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/dashboard/tindaklanjut-rekomendasi/?year=${year}&filter=${id}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getFollowupAgging = async (year: number, id: string | string[]) => {
		if (id == null) {
			return;
		}
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/dashboard/aging-tindaklanjut/?year=${year}&filter=${id}`,
			headers: headersDefault,
		});
		return response.data;
	};

	return {
		getAllContentDashboard,
		getFilterItemsComboInternal,
		getFilterItemsComboInternalExternal,
		getAssignmentOnProgress,
		getPlanningAndRealization,
		getFoundRating,
		getFollowupMonitoring,
		getFollowupAgging,
	};
})();

export default dashboardApi;
