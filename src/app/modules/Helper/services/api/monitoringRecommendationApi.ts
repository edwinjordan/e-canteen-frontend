import { getBaseUrl, headersDefault, headersMultipart } from '../utils/index';
import axios from 'axios';

const monitoringRecommendationApi = (() => {
	const BASE_URL = getBaseUrl();

	const getMonitoringRecommendations = async (page: number, item: number) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/monitoring-rekomendasi/?page=${page}&?item=${item}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getMonitoringRecommendation = async (id: string, scope: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/monitoring-rekomendasi/${scope}/${id}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const updateMonitoringRecommendation = async ({
		id,
		scope,
		data,
		action,
	}: {
		id: string;
		scope: string;
		data: any;
		action: string;
	}) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/monitoring-rekomendasi/${scope}/${id}${
				action ? `?action=${action}` : ''
			}`,
			headers: headersMultipart,
			data,
		});
		return response.data;
	};

	const approverRecommendation = async (id?: string, scope?: string) => {
		const url =
			scope == 'internal'
				? 'audit-real-penyetuju'
				: 'audit-eksternal-penyetuju';
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/${url}/${id}/penyetuju`,
			headers: headersDefault,
		});
		return response.data;
	};

	const historyRecommendation = async (id?: string, scope?: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/monitoring-rekomendasi/${scope}/${id}/riwayat`,
			headers: headersDefault,
		});
		return response.data;
	};

	return {
		getMonitoringRecommendations,
		getMonitoringRecommendation,
		updateMonitoringRecommendation,
		historyRecommendation,
		approverRecommendation,
	};
})();

export default monitoringRecommendationApi;
