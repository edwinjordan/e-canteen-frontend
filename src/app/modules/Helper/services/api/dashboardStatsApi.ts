import { getBaseUrl, headersDefault } from '../utils/index';
import axios from 'axios';

interface MonthlySales {
	month: number;
	month_name: string;
	year: number;
	total_sales: number;
}

interface TopProduct {
	product_id: string;
	product_name: string;
	variant_name: string;
	total_quantity: number;
	total_sales: number;
}

export interface DashboardStats {
	total_sales: number;
	total_transactions: number;
	total_customers: number;
	monthly_sales: MonthlySales[];
	top_products: TopProduct[];
}

export interface DashboardStatsResponse {
	error: boolean;
	message: string;
	data: DashboardStats;
}

const dashboardStatsApi = {
	/**
	 * Get dashboard statistics
	 * @param year - Year for monthly sales data (optional, defaults to current year)
	 * @returns Dashboard statistics including totals, monthly sales, and top products
	 */
	getStats: async (year?: number): Promise<DashboardStatsResponse> => {
		const BASE_URL = getBaseUrl();
		const queryParams = year ? `?year=${year}` : '';
		
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/dashboard/stats${queryParams}`,
			headers: headersDefault,
		});
		
		return response.data;
	},
};

export default dashboardStatsApi;
