export const formCustomer = {
	customer_id: '',
	customer_code: '',
	customer_name: '',
	customer_gender: 'L',
	customer_phonenumber: '',
	customer_email: '',
	customer_dob: '',
	customer_class: '',
	customer_major_id: '',
	customer_status: 1,
};

export const initialValues = formCustomer;

export const headersMultipart = {
	'Content-Type': 'multipart/form-data',
};

export const genderOptions = [
	{ value: 'L', label: 'Laki-laki' },
	{ value: 'P', label: 'Perempuan' },
];
