import { getBaseUrl, headersDefault, headersMultipart } from '../utils/index';
import axios from 'axios';

const auditRealApi = (() => {
	const BASE_URL = getBaseUrl();

	const getAllAuditReals = async (page: number) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/audit-real/?page=${page}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getAuditReal = async (auditRealId: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/audit-real/${auditRealId}`,
			headers: headersDefault,
		});
		return response.data.data;
	};

	const deleteAuditReal = async (auditRealId: string) => {
		const response = await axios({
			method: 'DELETE',
			url: `${BASE_URL}/audit-real/${auditRealId}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const createAuditReal = async (formData: any) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/audit-real/`,
			headers: headersMultipart,
			data: formData,
		});
		return response.data;
	};

	const getAuditor = async (auditRealId: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/audit-real/${auditRealId}/auditor`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getComboAuditor = async (auditRealId: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/audit-real/${auditRealId}/combo-auditor`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getAuditorOptions = async () => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/auditor/`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getAuditRealProgram = async (auditRealId: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/audit-real/${auditRealId}/program`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getDocuments = async (auditRealId: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/audit-real/${auditRealId}/dokumen`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getProcess = async (auditRealId: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/audit-real/${auditRealId}/program?action=review`,
			headers: headersDefault,
		});
		return response.data.data;
	};

	const approveReal = async (auditRealId: string) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/audit-real/${auditRealId}/approval`,
			headers: headersMultipart,
		});
		return response.data;
	};

	return {
		getAllAuditReals,
		getAuditReal,
		getAuditor,
		getAuditRealProgram,
		deleteAuditReal,
		createAuditReal,
		getDocuments,
		getProcess,
		approveReal,
		getAuditorOptions,
		getComboAuditor,
	};
})();

export default auditRealApi;
