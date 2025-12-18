import { Field, Form, Formik, FieldProps } from 'formik';
import { useContext } from 'react';
import { PerencanaanContext } from '../../PerencanaanContext';
// import { years } from '../../../Helper/services/utils';
import Select from 'react-select';
import DatePicker from 'react-datepicker';

// import { SearchUnit } from '../../RiskAssessment/InitValues';

const FormSearchUnit = (props: any) => {
	const { unitAudite, setUnitAudite } = useContext(PerencanaanContext);
	const currentYear = new Date().getFullYear();

	const options: Array<{
		[x: string]: string;
		value: string;
		label: string;
	}> = (props?.units || [])?.map((item: any) => {
		return {
			value: item.id,
			label: item.name,
		};
	});
	const years = [
		{ value: 2017, label: 2017 },
		{ value: 2018, label: 2018 },
		{ value: 2019, label: 2019 },
		{ value: 2020, label: 2020 },
		{ value: 2021, label: 2021 },
		{ value: 2022, label: 2022 },
		{ value: 2023, label: 2023 },
		{ value: 2024, label: 2024 },
		{ value: 2025, label: 2025 },
	];
	return (
		<Formik
			initialValues={{
				unit: unitAudite?.unit,
				year: currentYear,
			}}
			onSubmit={(values) => setUnitAudite(values)}
		>
			{({ values, setFieldValue }) => (
				<Form>
					<div className="row p-0">
						<div className="col-lg-5">
							<label
								htmlFor="Audit Period"
								className="form-label-sm pb-3 text-dark"
							>
								Unit
							</label>

							<Field
								name="unit"
								as="select"
								id="unit"
								placeholder="Search Unit"
								className="form-select form-select-sm pe-5 d-block w-100"
								defaultValue={currentYear}
							>
								{({ field }: FieldProps) => (
									<Select
										{...field}
										options={options}
										className="w-100"
										menuPosition="fixed"
										isClearable={true}
										onChange={(selectedOption) => {
											setFieldValue(
												'unit',
												selectedOption
													? selectedOption.value
													: ''
											);
										}}
										value={options.find(
											(option) =>
												option.value === values.unit
										)}
									/>
								)}
							</Field>
						</div>
						<div className="col-lg-5">
							<label htmlFor="" className="form-label">
								Audit Period
							</label>
							<Field
								name="year"
								className="form-control pe-5 d-block w-100"
								defaultValue={currentYear}
							>
								{({ field }: FieldProps) => (
									<DatePicker
										{...field}
										dateFormat="yyyy"
										className="w-100 h-fill form-control form-control-sm pe-5 d-block"
										showYearPicker
										selected={new Date(field.value, 0)}
										onChange={(date) => {
											setFieldValue(
												'year',
												date?.getFullYear().toString()
											);
										}}
									/>
								)}
							</Field>
						</div>
						<div className="col-lg-2 d-flex pb-1 justify-center align-items-end">
							<button
								type="submit"
								className="btn btn-primary btn-sm w-100"
							>
								<i className="fi fi-rs-search fs-6 me-2" />
								Search
							</button>
						</div>
					</div>
				</Form>
			)}
		</Formik>
	);
};

export default FormSearchUnit;
