import { Field, Form, Formik, ErrorMessage } from 'formik';
import React, { useEffect } from 'react';
import { ValidationRiskCriteria } from './InitValues';
import FormSidbar1 from '../../Helper/LoaderComponents/FormSidbar1';
import FieldItemRiskCriteria from './FieldItem';
import ModalConfirmation from '../../Helper/Modal/ModalConfirmation';
import { alertAfterAction } from '../../Helper/Alert/alertAfterAction';
// import { ValidationRiskCriteria } from './InitValues';
// import axios from 'axios';
// import { getBaseUrl, headersMultipart } from '../../Helper/services/utils';
// import criteriaRiskApi from '../../Helper/services/api/criteriaRiskApi';
// import { useQuery } from 'react-query';

type Props = {
	dataForm: any;
	setParamTotal?: any;
	totalWeight?: number;
	setSubmitted: (callback: (prevValue: number) => number) => void;
	loaderForm: boolean;
	submitHandler: (values: any, resetForm: any) => void;
	isEdit: boolean;
};

const EditForm: React.FC<Props> = ({
	setSubmitted,
	submitHandler,
	dataForm,
	setParamTotal,
	totalWeight,
	loaderForm,
	isEdit,
}) => {
	const editFormRiskCriteria: RiskCriteriaEdit = dataForm;
	return (
		<div
			style={{ zIndex: 1800 }}
			className="offcanvas offcanvas-end w-700px"
			tabIndex={-1}
			id="editAudite"
			aria-labelledby="offcanvasExampleLabel"
		>
			<div className="offcanvas-header">
				<h5 className="offcanvas-title" id="offcanvasExampleLabel">
					{isEdit ? 'Edit' : 'Add'} Risk Criteria
				</h5>
				<button
					type="button"
					className="btn-close text-reset"
					data-bs-dismiss="offcanvas"
					aria-label="Close"
				></button>
			</div>
			<div className="offcanvas-body">
				{loaderForm && editFormRiskCriteria === undefined ? (
					<FormSidbar1 />
				) : (
					<Formik
						initialValues={editFormRiskCriteria}
						enableReinitialize
						validationSchema={ValidationRiskCriteria}
						onSubmit={(values, { resetForm }) => {
							const formData = new FormData();
							formData.append('id', values.id);
							formData.append('name', values.name);
							formData.append('isaktif', String(values.isaktif));
							// formData.append(
							// 	'kriteria_resiko',
							// 	JSON.stringify(values.kriteriaResiko)
							// );
							for (
								let i = 0;
								i < values.kriteriaResiko.length;
								i++
							) {
								formData.append(
									`kriteria_resiko[${i}][id]`,
									values.kriteriaResiko[i].id
								);
								formData.append(
									`kriteria_resiko[${i}][name]`,
									values.kriteriaResiko[i].name
								);
								formData.append(
									`kriteria_resiko[${i}][bobot]`,
									values.kriteriaResiko[i].bobot
								);
								formData.append(
									`kriteria_resiko[${i}][isaktif]`,
									values.kriteriaResiko[i].isaktif
								);
							}
							submitHandler(formData, resetForm);
						}}
					>
						{({
							values,
							setFieldValue,
							resetForm,
							isValid,
							setTouched,
						}) => {
							useEffect(() => {
								if (values?.kriteriaResiko) {
									setParamTotal(values.kriteriaResiko);
								}
							}, [values?.kriteriaResiko, setFieldValue]);

							const handleSubmit = () => {
								// touched all field
								setTouched({
									name: true,
									isaktif: true,
									kriteriaResiko: {
										...values.kriteriaResiko.map(() => {
											return {
												id: true,
												name: true,
												bobot: true,
												isaktif: true,
											};
										}),
									},
								});

								isValid && totalWeight === 100
									? null
									: alertAfterAction(
											'Risk Criteria',
											'Form not valid',
											false
									  );
							};
							return (
								<Form>
									<div className="container">
										<div className="row">
											<div className="col-12 col-lg-7">
												<label
													htmlFor="name"
													className="form-label form-label-sm w-100"
												>
													Risk Criteria Name
												</label>
												<Field
													name="name"
													className="form-control form-control-sm form-control-solid"
													placeholder="Insert Criteria Name"
												/>
												<ErrorMessage name="name">
													{(err) => (
														<span className="text-danger text-end">
															{err}
														</span>
													)}
												</ErrorMessage>
											</div>
											<div className="col-12 col-lg-5">
												<label
													htmlFor="name"
													className="form-label form-label-sm w-100"
												>
													Status
												</label>
												<label className="form-check form-switch form-check-custom form-check-solid me-10">
													<input
														className="form-check-input"
														type="checkbox"
														role="switch"
														name={`isaktif`}
														checked={
															Number(
																values.isaktif
															) === 1
																? true
																: false
														}
														value={Number(
															values.isaktif
														)}
														onChange={() => {
															if (
																values.isaktif ===
																0
															) {
																setFieldValue(
																	`isaktif`,
																	1
																);
															} else {
																setFieldValue(
																	`isaktif`,
																	0
																);
															}
														}}
													/>
													{Number(values?.isaktif) ===
													0 ? (
														<span className="badge badge-light-danger badge-sm ms-3">
															Inactive
														</span>
													) : (
														<span className="badge badge-light-success badge-sm ms-3">
															Active
														</span>
													)}
												</label>
												<ErrorMessage name="isaktif">
													{(err) => (
														<span className="text-danger text-end">
															{err}
														</span>
													)}
												</ErrorMessage>
											</div>
										</div>
										<div className="row">
											<FieldItemRiskCriteria
												kriteriaResiko={
													values.kriteriaResiko
												}
												setFieldValue={setFieldValue}
												totalWeight={totalWeight}
												values={values}
											/>
											{values?.kriteriaResiko?.length >
											0 ? null : (
												<span className="text-warning">
													! Add at least one criteria
												</span>
											)}
										</div>
									</div>
									<div className="row">
										<div className="col-12 d-flex flex-center gap-5">
											<button
												type="button"
												onClick={() => resetForm()}
												className="btn btn-sm btn-outline btn-outline-danger px-10"
											>
												Clear
											</button>
											<button
												type="button"
												data-bs-toggle="modal"
												data-bs-target={
													isValid &&
													totalWeight === 100
														? '#editModal'
														: ''
												}
												onClick={handleSubmit}
												className="btn btn-sm btn-primary px-10"
											>
												Save
											</button>
										</div>
									</div>
									{isValid && totalWeight === 100 ? (
										<ModalConfirmation
											idModal="editModal"
											typeModal="submit"
											menu="Risk Criteria"
										/>
									) : (
										<></>
									)}
								</Form>
							);
						}}
					</Formik>
				)}
			</div>
		</div>
	);
};

export default EditForm;
