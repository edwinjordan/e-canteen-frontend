import axios from 'axios';
import Swal from 'sweetalert2';
import { headersDefault, headersMultipart } from '../services/utils';
import { alertAfterAction } from '../Alert/alertAfterAction';
import { DeleteType, SaveType } from './service';

export const saveHelper = (configs: SaveType) => {
	// set default
	const defaultConfigs = {
		url: configs.url,
		data: configs.dataForm,
		method: configs.method || 'POST',
		confirm: configs.confirm || false,
		multipart: configs.multipart || true,
		message:
			configs.message ||
			`Are you sure, want to <i class="fw-bolder">save</i> data?`,
		callback: (arg: any) => {},
	};

	// append config
	configs = {
		...defaultConfigs,
		...configs,
	};

	// trigger save
	const doSave = async (_configs: any) => {
		await axios({
			url: _configs.url,
			method: _configs.method || 'POST',
			headers: _configs.multipart ? headersMultipart : headersDefault,
			data: _configs.dataForm,
		})
			.then((res) => {
				alertAfterAction(
					res?.status ? 'Save Success' : 'Failed',
					res?.status
						? 'Success to save data.'
						: res?.data?.message ??
								'Failed to save data <br> Please Fill All Form',
					res?.data
				);
				configs.callback(res?.data);
			})
			.catch((err) => {
				configs.callback(err?.data);
			});
	};

	// set confirm method
	if (configs.confirm) {
		Swal.fire({
			icon: 'warning',
			title: '<strong>Save Data</strong>',
			html: configs.message,
			buttonsStyling: false,
			showCancelButton: true,
			confirmButtonText: 'Yes, save it',
			cancelButtonText: 'No, cancel',
			reverseButtons: true,
			customClass: {
				cancelButton: 'btn btn-sm btn-outline btn-outline-primary',
				confirmButton: 'btn btn-sm btn-primary',
			},
		}).then((action) => {
			if (action.isConfirmed) doSave(configs);
		});
	} else {
		doSave(configs);
	}
};

export const deleteHelper = (configs: DeleteType) => {
	// set default
	const defaultConfigs = {
		url: configs.url,
		confirm: configs.confirm || true,
		message:
			configs.message ||
			`<span class="text-danger fw-semibold">Deleted</span> data won't be able to revert!`,
		callback: (arg: any) => {},
	};

	// append config
	configs = {
		...defaultConfigs,
		...configs,
	};

	const doDelete = async (_configs: any) => {
		await axios({
			method: 'DELETE',
			url: _configs.url,
			headers: headersDefault,
		})
			.then((res) => {
				alertAfterAction(
					'Delete Succes',
					res?.data?.message,
					res?.data?.success
				);
				configs.callback(res?.data);
			})
			.catch(() => {
				alertAfterAction('Audite Type', 'Somethings Wrong!', false);
			});
	};

	// set confirm method
	if (configs.confirm) {
		Swal.fire({
			icon: 'warning',
			iconColor: '#d9214e',
			title: 'Are you sure?',
			html: configs.message,
			buttonsStyling: false,
			showCancelButton: true,
			confirmButtonText: 'Yes, delete it!',
			cancelButtonText: 'No, cancel',
			customClass: {
				cancelButton: 'btn btn-sm btn-outline btn-outline-primary',
				confirmButton: 'btn btn-sm btn-danger',
			},
		}).then((action) => {
			if (action.isConfirmed) doDelete(configs);
		});
	} else {
		doDelete(configs);
	}
};
