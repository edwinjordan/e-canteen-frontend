import { getBaseUrl, headersDefault, headersMultipart } from '../utils/index';
import axios from 'axios';

const accessPermissionApi = (() => {
	const BASE_URL = getBaseUrl();

	const getAllAccessPermissions = async (
		currentPage?: number | null,
		rowPerPage?: number | null,
		search?: string | null,
		noPaging?: number | null
	) => {
		let params: any = {
			page: currentPage,
			item: rowPerPage,
		};
		if (noPaging == 1) {
			params = {
				'no-paging': noPaging,
			};
		}
		if (search) params.search = search;

		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/role`,
			params,
			headers: headersDefault,
		});
		return response.data;
	};

	const getAllMenuTree = async (roleId?: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/role-menu/${roleId}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const createOrUpdateAccessPermission = async (
		dataForm: any,
		id?: string
	) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/hak-akses/${id ? id : ''}`,
			headers: headersDefault,
			data: dataForm,
		});
		return response.data;
	};

	return {
		getAllAccessPermissions,
		createOrUpdateAccessPermission,
		getAllMenuTree,
	};
})();

export default accessPermissionApi;
