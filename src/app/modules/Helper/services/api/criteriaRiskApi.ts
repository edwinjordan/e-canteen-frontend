// import { headersMultipart } from '../../../Planning/CustomHelper';
import { getBaseUrl, headersDefault } from '../utils/index';
import axios from 'axios';

const criteriaRiskApi = (() => {
	const BASE_URL = getBaseUrl();

	const getAllRiskCriteria = async (
		page = 1,
		item = 25,
		search: string,
		sortValue: string
	) => {
		interface Props {
			page?: number;
			item?: number;
			search?: string;
			sort?: string;
		}
		const param: Props = {};
		param.item = item;
		param.page = page;
		if (search != '') param.search = search;
		if (sortValue != '') param.sort = sortValue;
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/kriteria-resiko-grup/`,
			headers: headersDefault,
			params: param,
		});
		return response.data;
	};

	const getRiskCriteria = async (id: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/kriteria-resiko-grup/${id}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const deleteRiskCriteria = async (id: string) => {
		const response = await axios({
			method: 'DELETE',
			url: `${BASE_URL}/kriteria-resiko-grup/${id}`,
			headers: headersDefault,
		});
		return response.data;
	};

	//   const createProgram = async () => {
	//     const response = await axios({
	//       method: "POST",
	//       url: `${BASE_URL}/audit-program-template`,
	//       headers: headersMultipart,
	//     });
	//     return response.data.data;
	//   };

	//   const updateProgram = async (programId: string, data: any) => {
	//     const response = await axios({
	//       method: "POST",
	//       url: `${BASE_URL}/audit-program-template/${programId}`,
	//       headers: headersMultipart,
	//       data,
	//     });
	//     return response.data;
	//   };

	//   const createProgramProcess = async (data: any) => {
	//     const response = await axios({
	//       method: "post",
	//       url: `${BASE_URL}/audit-proses-template/`,
	//       headers: headersMultipart,
	//       data,
	//     });
	//     return response.data;
	//   };

	return {
		getAllRiskCriteria,
		getRiskCriteria,
		deleteRiskCriteria,
	};
})();

export default criteriaRiskApi;
