export const items = JSON.parse(
	localStorage.getItem(`kt-auth-react-v`) || '{"accessToken":""}'
);

export const getBaseUrl = () => {
	return import.meta.env.VITE_API_URL;
};

export const getAccessToken = () => {
	return items.accessToken;
};

export const headersDefault = {
	'Content-Type': 'application/json',
	Authorization: `Bearer ${getAccessToken()}`,
	// origin: 'https://iams-prod.skwn.dev',
};

export const headersMultipart = {
	'Content-Type': 'multipart/application',
	Authorization: `Bearer ${getAccessToken()}`,
	// origin: 'https://iams-prod.skwn.dev',
};

export const years = [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027];

export const formatter = new Intl.NumberFormat('id-US', {
	style: 'currency',
	currency: 'IDR',
});

export const getCurrentYear = () => {
	return new Date().getFullYear();
};

export const getMonthString = (monthNumber: number) => {
	let month;
	switch (monthNumber) {
		case 1:
			month = 'Jan';
			break;
		case 2:
			month = 'Feb';
			break;
		case 3:
			month = 'Mar';
			break;
		case 4:
			month = 'Apr';
			break;
		case 5:
			month = 'May';
			break;
		case 6:
			month = 'Jun';
			break;
		case 7:
			month = 'Jul';
			break;
		case 8:
			month = 'Aug';
			break;
		case 9:
			month = 'Sep';
			break;
		case 10:
			month = 'Oct';
			break;
		case 11:
			month = 'Nov';
			break;
		case 12:
			month = 'Dec';
			break;
		default:
			month = 'Invalid month';
	}
	return month;
};

export const getFormattedDate = (dateInput: any, options?: any) => {
	let d = dateInput;
	if (typeof dateInput === 'string') {
		d = new Date(dateInput);
	}
	const date = d.getDate();
	const month = d.getMonth() + 1;
	const stringMonth = getMonthString(month);
	const fullYear = d.getFullYear();
	const time = `${d.getHours()}.${d.getMinutes()}`;

	if (options?.shortNumericDate) {
		return options?.reverse
			? `${('0' + date).slice(-2)}-${('0' + month).slice(-2)}-${fullYear}`
			: `${fullYear}-${('0' + month).slice(-2)}-${('0' + date).slice(
					-2
			  )}`;
	}

	return `${('0' + date).slice(-2)} ${stringMonth} ${fullYear}${
		options?.noTime ? '' : ', ' + time
	}`;
};

export const stylesReactSelect = {
	option: (provided: any, state: any) => ({
		...provided,
		padding: 7,
		border: 'none',
	}),
	control: (styles: any) => ({
		...styles,
		backgroundColor: '#FAFAFA',
		border: 'none',
		padding: '0px',
		margin: '0px',
		height: '20px',
	}),
};
