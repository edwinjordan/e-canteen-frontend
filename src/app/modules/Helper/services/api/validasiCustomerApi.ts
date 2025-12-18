import { getBaseUrl, headersDefault } from '../utils/index';
import axios from 'axios';

const validasiCustomerApi = (() => {
	const BASE_URL = getBaseUrl();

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

	const approveCustomer = async (id: string) => {
		const response = await axios({
			method: 'PUT',
			url: `${BASE_URL}/customer/${id}/approve`,
			headers: headersDefault,
		});
		return response.data;
	};

	const rejectCustomer = async (id: string) => {
		const response = await axios({
			method: 'PUT',
			url: `${BASE_URL}/customer/${id}/reject`,
			headers: headersDefault,
		});
		return response.data;
	};

	return {
		getPendingCustomers,
		approveCustomer,
		rejectCustomer,
	};
})();

export default validasiCustomerApi;
