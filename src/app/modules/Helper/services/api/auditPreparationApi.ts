import { alertAfterAction } from '../../Alert/alertAfterAction';
import { getBaseUrl, headersDefault, headersMultipart } from '../utils/index';
import axios from 'axios';

const auditPreparationApi = (() => {
	const BASE_URL = getBaseUrl();

	const getPKATYear = async () => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/pkat-year/`,
			headers: headersDefault,
		});
		return response.data;
	};
	const getAuditStatus = async () => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/audit-status/`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getAllAuditPreparations = async (
		paginateProp?: any,
		filter?: any
	) => {
		if (typeof paginateProp != 'undefined') {
			filter = {
				...filter,
				...paginateProp,
			};
		}
		const response = await axios({
			url: `${BASE_URL}/audit-real/`,
			params: filter,
			method: 'GET',
			headers: headersDefault,
		});
		return response.data;
	};

	const getAllReviewAuditPreparation = async (
		page: number,
		item: number,
		search: string
	) => {
		const params = {
			page,
			item,
			search,
		};
		const response = await axios({
			url: `${BASE_URL}/audit-real-review/`,
			method: 'GET',
			headers: headersDefault,
			params,
		});
		return response.data;
	};

	const getApproverList = async (id: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/audit-real-penyetuju/${id}/penyetuju`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getHistoryAuditPreparation = async (id: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/audit-real/${id}/riwayat`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getDownloadFile = async (id: any, type: string) => {
		await axios({
			method: 'GET',
			url: `${BASE_URL}/audit-real/${id}/dokumen`,
			params: { type },
			headers: headersDefault,
		})
			.then((res) => {
				if (res?.data?.success && res?.data?.data?.length > 0) {
					const fileId = res?.data?.data[0]?.id
						? res?.data?.data[0]?.id
						: null;
					const fileName = res?.data?.data[0]?.auditJudul
						? res?.data?.data[0]?.auditJudul
						: 'Program Audit';
					const typeFile =
						type == 'AuditReal'
							? 'Assignment Letter'
							: 'Audit Program';
					if (fileId) {
						axios({
							method: 'GET',
							url: `${BASE_URL}/audit-real/${id}/dokumen/${fileId}`,
							params: { action: 'download' },
							headers: headersDefault,
							responseType: 'arraybuffer',
						})
							.then((response) => {
								// Create blob link to download
								const file = new Blob([response.data], {
									type: 'application/pdf',
								});
								const fileURL = URL.createObjectURL(file);
								const link = document.createElement('a');
								link.href = fileURL;
								link.setAttribute(
									'download',
									`${typeFile} - ${fileName}`
								);
								link.setAttribute('target', `_blank`);
								// Append to html link element page
								document.body.appendChild(link);
								// Start download
								link.click();
							})
							.catch(() =>
								alertAfterAction(
									'Unknow Document',
									'File not found!',
									false
								)
							);
					}
				}
			})
			.catch(() =>
				alertAfterAction('Unknow Document', 'File not found!', false)
			);
	};

	return {
		getPKATYear,
		getAuditStatus,
		getAllAuditPreparations,
		getAllReviewAuditPreparation,
		getHistoryAuditPreparation,
		getApproverList,
		getDownloadFile,
	};
})();

export default auditPreparationApi;
