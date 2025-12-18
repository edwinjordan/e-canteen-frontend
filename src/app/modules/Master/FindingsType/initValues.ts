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
	kategoriId: string;
	isaktif: string;
}

export const formFindingFindingTypes: initialValues = {
	id: '',
	kode: '',
	nama: '',
	kategoriId: '',
	isaktif: '1',
};

export const validateionFindingTypes = Yup.object({
	kode: Yup.string().required('Code is a required field'),
	nama: Yup.string().required('Name is a required field'),
	kategoriId: Yup.string().required('Finding category is a required field'),
});
