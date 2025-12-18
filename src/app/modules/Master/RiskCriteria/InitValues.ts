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
	isaktif: any;
	kriteriaResiko: [
		{
			id: string;
			name: string;
			bobot: number;
			isaktif: number;
		}
	];
}

export const formRiskCriteria: initialValues = {
	name: '',
	isaktif: 0,
	kriteriaResiko: [
		{
			id: '',
			name: '',
			bobot: 0,
			isaktif: 0,
		},
	],
};

export const ValidationRiskCriteria = Yup.object({
	name: Yup.string().required('Required!'),
	isaktif: Yup.number().required('Required!'),
	kriteriaResiko: Yup.array().of(
		Yup.object({
			name: Yup.string()
				.min(3, 'minimal 3 character')
				.required('Required!'),
			bobot: Yup.number()
				.min(1, 'must be greater than or equal to 1')
				.max(100)
				.required('Required!'),
			isaktif: Yup.number().min(0).max(1).required('Required!'),
		})
	),
});
