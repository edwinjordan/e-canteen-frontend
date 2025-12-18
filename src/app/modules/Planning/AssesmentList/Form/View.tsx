import React, { useEffect } from 'react';
import FormAddRiskAssesment from './FormAddRiskAssesment';
import { ErrorMessage, Field, FieldProps, Form, Formik } from 'formik';
import ModalConfirmation from '../../../Helper/Modal/ModalConfirmation';
import LoaderRiskAssessmentList from '../../../Helper/LoaderComponents/LoaderRiskAssessmentList';
import Select from 'react-select';
import dayjs from 'dayjs';
import DatePicker from 'react-datepicker';
// import { ValidationForm } from './services';

type Option = {
	value: string | number;
	label: string | number;
};

type Props = {
	formValues: RiskAssessmentForm;
	setNilai: (nilai: any) => void;
	totalRisk: number;
	years: Option[];
	//   optionAuditees: Array<AuditeesType>;
	optionAuditees: Option[];
	getRisk: any;
	filter: any;
	isFormLoading: boolean;
	setFilter: (filter: any) => void;
	dropDownRiskCriteria: any;
	handleCreateRiskAssessment: (values: RiskAssessmentForm) => Promise<void>;
	getLabelCriteria: any;
};

const View: React.FC<Props> = ({
	formValues,
	setNilai,
	totalRisk,
	years,
	optionAuditees,
	isFormLoading,
	setFilter,
	dropDownRiskCriteria,
	handleCreateRiskAssessment,
	getLabelCriteria,
	getRisk,
	filter,
}) => {
	return (
		<div className="card">
			<div className="card-header d-flex align-items-center">
				<h4 className="">
					<i
						className="fi fi-rs-clipboard-list fs-6 pe-2"
						style={{ color: '#133C69' }}
					/>
					Risk Assessment
				</h4>
			</div>
			<div className="card-body ">
				{isFormLoading ? (
					<LoaderRiskAssessmentList />
				) : (
					<Formik
						initialValues={formValues}
						// validationSchema={ValidationForm}
						enableReinitialize={true}
						onSubmit={(values) => {
							handleCreateRiskAssessment(values);
						}}
					>
						{({ values, setFieldValue }) => {
							useEffect(() => {
								setNilai(values.detail);
							}, [values.detail]);

							return (
								<Form>
									<div className="row">
										<div className="col-lg-4 min-h-100px">
											<label
												htmlFor="year"
												className="form-label form-label-sm text-primary"
											>
												Unit
											</label>
											{/* <Field
                        name="auditeId"
                        as="select"
                        className="form-select form-select-solid"
                        onChange={(e: any) => {
                          setFilter((prev: any) => {
                            return {
                              ...prev,
                              auditeId: e.target.value,
                            };
                          });
                          setFieldValue('auditeId', e.target.value);
                        }}
                      >
                        <option value="">-Please Select Unit-</option>
                        {optionAuditees?.map((auditeeId: AuditeesType) => (
                          <option key={auditeeId.id} value={auditeeId.id}>
                            {auditeeId.name}
                          </option>
                        ))}
                      </Field> */}
											<Select
												options={optionAuditees}
												className="w-100"
												menuPosition="fixed"
												isClearable={true}
												onChange={(selectedOption) => {
													setFilter((prev: any) => {
														return {
															...prev,
															auditeId:
																selectedOption?.value,
														};
													});
													setFieldValue(
														'auditeId',
														selectedOption?.value
													);
												}}
												value={optionAuditees.find(
													(option) =>
														option.value ===
														values.auditeId
												)}
											/>
											<ErrorMessage name="auditeId">
												{(values) => (
													<p className="text-danger">
														{values}
													</p>
												)}
											</ErrorMessage>
										</div>
										<div className="col-lg-4">
											<label
												htmlFor="tahun"
												className="form-label form-label-sm text-primary"
											>
												Period
											</label>
											{/* <Field
                        name="tahun"
                        as="select"
                        className="form-select form-select-solid"
                        onChange={(e: any) => {
                          setFilter((prev: any) => {
                            return {
                              ...prev,
                              tahun: e.target.value,
                            };
                          });
                          setFieldValue('tahun', e.target.value);
                        }}
                      >
                        <option value="">-Please Select Year-</option>
                        {years.map((year: number) => (
                          <option key={year} value={year}>
                            {year}
                          </option>
                        ))}
                        </Field> */}
											<DatePicker
												dateFormat="yyyy"
												className="w-100 h-fill form-control form-control-sm pe-5 d-block"
												showYearPicker
												selected={
													new Date(filter.tahun)
												}
												onChange={(date) => {
													setFilter((prev: any) => {
														return {
															...prev,
															tahun: date
																?.getFullYear()
																.toString(),
														};
													});
													setFieldValue(
														'tahun',
														date
															?.getFullYear()
															.toString()
													);
												}}
											/>

											<ErrorMessage name="tahun">
												{(values) => (
													<p className="text-danger">
														{values}
													</p>
												)}
											</ErrorMessage>
										</div>
										<div className="col-lg-4 d-flex flex-column justify-content-center gap-5">
											<label
												htmlFor=""
												className="form-label text-primary"
											>
												Previous Audit :{' '}
												<span className="text-dark">
													{getRisk?.data
														?.auditLast !== '-'
														? dayjs(
															getRisk?.data
																?.auditLast
														).format(
															'DD MMMM YYYY'
														) || '-'
														: '-'}
												</span>
											</label>
											<label
												htmlFor=""
												className="form-label text-primary"
											>
												Current Audit :{' '}
												<span className="text-dark">
													{getRisk?.data?.auditNow !==
														'-'
														? dayjs(
															getRisk?.data
																?.auditNow
														).format(
															'DD MMMM YYYY'
														) || '-'
														: '-'}
												</span>
											</label>
										</div>
										<div className="col-lg-12 my-5 overflow-auto mt-10 px-0 mx-0">
											<FormAddRiskAssesment
												initialVal={values}
												setFieldValue={setFieldValue}
												totalRisk={totalRisk}
												values={values}
												dropdownRiskCriteria={
													dropDownRiskCriteria
												}
												getLabelCriteria={
													getLabelCriteria
												}
											/>
											<ModalConfirmation
												idModal="discardModal"
												typeModal="discard"
												menu="Add Risk Assessment"
											/>
										</div>
									</div>
									<div className="col-lg-12 mb-5">
										{formValues.id ? (
											<></>
										) : (
											<button
												className="btn btn-sm btn-primary float-end w-100px"
												type="button"
												data-bs-toggle="modal"
												data-bs-target="#submitModal"
												onClick={() =>
													setFieldValue(
														'nilai',
														totalRisk
													)
												}
											>
												Save
											</button>
										)}
										<ModalConfirmation
											idModal="submitModal"
											menu="Risk Assessment"
											typeModal="submit"
										/>
										<button
											type="button"
											className="btn btn-sm btn-outline btn-outline-danger float-end me-5 w-100px"
											data-bs-toggle="modal"
											data-bs-target="#discardModal"
										>
											Discard
										</button>
									</div>
								</Form>
							);
						}}
					</Formik>
				)}
			</div>
			<div className="card-footer"></div>
		</div>
	);
};

export default View;
