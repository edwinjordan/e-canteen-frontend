import React from 'react';
import InputFilterYear from './InputFilterYear';
import dayjs from 'dayjs';
import { Form, Formik } from 'formik';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
// import InputFilterYear from './InputFilterYear';
// import Select from 'react-select';

type Props = {
	search: string;
	handleSearch: any;
	yearSort: (year: number) => void;
};

type Submit = (year: number) => void;

const FormFilterDashboard: React.FC<Props> = ({
	search,
	handleSearch,
	yearSort,
}) => {
	// const lastDateOfYear = `12/31/${new Date().getFullYear()}`;
	const [dateFilter, setDateFilter] = React.useState<Date>(new Date());

	const handleSubmit: Submit = (year) => {
		yearSort(year);
	};

	return (
		<div className="card">
			<div className="card-body">
				<Formik
					onSubmit={(values) => {
						handleSubmit(parseInt(values.start));
					}}
					initialValues={{ auditeId: '', start: '', end: '' }}
				>
					{({ values, setFieldValue }) => (
						<Form>
							<div className="row">
								<div className="col-12">
									{/* <label
										htmlFor=""
										className="form-label form-label-sm"
									>
										Report Date
									</label> */}
									<div className="d-flex w-w75 gap-3 align-items-center">
										<DatePicker
											selected={
												values.start
													? new Date(values.start)
													: null
											}
											customInput={<InputFilterYear />}
											maxDate={new Date()}
											showYearPicker
											dateFormat="yyyy"
											onChange={(val: Date) => {
												if (!val) return;
												setDateFilter(val);
												// start date canot greater than end date
												if (values.end.length != 0) {
													if (
														dayjs(val).year() >
														Number(values.end)
													) {
														setFieldValue(
															'start',
															dayjs(
																values?.end
															).format('YYYY')
														);
														return;
													}
												}

												setFieldValue(
													`start`,
													dayjs(val).format('YYYY')
												);
											}}
											className="form-control-solid border-0 bg-transparent w-100 px-2"
											placeholderText="YYYY"
										/>
										{/* <span className="fw-semibold">s/d</span>
										<DatePicker
											customInput={<InputFilterYear />}
											showYearPicker
											minDate={minDate}
											maxDate={new Date()}
											dateFormat="yyyy"
											onChange={(val: Date) => {
												if (!val) return;
												setMaxDate(val);
												// end date canot less than start date
												if (values.start.length != 0) {
													if (
														dayjs(val).year() <
														Number(values.start)
													) {
														setFieldValue(
															'end',
															dayjs(
																values?.start
															).format('YYYY')
														);
														return;
													}
												}
												setFieldValue(
													`end`,
													dayjs(val).format('YYYY')
												);
											}}
											selected={
												values.end
													? new Date(values.end)
													: null
											}
											className="form-control-solid border-0 bg-transparent w-100 px-2"
											placeholderText="YYYY"
										/> */}
										<div className="w-25">
											<button
												type="submit"
												className="btn btn-lg btn-primary"
											>
												<i className="fi fi-rs-search fs-6 d-flex" />
											</button>
										</div>
									</div>
								</div>
							</div>
						</Form>
					)}
				</Formik>
			</div>
		</div>
	);
};

export default FormFilterDashboard;
