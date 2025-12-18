import { getBaseUrl, headersDefault } from '../utils/index';
import axios from 'axios';

const majorApi = (() => {
	const BASE_URL = getBaseUrl();

	const getMajors = async (
		page?: number,
		item?: number,
		search?: string,
		sort?: string
	) => {
		const params: any = {};
		if (search) {
			params.search = search ?? '';
		}
		if (sort) {
			params.sort = sort ?? '';
		}
		params.page = page ?? 1;
		params.item = item ?? 25;

		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/major`,
			headers: headersDefault,
			params,
		});
		return response.data;
	};

	const getMajorById = async (id: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/major/${id}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const createMajor = async (data: any) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/major`,
			headers: headersDefault,
			data,
		});
		return response.data;
	};

	const updateMajor = async (id: string, data: any) => {
		const response = await axios({
			method: 'PUT',
			url: `${BASE_URL}/major/${id}`,
			headers: headersDefault,
			data,
		});
		return response.data;
	};

	const deleteMajor = async (id: string) => {
		const response = await axios({
			method: 'DELETE',
			url: `${BASE_URL}/major/${id}`,
			headers: headersDefault,
		});
		return response.data;
	};

	return {
		getMajors,
		getMajorById,
		createMajor,
		updateMajor,
		deleteMajor,
	};
})();

export default majorApi;
