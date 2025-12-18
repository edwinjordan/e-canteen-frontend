import * as Yup from 'yup';

export interface FormAuditDetails {
	judul: string;
	pendahuluan: string;
	tujuan: string;
	kriteria: string;
	proses?: any;
}

export const InitialValues: FormAuditDetails = {
	judul: '',
	pendahuluan: '',
	tujuan: '',
	kriteria: '',
};

export interface PropsProses {
	data?: any;
	programId?: any;
	deskripsi?: any;
}

export interface PropsResiko {
	data?: any;
	resikoId?: any;
	deskripsi?: any;
}
export interface PropsControl {
	data?: any;
	controlId?: any;
	deskripsi?: any;
}

export interface PropsProsedur {
	data?: any;
	prosedurId?: any;
	deskripsi?: any;
}

export const ValidationForm = Yup.object({
	judul: Yup.string().required('Template audit name is required!'),
	tujuan: Yup.string().required('Audit goals is required!'),
	pendahuluan: Yup.string().required('Preliminary is required!'),
	kriteria: Yup.string().required('Criteria is required!'),
});
