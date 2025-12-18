import * as Yup from 'yup';

export interface SearchUnit {
	unit: string;
	name?: string;
}

export interface DataRow {
	no: number;
	id: string;
	auditeName: string;
	tahun: string;
}

export const ValidationSchemeForm = Yup.object({
	tahun: Yup.string().required('Tahun harus diisi'),
});

export const ValidationSchemeRiskAssessment = Yup.object({
	tahun: Yup.string().required(),
	auditeId: Yup.string().required(),
	kriteriaResikoGrupId: Yup.string().required(),
	levelResikoGrupId: Yup.string().required(),
	nilai: Yup.number().required(),
	detail: Yup.array().required(),
});

export const customStyles = {
	cell: {
		style: {
			border: '1px solid black',
		},
	},
};
