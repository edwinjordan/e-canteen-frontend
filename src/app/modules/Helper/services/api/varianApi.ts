import { getBaseUrl, headersDefault } from '../utils/index';
import axios from 'axios';

const varianApi = (() => {
	const BASE_URL = getBaseUrl();

	const getVarians = async (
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
			url: `${BASE_URL}/varian`,
			headers: headersDefault,
			params,
		});
		return response.data;
	};

	const getVarianById = async (id: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/varian/${id}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const createVarian = async (data: any) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/varian`,
			headers: headersDefault,
			data,
		});
		return response.data;
	};

	const updateVarian = async (id: string, data: any) => {
		const response = await axios({
			method: 'PUT',
			url: `${BASE_URL}/varian/${id}`,
			headers: headersDefault,
			data,
		});
		return response.data;
	};

	const deleteVarian = async (id: string) => {
		const response = await axios({
			method: 'DELETE',
			url: `${BASE_URL}/varian/${id}`,
			headers: headersDefault,
		});
		return response.data;
	};

	return {
		getVarians,
		getVarianById,
		createVarian,
		updateVarian,
		deleteVarian,
	};
})();

export default varianApi;
