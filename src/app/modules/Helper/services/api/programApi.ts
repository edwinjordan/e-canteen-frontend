import { headersMultipart } from './../../../Planning/CustomHelper';
import { getBaseUrl, headersDefault } from './../utils/index';
import axios from 'axios';

const programApi = (() => {
	const BASE_URL = getBaseUrl() as string;

	const getProgram = async (programId: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/audit-program-template/${programId}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const getProgramsList = async (page: number, search = '') => {
		const filter = search != '' ? `&search=${search}` : search;
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/audit-program-template/?page=${page}${filter}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const deleteProgramList = async (id: string) => {
		const response = await axios({
			method: 'DELETE',
			url: `${BASE_URL}/audit-program-template/${id}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const createProgram = async (data: any) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/audit-program-template`,
			headers: headersDefault,
			data,
		});

		return response.data;
	};

	const updateProgram = async (programId: string, data: any) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/audit-program-template/${programId}`,
			headers: headersDefault,
			data,
		});
		return response.data;
	};

	const deleteProgram = async (programId: string) => {
		const response = await axios({
			method: 'DELETE',
			url: `${BASE_URL}/audit-program-template/${programId}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const createProgramProcess = async (data: any) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/audit-proses-template/`,
			headers: headersMultipart,
			data,
		});
		return response.data;
	};

	const updateProgramProcess = async (processId: string, data: any) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/audit-proses-template/${processId}`,
			headers: headersMultipart,
			data,
		});
		return response.data;
	};

	const deleteProgramProcess = async (processId: string) => {
		const response = await axios({
			method: 'DELETE',
			url: `${BASE_URL}/audit-proses-template/${processId}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const createProgramRisk = async (data: any) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/audit-resiko-template/`,
			headers: headersMultipart,
			data,
		});
		return response.data;
	};

	const updateProgramRisk = async (riskId: string, data: any) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/audit-resiko-template/${riskId}`,
			headers: headersMultipart,
			data,
		});
		return response.data;
	};

	const deleteProgramRisk = async (riskId: string) => {
		const response = await axios({
			method: 'DELETE',
			url: `${BASE_URL}/audit-resiko-template/${riskId}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const createProgramControl = async (data: any) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/audit-control-template/`,
			headers: headersMultipart,
			data,
		});
		return response.data;
	};

	const updateProgramControl = async (controlId: string, data: any) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/audit-control-template/${controlId}`,
			headers: headersMultipart,
			data,
		});
		return response.data;
	};

	const deleteProgramControl = async (controlId: string) => {
		const response = await axios({
			method: 'DELETE',
			url: `${BASE_URL}/audit-control-template/${controlId}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const createProgramProcedure = async (data: any) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/audit-prosedur-template/`,
			headers: headersMultipart,
			data,
		});
		return response.data;
	};

	const updateProgramProcedure = async (procedurId: string, data: any) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/audit-prosedur-template/${procedurId}`,
			headers: headersMultipart,
			data,
		});
		return response.data;
	};

	const deleteProgramProcedure = async (procedurId: string) => {
		const response = await axios({
			method: 'DELETE',
			url: `${BASE_URL}/audit-prosedur-template/${procedurId}`,
			headers: headersDefault,
		});
		return response.data;
	};

	return {
		getProgram,
		getProgramsList,
		deleteProgramList,
		createProgram,
		updateProgram,
		deleteProgram,
		createProgramProcess,
		updateProgramProcess,
		deleteProgramProcess,
		createProgramRisk,
		updateProgramRisk,
		deleteProgramRisk,
		createProgramControl,
		updateProgramControl,
		deleteProgramControl,
		createProgramProcedure,
		updateProgramProcedure,
		deleteProgramProcedure,
	};
})();

export default programApi;
