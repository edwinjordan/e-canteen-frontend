import { getBaseUrl, headersDefault, headersMultipart } from '../utils/index';
import axios from 'axios';

const approvalApi = (() => {
	const BASE_URL = getBaseUrl();

	const getAllApproval = async (mode: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/pengaturan-penyetuju/${mode}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const submitApproval = async (mode: string, dataApproval: any) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/pengaturan-penyetuju/${mode}`,
			headers: headersDefault,
			data: dataApproval,
		});
		return response.data;
	};

	return {
		getAllApproval,
		submitApproval,
	};
})();

export default approvalApi;
