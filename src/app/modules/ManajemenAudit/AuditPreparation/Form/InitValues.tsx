import * as Yup from 'yup';
export interface Form1 {
	start: any;
	end: any;
	noSt: string;
	file: any;
	judul?: string;
	jenisKegiatanName?: string
	tipeAuditName?: string
	lingkup?: string
}
export interface Form2 {
	member1: string;
	member2: string;
	member3: string;
}

export const InitForm1: Form1 = {
	start: '',
	end: '',
	noSt: '',
	file: '',
};

export const InitForm2: Form2 = {
	member1: '',
	member2: '',
	member3: '',
};

export interface FormAuditDetails {
	id?: string;
	judul: string;
	pendahuluan: string;
	tujuan: string;
	kriteria: string;
	proses?: any;
}

export const InitialValues: FormAuditDetails = {
	id: '',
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
