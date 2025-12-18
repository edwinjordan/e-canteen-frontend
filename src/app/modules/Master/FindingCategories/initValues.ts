import * as Yup from 'yup';

// eslint-disable-next-line no-var
export var url = import.meta.env.VITE_API_URL;

export const items = JSON.parse(
	localStorage.getItem(`kt-auth-react-v`) || '{"accessToken":""}'
);

export const token = items.accessToken;

export const headers = {
	'Content-Type': 'application/json',
	Authorization: `Bearer ${token}`,
};

export const headersMultipart = {
	'Content-Type': 'multipart/application',
	Authorization: `Bearer ${token}`,
};

// eslint-disable-next-line @typescript-eslint/naming-convention
export interface initialValues {
	id: string;
	kode: string;
	nama: string;
	isaktif: string;
}

export const formFindingCategories: initialValues = {
	id: '',
	kode: '',
	nama: '',
	isaktif: '1',
};

export const validateionCategories = Yup.object({
	kode: Yup.string()
		.min(3, 'Code must be at least 3 characters')
		.required('required'),
	nama: Yup.string().required('required'),
});
