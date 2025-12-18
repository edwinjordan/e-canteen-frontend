import { getBaseUrl, headersDefault } from '../utils/index';
import axios from 'axios';

const customerApi = (() => {
	const BASE_URL = getBaseUrl();

	const getCustomers = async (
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
			url: `${BASE_URL}/customer`,
			headers: headersDefault,
			params,
		});
		return response.data;
	};

	const getCustomerById = async (id: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/customer/${id}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const createCustomer = async (data: any) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/customer`,
			headers: headersDefault,
			data,
		});
		return response.data;
	};

	const updateCustomer = async (id: string, data: any) => {
		const response = await axios({
			method: 'PUT',
			url: `${BASE_URL}/customer/${id}`,
			headers: headersDefault,
			data,
		});
		return response.data;
	};

	const deleteCustomer = async (id: string) => {
		const response = await axios({
			method: 'DELETE',
			url: `${BASE_URL}/customer/${id}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getPendingCustomers = async (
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
			url: `${BASE_URL}/customer/pending`,
			headers: headersDefault,
			params,
		});
		return response.data;
	};

	return {
		getCustomers,
		getCustomerById,
		createCustomer,
		updateCustomer,
		deleteCustomer,
		getPendingCustomers,
	};
})();

export default customerApi;
