import Swal from 'sweetalert2';

export const alertAfterAction = (
	menu?: string,
	message?: string,
	status?: boolean,
	autoHeight?: boolean
) => {
	Swal.fire({
		heightAuto: autoHeight ? autoHeight : true,
		icon: status ? 'success' : 'error',
		iconColor: status ? '#30B76B' : '#DA3E33',
		title: menu ? menu : 'Success',
		html: `${message ? message : 'Somethings get wrong!'}`,
		timer: 2200,
		customClass: { icon: 'no-border' },
		confirmButtonText: 'OK',
		confirmButtonColor: '#133C69',
	});
};

export const createSuccess = (menu?: string, message?: string) => {
	Swal.fire({
		icon: 'success',
		iconColor: '#30B76B',
		title: menu ? menu : 'Success',
		html: `${message ? message : 'Successfully Created'}`,
		timer: 2200,
		customClass: { icon: 'no-border' },
		confirmButtonText: 'OK',
		confirmButtonColor: '#133C69',
	});
};

export const loginFail = (html?: string) => {
	Swal.fire({
		heightAuto: false,
		confirmButtonColor: '#133C69',
		confirmButtonText: 'OK',
		timer: 5000,
		icon: 'error',
		customClass: { icon: 'no-border' },
		html: html
			? `<span class="fw-bolder fs-4">Login Failed</br> <span class="fw-normal">${html}</span></b>`
			: '<span class="fw-bolder fs-4">Login Failed</br> <span class="fw-normal">Make sure fill with correct username and password!</span></b>',
	});
};
