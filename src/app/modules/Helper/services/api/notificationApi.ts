import { getBaseUrl, headersDefault } from '../utils/index';
import axios from 'axios';


export interface NotificationData {
	id: string;
	title: string;
	body: string;
}

export interface NotificationPage {
	currentPage: number;
	totalPage: number;
	totalRows: number;
	perPage: number;
}

export interface NotificationResponse {
	code: number;
	success: boolean;
	message: string;
	data: NotificationData[];
	page: NotificationPage;
}

const notificationApi = (() => {
	const BASE_URL = getBaseUrl();

	const getNotificationApi = async (
		pageParam = 1,
		itemParam = 5
	): Promise<NotificationResponse> => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/notifications`,
			headers: headersDefault,
			params: {
				page: pageParam,
				limit: itemParam
			}
		});
		return response.data;
	};

	const getNotificationDetail = async (id: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/notifications/${id}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const setTokenFcm = async (userId: string, fcmTokenClient: string) => {
		const response = await axios({
			method: 'PUT',
			url: `${BASE_URL}/user/fcm`,
			headers: headersDefault,
			data: {
				user_id: userId,
				fcm_token: fcmTokenClient,
			},
		});
		return response.data;
	};

	const getUnreadCount = async () => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/notifications/unread-count/user/all_data`,
			headers: headersDefault,
		});
		return response.data;
	};

	return {
		getNotificationApi,
		getNotificationDetail,
		setTokenFcm,
		getUnreadCount,
	};
})();

export default notificationApi;
