import dayjs from 'dayjs';

export function formatDateHelper(date: string) {
	return dayjs(date).format('DD MMM YYYY');
}
