import { getBaseUrl, headersDefault } from '../utils/index';
import axios from 'axios';

const productApi = (() => {
	const BASE_URL = getBaseUrl();

	const getProducts = async (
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
			url: `${BASE_URL}/products`,
			headers: headersDefault,
			params,
		});
		return response.data;
	};

	const getProductById = async (id: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/products/${id}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const createProduct = async (data: any) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/products`,
			headers: headersDefault,
			data,
		});
		return response.data;
	};

	const updateProduct = async (id: string, data: any) => {
		const response = await axios({
			method: 'PUT',
			url: `${BASE_URL}/products/${id}`,
			headers: headersDefault,
			data,
		});
		return response.data;
	};

	const deleteProduct = async (id: string) => {
		const response = await axios({
			method: 'DELETE',
			url: `${BASE_URL}/products/${id}`,
			headers: headersDefault,
		});
		return response.data;
	};

	return {
		getProducts,
		getProductById,
		createProduct,
		updateProduct,
		deleteProduct,
	};
})();

export default productApi;
