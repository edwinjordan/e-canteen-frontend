import axios from 'axios';
import { Field, FieldProps, Form, Formik } from 'formik';
import React from 'react';
import ReactDatePicker from 'react-datepicker';
import Select from 'react-select';

type Props = {
	handlerFilter: any;
	tahunPkat: any;
	allStatus: any;
	yearNow: number;
	initialValues: any;
};

const FilterForm: React.FC<Props> = ({
	handlerFilter,
	allStatus,
	tahunPkat,
	yearNow,
	initialValues,
}) => {
	const statusOptions: Array<{
		[x: string]: string;
		value: string;
		label: string;
	}> = (allStatus || [])?.map((item: any) => {
		return {
			value: item.id,
			label: item.name,
		};
	});

	return (
		<Formik
			initialValues={initialValues}
			onSubmit={(values: any) => {
				handlerFilter(
					values.year ? values.year : 0,
					values.status ? values.status : '',
					values.title ? values.title : ''
				);
			}}
		>
			{({ values, setFieldValue }) => (
				<Form>
					<div className="card p-0">
						<div className="row">
							<div className="col-lg-3">
								<label htmlFor="" className="form-label">
									Audit Period
								</label>
								<Field
									as="select"
									name="year"
									className="form-select form-select-sm form-select-solid d-block w-100 py-3 border"
								>
									{({ field }: FieldProps) => (
										<ReactDatePicker
											{...field}
											className="form-control"
											selected={
												field.value
													? new Date(field.value, 0)
													: null
											}
											onChange={(date) => {
												setFieldValue(
													'year',
													date?.getFullYear()
												);
											}}
											showYearPicker
											isClearable
											dateFormat="yyyy"
										/>
									)}
								</Field>
							</div>
							<div className="col-lg-3">
								<label htmlFor="" className="form-label">
									Audit Status
								</label>
								<Field
									as="select"
									name="status"
									className="form-select form-select-sm form-select-solid d-block w-100 border"
								>
									{({ field }: FieldProps) => (
										<Select
											{...field}
											options={statusOptions}
											className="w-100"
											menuPosition="fixed"
											isClearable={true}
											onChange={(selectedOption) => {
												setFieldValue(
													'status',
													selectedOption
														? selectedOption.value
														: ''
												);
											}}
											value={statusOptions.find(
												(option) =>
													option.value === values.unit
											)}
										/>
									)}
								</Field>
							</div>
							<div className="col-lg-3">
								<label htmlFor="" className="form-label">
									Audit Title{' '}
								</label>
								<Field
									name="title"
									className="form-control form-control-sm form-control-solid d-block w-100 py-3 border"
									placeholder="Insert Keyword"
									autoComplete="off"
								/>
							</div>
							<div className="col-lg-3 d-flex justify-content-center">
								<button
									type="submit"
									className="btn btn-sm btn-primary d-block w-100 w-lg-75 mt-8"
								>
									Search
								</button>
							</div>
						</div>
					</div>
				</Form>
			)}
		</Formik>
	);
};

export default FilterForm;
