import * as Yup from 'yup';
import 'gantt-task-react/dist/index.css';

export interface InitialValues {
	tahun: number;
	status: string;
	unit: string;
}

export const years = [2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];
export const statuses = ['Draft', 'Diproses', 'Disetujui', 'Ditolak'];

export const ValidationSchemeForm = Yup.object({
	tahun: Yup.number().min(1).required('Tahun harus diisi'),
});

export function initTasks() {
	const currentDate = new Date();
	const tasks: any = [
		{
			start: new Date(2022, 2, 1),
			end: new Date(2022, 2, 15),
			name: 'Azki Media',
			id: 'sm',
			// progress: 25,
			type: 'project',
			hideChildren: false,
			styles: {
				progressColor: '#d22b2b',
				progressSelectedColor: '#D22B2B',
			},
		},
		{
			start: new Date(2022, 2, 1),
			end: new Date(2022, 2, 5),
			name: 'Sekawan Studio',
			id: 'ss',
			project: 'sm',
			// progress: 25,
			type: 'project',
			hideChildren: false,
		},
		{
			start: new Date(
				currentDate.getFullYear(),
				currentDate.getMonth(),
				1
			),
			end: new Date(
				currentDate.getFullYear(),
				currentDate.getMonth(),
				2,
				12,
				28
			),
			name: 'UI/UX',
			id: 'Task 0',
			progress: 100,
			type: 'task',
			project: 'ss',
			styles: {
				progressColor: '#d22b2b',
				progressSelectedColor: '#D22B2B',
			},
		},
		{
			start: new Date(
				currentDate.getFullYear(),
				currentDate.getMonth(),
				4
			),
			end: new Date(
				currentDate.getFullYear(),
				currentDate.getMonth(),
				8,
				0,
				0
			),
			name: 'Bisprod',
			id: 'Task 2',
			// progress: 10,
			// dependencies: ["Task 1"],
			type: 'task',
			project: 'ss',
		},
		{
			start: new Date(
				currentDate.getFullYear(),
				currentDate.getMonth(),
				8
			),
			end: new Date(
				currentDate.getFullYear(),
				currentDate.getMonth(),
				9,
				0,
				0
			),
			name: 'Divisi Produksi',
			id: 'Task 3',
			// progress: 2,
			// dependencies: ["Task 2"],
			type: 'task',
			project: 'sm',
		},
	];
	return tasks;
}
