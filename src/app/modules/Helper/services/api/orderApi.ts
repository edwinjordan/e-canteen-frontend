import { getBaseUrl, headersDefault } from '../utils/index';
import axios from 'axios';

const orderApi = (() => {
	const BASE_URL = getBaseUrl();

	// Get all orders with optional filters
	const getOrders = async (
		status?: number,
		limit?: number,
		offset?: number,
		name?: string,
		startDate?: string,
		endDate?: string
	) => {
		const params: any = {};
		if (status !== undefined) {
			params.status = status;
		}
		if (limit !== undefined) {
			params.limit = limit;
		}
		if (offset !== undefined) {
			params.offset = offset;
		}
		if (name) {
			params.name = name;
		}
		if (startDate) {
			params.start_date = startDate;
		}
		if (endDate) {
			params.end_date = endDate;
		}

		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/order_report`,
			headers: headersDefault,
			params,
		});
		return response.data;
	};

	// Get order by ID with details
	const getOrderById = async (orderId: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/order/detail/${orderId}`,
			headers: headersDefault,
		});
		return response.data;
	};

	// Create new order
	const createOrder = async (data: {
		order_customer_id: string;
		order_address_id?: string;
		order_delivery_type: string;
		order_notes?: string;
		temp_cart_order_id?: string;
		order_inv_number?: string;
	}) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/order`,
			headers: headersDefault,
			data,
		});
		return response.data;
	};

	// Get order details
	const getOrderDetails = async () => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/order_detail`,
			headers: headersDefault,
		});
		return response.data;
	};

	// Cancel order
	const cancelOrder = async (orderId: string, cancelNotes: string) => {
		const response = await axios({
			method: 'PUT',
			url: `${BASE_URL}/order_canceled/${orderId}`,
			headers: headersDefault,
			data: {
				order_cancel_notes: cancelNotes,
			},
		});
		return response.data;
	};

	// Process order (Kasir only)
	const processOrder = async (orderId: string) => {
		const response = await axios({
			method: 'PUT',
			url: `${BASE_URL}/kasir/order_processed/${orderId}`,
			headers: headersDefault,
			data: {
				order_status: 2,
			},
		});
		return response.data;
	};

	// Finish order (Kasir only)
	const finishOrder = async (orderId: string) => {
		const response = await axios({
			method: 'PUT',
			url: `${BASE_URL}/kasir/order_finished/${orderId}`,
			headers: headersDefault,
			data: {
				order_status: 1,
			},
		});
		return response.data;
	};

	// Get order report by date range
	const getOrderReport = async (startDate?: string, endDate?: string) => {
		const params: any = {};
		if (startDate) {
			params.start_date = startDate;
		}
		if (endDate) {
			params.end_date = endDate;
		}

		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/order_report`,
			headers: headersDefault,
			params,
		});
		return response.data;
	};

	return {
		getOrders,
		getOrderById,
		createOrder,
		getOrderDetails,
		cancelOrder,
		processOrder,
		finishOrder,
		getOrderReport,
	};
})();

export default orderApi;
