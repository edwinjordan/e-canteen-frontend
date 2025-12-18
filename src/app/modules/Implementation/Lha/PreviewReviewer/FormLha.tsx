import dayjs from 'dayjs';
import { Field, Form, Formik } from 'formik';
import React from 'react';
import DatePicker from 'react-datepicker';
import CkEditor from '../../../Helper/CkEditor/CkEditor';

type Props = {
	formValues: any;
	setFieldValue: (field: string, value: string) => void;
};

const FormLha = ({ formValues, setFieldValue }: Props) => {
	const initalValues: FormLha = {
		date: '',
		criteria: '',
		goals: '',
		no: '',
		prelimenary: '',
	};

	return (
		<div className="row">
			<div className="col-12 mb-5">
				<label
					htmlFor="tgl"
					className="form-label form-label-sm fw-bold"
				>
					Date
				</label>

				<DatePicker
					selected={formValues?.tgl && new Date(formValues?.tgl)}
					dateFormat="dd/MM/yyyy"
					onChange={(val: any) =>
						setFieldValue(
							'tgl',
							val ? dayjs(val).format('YYYY-MM-DD') : ''
						)
					}
					className="form-control form-control-sm form-control-solid border border-1 w-100"
					placeholderText="Click to select a date"
				/>
			</div>
			<div className="col-12 mb-5">
				<label
					htmlFor="noLha"
					className="form-label form-label-sm fw-bold"
				>
					No.Final Report
				</label>
				<Field
					className="form-control form-control-sm form-control-solid"
					name="noLha"
					id="noLha"
					placeholder="xxx/LHA/xxxx"
				/>
			</div>
			<div className="col-12 mb-5">
				<label
					htmlFor="goals"
					className="form-label form-label-sm fw-bold"
				>
					Audit Goals
				</label>
				<CkEditor setFieldValue={setFieldValue} fieldName={`goals`} value={formValues.goals} placeholder='Goals 1, Goals 2'/>
			</div>
			<div className="col-12 mb-5">
				<label
					htmlFor="prelimenary"
					className="form-label form-label-sm fw-bold"
				>
					Prelimenary
				</label>
				<CkEditor setFieldValue={setFieldValue} fieldName={`prelimenary`} value={formValues.prelimenary} placeholder='Insert Audit Plan Name'/>
			</div>
			<div className="col-12 mb-5">
				<label
					htmlFor="criteria"
					className="form-label form-label-sm fw-bold"
				>
					Criteria
				</label>
				<CkEditor setFieldValue={setFieldValue} fieldName={`criteria`} value={formValues.criteria} placeholder='Insert Audit Plan Name' />
			</div>
			{/* <div className="col-12 text-center">
				<button type="submit" className="btn btn-sm btn-primary">
					Submit
				</button>
			</div> */}
		</div>
	);
};

export default FormLha;
