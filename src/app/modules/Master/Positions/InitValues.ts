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
	active: any;
	code: string;
	descriptions: string;
}

export const formPositions: initialValues = {
	name: '',
	active: '1',
	code: '',
	descriptions: '',
};

export const ValidationPositions = Yup.object({
	name: Yup.string()
		.min(3, 'Too Short ! dan ini di custom')
		.required('Required'),
	active: Yup.string().required(),
	code: Yup.string().min(3, 'Too Short').required('Required'),
	descriptions: Yup.string().min(3, 'Too Short').required('Required'),
});

//ubah type formRiskCriteria setelah payload backend di camelCase
// export const formRiskCriteria: any = {
// 	name: '',
// 	isaktif: 0,
// 	kriteria_resiko: [],
// };
