import { getBaseUrl, headersDefault } from '../utils/index';
import axios from 'axios';

const categoryApi = (() => {
	const BASE_URL = getBaseUrl();

	const getCategories = async (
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
			url: `${BASE_URL}/category`,
			headers: headersDefault,
			params,
		});
		return response.data;
	};

	const getCategoryById = async (id: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/category/${id}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const createCategory = async (data: any) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/category`,
			headers: headersDefault,
			data,
		});
		return response.data;
	};

	const updateCategory = async (id: string, data: any) => {
		const response = await axios({
			method: 'PUT',
			url: `${BASE_URL}/category/${id}`,
			headers: headersDefault,
			data,
		});
		return response.data;
	};

	const deleteCategory = async (id: string) => {
		const response = await axios({
			method: 'DELETE',
			url: `${BASE_URL}/category/${id}`,
			headers: headersDefault,
		});
		return response.data;
	};

	return {
		getCategories,
		getCategoryById,
		createCategory,
		updateCategory,
		deleteCategory,
	};
})();

export default categoryApi;
