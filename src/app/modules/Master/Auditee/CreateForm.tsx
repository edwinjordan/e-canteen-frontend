import React from 'react';
import axios from 'axios';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import { headersMultipart } from '../../Helper/services/utils';
import { formAudite, url, ValidationAudite } from './InitValues';
import { alertAfterAction } from '../../Helper/Alert/alertAfterAction';
import ModalConfirmation from '../../Helper/Modal/ModalConfirmation';
// import { createFail } from '../../Helper/Alert/createFail';

type Props = {
	setSubmited: (callback: (prevValue: number) => number) => void;
	options?: AuditeesType[];
	comboStaffs: Array<Staff>;
	refetch: any;
};

const CreateForm: React.FC<Props> = ({
	setSubmited,
	options,
	comboStaffs,
	refetch,
}) => {
	return (
		<div
			className="offcanvas offcanvas-end"
			tabIndex={-1}
			style={{ zIndex: 1800 }}
			id="addAudite"
			aria-labelledby="offcanvasExampleLabel"
		>
			<div className="offcanvas-header">
				<h5 className="offcanvas-title" id="offcanvasExampleLabel">
					Add Auditee
				</h5>
				<button
					type="button"
					className="btn-close text-reset"
					data-bs-dismiss="offcanvas"
					aria-label="Close"
				></button>
			</div>
			<div className="offcanvas-body">
				<Formik
					initialValues={formAudite}
					validateOnMount={true}
					validationSchema={ValidationAudite}
					onSubmit={async (values, { resetForm }) => {
						const formData = new FormData();
						formData.append('name', values.name);
						formData.append('parent', values.parent);
						formData.append('kode', values.kode);
						formData.append('isaktif', values.isaktif);
						formData.append('kepalaAudite', values.kepalaAudite);
						await axios({
							method: 'POST',
							url: `${url}/audite`,
							headers: headersMultipart,
							data: formData,
						})
							.then((res) => {
								resetForm();
								alertAfterAction(
									'Add Auditee',
									res?.data?.message,
									true
								);
								res?.data?.success && refetch();
							})
							.catch((res) => {
								alertAfterAction(
									'Add Auditee',
									res?.data?.message,
									false
								);
							});
					}}
				>
					{({ isValid, values, validateForm, setFieldTouched }) => {
						// Touch all fields to display error if exist
						const touchAllFields = () => {
							const fields = [
								'kode',
								'name',
								'kepalaAudite',
								'parent',
								'isaktif',
							];
							fields.forEach((field) => {
								setFieldTouched(field);
							});
						};

						// Handle Button Submit Form
						const handleClickBtnSubmit = () => {
							touchAllFields();
							// Validate all fields to display error if exist
							validateForm(values).then((err) => {
								if (Object.keys(err).length === 0) {
									return null;
								} else {
									alertAfterAction(
										'Add Auditee',
										'Please fill all form, except Parent Name',
										false
									);
									return;
								}
							});
						};

						return (
							<Form>
								<div className="container">
									<div className="row">
										<div className="col-12 h-80px mb-3">
											<label
												htmlFor="kode"
												className="form-label"
											>
												Code
											</label>
											<Field
												name="kode"
												className="form-control form-control-sm bg-light border-0"
												placeholder="Insert Code"
												autoComplete="off"
											/>
											<ErrorMessage name="kode">
												{(errorKode) => (
													<span className="text-danger text-start">
														{errorKode}
													</span>
												)}
											</ErrorMessage>
										</div>
										<div className="col-12 h-80px mb-3">
											<label
												htmlFor="name"
												className="form-label"
											>
												Auditee Name
											</label>
											<Field
												name="name"
												className="form-control form-control-sm bg-light border-0"
												placeholder="Insert Audite Name"
												autoComplete="off"
											/>
											<ErrorMessage name="name">
												{(errorName) => (
													<p className="text-danger text-start">
														{errorName}
													</p>
												)}
											</ErrorMessage>
										</div>
										<div className="col-12 h-80px mb-3">
											<label
												htmlFor="kepalaAudite"
												className="form-label"
											>
												Supervisor Auditee
											</label>
											<Field
												name="kepalaAudite"
												className="form-control form-control-sm bg-light border-0"
												as="select"
											>
												<option>
													Select Supervisor Auditee
												</option>
												{comboStaffs?.map(
													(staff: Staff) => (
														<option
															key={staff.id}
															value={staff.id}
														>
															{staff.name}
														</option>
													)
												)}
											</Field>
											<ErrorMessage name="kepalaAudite">
												{(errorKepalaAudite) => (
													<span className="text-danger text-start">
														{errorKepalaAudite}
													</span>
												)}
											</ErrorMessage>
										</div>
										<div className="col-12 h-80px mb-3">
											<label
												htmlFor="parent"
												className="form-label"
											>
												Select Parent
											</label>
											<Field
												name="parent"
												as="select"
												className="form-control form-control-sm bg-light border-0"
											>
												<option value="">
													Select Parent
												</option>
												{options?.map(
													(option: AuditeesType) => {
														return (
															<option
																value={
																	option.id
																}
																key={option.id}
															>
																{option.name}
															</option>
														);
													}
												)}
											</Field>
											<ErrorMessage name="parent">
												{(errorName) => (
													<p className="text-danger text-start">
														{errorName}
													</p>
												)}
											</ErrorMessage>
										</div>
										<div className="col-12 h-80px mb-3">
											<label
												htmlFor="status"
												className="form-label"
												id="isaktifLabel"
											>
												Status
											</label>
											<div
												className="form-check w-100 d-flex gap-10"
												role="group"
												aria-labelledby="isaktifLabel"
											>
												<label className="form-check-label">
													<Field
														name="isaktif"
														type="radio"
														value="0"
														className="form-check-input ps-5"
													/>
													<span className="ps-1 me-10">
														Non Active
													</span>
												</label>
												<label className="form-check-label">
													<Field
														name="isaktif"
														type="radio"
														value="1"
														className="form-check-input ps-5 ms-2"
													/>
													<span className="ps-2">
														Active
													</span>
												</label>
											</div>
											<ErrorMessage name="isaktif">
												{(errorIsAktif) => (
													<span className="text-danger text-start">
														{errorIsAktif}
													</span>
												)}
											</ErrorMessage>
										</div>
										<div className="col-lg-12 text-center">
											<button
												className="btn btn-sm btn-primary d-inline w-150px"
												data-bs-toggle={
													isValid ? 'modal' : null
												}
												data-bs-target={
													isValid
														? '#submitModal'
														: null
												}
												type="button"
												onClick={handleClickBtnSubmit}
											>
												Save
											</button>
										</div>
									</div>
								</div>
								{isValid ? (
									<ModalConfirmation
										idModal="submitModal"
										menu="Auditee"
										typeModal="submit"
									/>
								) : (
									<></>
								)}
							</Form>
						);
					}}
				</Formik>
			</div>
		</div>
	);
};

export default CreateForm;
