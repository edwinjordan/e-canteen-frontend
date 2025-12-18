import * as Yup from 'yup';

export const years: number[] = [
	2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026,
];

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

export const getCurrentYear = new Date().getFullYear();

// eslint-disable-next-line @typescript-eslint/naming-convention
export interface initialValues {
	name: string;
	isaktif: '0' | '1' | '';
	parent: string;
	kode: string;
	kepalaAudite: string;
}

export const formAudite: initialValues = {
	name: '',
	isaktif: '1',
	parent: '',
	kode: '',
	kepalaAudite: '',
};

export const ValidationAudite = Yup.object({
	name: Yup.string().min(3, 'Min 3 Character!').required('Required!'),
	isaktif: Yup.string().required('Required!'),
	kode: Yup.string().min(3, 'Min 3 Character!').required('Required!'),
	kepalaAudite: Yup.string().min(1).required('Required!'),
	parent: Yup.string().notRequired(),
});

//ubah type formRiskCriteria setelah payload backend di camelCase
export const formRiskCriteria: any = {
	name: '',
	isaktif: 0,
	kriteria_resiko: [],
};
