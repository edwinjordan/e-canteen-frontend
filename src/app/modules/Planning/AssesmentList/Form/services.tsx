import * as Yup from 'yup';
export const ValidationForm = {
	auditeId: Yup.string().required('Please select Unit'),
	tahun: Yup.string().required('Please select year'),
	detail: Yup.array().of(
		Yup.object({
			kriteriaId: Yup.string().required('Please select criteria!'),
			nilai: Yup.number().min(1).required('Please insert correct number'),
		})
	),
};
