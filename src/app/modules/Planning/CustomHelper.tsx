export const years: number[] = [
	2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026,
];

export const url = import.meta.env.VITE_API_URL;

export const items = JSON.parse(localStorage.getItem(`kt-auth-react-v`) || '');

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

export const formatter = new Intl.NumberFormat('id-ID', {
	style: 'currency',
	currency: 'IDR',
});
