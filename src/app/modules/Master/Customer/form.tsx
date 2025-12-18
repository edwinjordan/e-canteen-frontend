import React from 'react';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import * as Yup from 'yup';
import LoaderForm from './loaderForm';
import { genderOptions } from './initValues';

type Props = {
	initialValues: any;
	saveHandler: any;
	formLoading: any;
	majorsList: any;
};

const FormCustomer = ({
	initialValues,
	saveHandler,
	formLoading,
	majorsList,
}: Props) => {
	const validationSchema = Yup.object().shape({
		//customer_code: Yup.string().required('Customer code is required'),
		customer_name: Yup.string().required('Customer name is required'),
		customer_gender: Yup.string().required('Gender is required'),
		customer_phonenumber: Yup.string().required(
			'Phone number is required'
		),
		customer_email: Yup.string()
			.email('Invalid email format')
			.required('Email is required'),
		customer_dob: Yup.string().required('Date of birth is required'),
		customer_class: Yup.string().required('Class is required'),
		customer_major_id: Yup.string().required('Major is required'),
	});

	return (
		<>
			<div className="modal fade" tabIndex={-1} id="kt_modal_form_customer">
				<div className="modal-dialog modal-lg">
					<div className="modal-content">
						<div className="modal-header">
							<h5 className="modal-title">
								{initialValues.customer_id
									? 'Edit Customer'
									: 'Add Customer'}
							</h5>
							<div
								className="btn btn-icon btn-sm btn-active-light-primary ms-2"
								data-bs-dismiss="modal"
								aria-label="Close"
							>
								<span className="svg-icon svg-icon-2x">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										width="24"
										height="24"
										viewBox="0 0 24 24"
										fill="none"
									>
										<rect
											opacity="0.5"
											x="6"
											y="17.3137"
											width="16"
											height="2"
											rx="1"
											transform="rotate(-45 6 17.3137)"
											fill="currentColor"
										/>
										<rect
											x="7.41422"
											y="6"
											width="16"
											height="2"
											rx="1"
											transform="rotate(45 7.41422 6)"
											fill="currentColor"
										/>
									</svg>
								</span>
							</div>
						</div>
						{formLoading ? (
							<LoaderForm />
						) : (
							<Formik
								initialValues={initialValues}
								validationSchema={validationSchema}
								onSubmit={(values, { setSubmitting, resetForm }) => {
									saveHandler(
										values,
										resetForm,
										initialValues.customer_id ? 'edit' : 'add'
									);
									setSubmitting(false);
								}}
								enableReinitialize
							>
								{({ isSubmitting, setFieldValue }) => (
									<Form>
										<div className="modal-body">
											<div className="row mb-5">

												<div className="col-md-8">
													<label className="required form-label">
														Customer Name
													</label>
													<Field
														type="text"
														name="customer_name"
														className="form-control"
														placeholder="Enter customer name"
													/>
													<div className="text-danger mt-2">
														<ErrorMessage name="customer_name" />
													</div>
												</div>
											</div>

											<div className="row mb-5">
												<div className="col-md-6">
													<label className="required form-label">
														Gender
													</label>
													<Field
														as="select"
														name="customer_gender"
														className="form-select"
													>
														<option value="">
															Select Gender
														</option>
														{genderOptions.map((option) => (
															<option
																key={option.value}
																value={option.value}
															>
																{option.label}
															</option>
														))}
													</Field>
													<div className="text-danger mt-2">
														<ErrorMessage name="customer_gender" />
													</div>
												</div>
												<div className="col-md-6">
													<label className="required form-label">
														Phone Number
													</label>
													<Field
														type="text"
														name="customer_phonenumber"
														className="form-control"
														placeholder="Enter phone number"
													/>
													<div className="text-danger mt-2">
														<ErrorMessage name="customer_phonenumber" />
													</div>
												</div>
											</div>

											<div className="row mb-5">
												<div className="col-md-6">
													<label className="required form-label">
														Email
													</label>
													<Field
														type="email"
														name="customer_email"
														className="form-control"
														placeholder="Enter email"
													/>
													<div className="text-danger mt-2">
														<ErrorMessage name="customer_email" />
													</div>
												</div>
												<div className="col-md-6">
													<label className="required form-label">
														Date of Birth
													</label>
													<Field
														type="date"
														name="customer_dob"
														className="form-control"
													/>
													<div className="text-danger mt-2">
														<ErrorMessage name="customer_dob" />
													</div>
												</div>
											</div>

											<div className="row mb-5">
												<div className="col-md-6">
													<label className="required form-label">
														Class
													</label>
													<Field
														type="text"
														name="customer_class"
														className="form-control"
														placeholder="Enter class"
													/>
													<div className="text-danger mt-2">
														<ErrorMessage name="customer_class" />
													</div>
												</div>
												<div className="col-md-6">
													<label className="required form-label">
														Major
													</label>
													<Field
														as="select"
														name="customer_major_id"
														className="form-select"
													>
														<option value="">
															Select Major
														</option>
														{majorsList?.map((major: any) => (
															<option
																key={major.major_id}
																value={major.major_id}
															>
																{major.major_name}
															</option>
														))}
													</Field>
													<div className="text-danger mt-2">
														<ErrorMessage name="customer_major_id" />
													</div>
												</div>
											</div>

											<div className="row mb-5">
												<div className="col-md-12">
													<label className="form-label">
														Image
													</label>
													<input
														type="file"
														name="image"
														className="form-control"
														onChange={(event) => {
															setFieldValue(
																'image',
																event.currentTarget.files
																	? event.currentTarget.files[0]
																	: null
															);
														}}
													/>
													<div className="text-danger mt-2">
														<ErrorMessage name="image" />
													</div>
												</div>
											</div>

											<div className="row mb-5">
												<div className="col-md-12">
													<div className="form-check form-switch">
														<Field
															type="checkbox"
															name="customer_status"
															className="form-check-input"
															id="customer_status"
														/>
														<label
															className="form-check-label"
															htmlFor="customer_status"
														>
															Active Status
														</label>
													</div>
												</div>
											</div>
										</div>
										<div className="modal-footer">
											<button
												type="button"
												className="btn btn-light"
												data-bs-dismiss="modal"
											>
												Close
											</button>
											<button
												type="submit"
												className="btn btn-primary"
												disabled={isSubmitting}
												data-bs-dismiss="modal"
											>
												{!isSubmitting && 'Save'}
												{isSubmitting && (
													<span
														className="indicator-progress"
														style={{ display: 'block' }}
													>
														Please wait...{' '}
														<span className="spinner-border spinner-border-sm align-middle ms-2"></span>
													</span>
												)}
											</button>
										</div>
									</Form>
								)}
							</Formik>
						)}
					</div>
				</div>
			</div>
		</>
	);
};

export default FormCustomer;
