import * as Yup from 'yup';

export const ValidationEmployee = Yup.object({
	name: Yup.string().min(3, 'Min 3 Character!').required('Required!'),
	jk: Yup.string().required('Required!'),
	telp: Yup.number().required('Required!'),
	isaktif: Yup.number().required('Required!'),
	auditeId: Yup.string().required('Required!'),
	positionsId: Yup.string().required('Required!'),
	isauditor: Yup.string().required('Required!'),
	username: Yup.string().min(3, 'Min 3 Character!').required('Required!'),
	password: Yup.string().min(8, 'Min 8 Character!').required('Required!'),
	roleId: Yup.string().required('Required!'),
});
