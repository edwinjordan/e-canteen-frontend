import { getBaseUrl, headersDefault } from '../utils/index';
import axios from 'axios';

const ratlrApi = (() => {
	const BASE_URL = getBaseUrl();

	const getRatlrList = async (page: number, item: number) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/ratlr?page=${page}&item=${item}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getRatrl = async (ratlrId: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/ratlr/${ratlrId}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const updateDueDate = async (
		tindaklanjutId: string,
		data: { duedate: string }
	) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/tindak-lanjut/${tindaklanjutId}?action=duedate`,
			headers: headersDefault,
			data,
		});
		return response.data;
	};

	const addPic = async (tindaklanjutId: string, data: { pic: string }) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/ratlr/${tindaklanjutId}/pic`,
			headers: headersDefault,
			data,
		});
		return response.data;
	};

	const deletePic = async (tindaklanjutId: string, picId: string) => {
		const response = await axios({
			method: 'DELETE',
			url: `${BASE_URL}/ratlr/${tindaklanjutId}/pic/${picId}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const submitApproval = async (ratlrId: string, data: any) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/ratlr/${ratlrId}/approval?action=submit`,
			headers: headersDefault,
			data,
		});
		return response.data;
	};

	async function getDocs(auditId: string, download = false) {
		const url = download
			? `${BASE_URL}/ratlr/${auditId}/dokumen?action=download`
			: `${BASE_URL}/ratlr/${auditId}/dokumen`;

		const response = await axios({
			method: 'GET',
			url,
			headers: headersDefault,
			responseType: download ? 'blob' : 'json',
		});
		return response.data;
	}

	const uploadDoc = async (ratlrId: string, data: any) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/ratlr/${ratlrId}/dokumen`,
			headers: headersDefault,
			data,
		});
		return response.data;
	};

	const showDoc = async (ratlrId: string, docId: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/ratlr/${ratlrId}/dokumen/${docId}`,
			headers: headersDefault,
			responseType: 'arraybuffer',
		});
		return response.data;
	};

	return {
		getRatlrList,
		getRatrl,
		updateDueDate,
		addPic,
		deletePic,
		submitApproval,
		getDocs,
		uploadDoc,
		showDoc,
	};
})();

export default ratlrApi;
