import React, { useState } from 'react';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import LoaderForm from './loaderForm';
import { initialValues, validateionCategories } from './initValues';

type Props = {
	formTitle?: string;
	formLoading?: boolean;
	initialValues?: any;
	submitHandler: (dataForm: initialValues, resetForm: any) => void;
};

const FormInput: React.FC<Props> = ({
	formTitle,
	formLoading,
	initialValues,
	submitHandler,
}) => {
	formTitle = `${initialValues?.id ? 'Edit' : 'Add'} ${formTitle}`;
	return (
		<div
			className="offcanvas offcanvas-end"
			tabIndex={-1}
			style={{ zIndex: 1800 }}
			id="formCanvas"
			aria-labelledby="offcanvasExampleLabel"
		>
			<div className="offcanvas-header">
				<h5 className="offcanvas-title" id="offcanvasExampleLabel">
					{formTitle}
				</h5>
				<button
					type="button"
					className="btn-close text-reset"
					data-bs-dismiss="offcanvas"
					aria-label="Close"
				></button>
			</div>
			{formLoading ? (
				<LoaderForm />
			) : (
				<div className="offcanvas-body">
					<Formik
						initialValues={initialValues}
						validateOnMount
						enableReinitialize
						validationSchema={validateionCategories}
						onSubmit={(values, { resetForm }) =>
							submitHandler(values, resetForm)
						}
					>
						{({ values, errors, setFieldValue }) => {
							return (
								<Form name="formFindingCategories">
									<div className="container">
										<div className="row">
											<div className="col-12 mb-8">
												<label
													htmlFor="kode"
													className="form-label"
												>
													Code
												</label>
												<Field
													name="kode"
													className="form-control form-control-sm bg-light border-0"
													placeholder="Insert Category Code"
													autoComplete="off"
												/>
												<ErrorMessage name="kode">
													{() => (
														<span className="text-danger text-end">
															*Required !
														</span>
													)}
												</ErrorMessage>
											</div>
											<div className="col-12 mb-8">
												<label
													htmlFor="nama"
													className="form-label"
												>
													Category Name
												</label>
												<Field
													name="nama"
													className="form-control form-control-sm bg-light border-0"
													placeholder="Insert Category Name"
													autoComplete="off"
												/>
												<ErrorMessage name="nama">
													{() => (
														<span className="text-danger text-end">
															*Required !
														</span>
													)}
												</ErrorMessage>
											</div>
											<div className="col-12 h-80px mb-3">
												<label
													htmlFor="isaktif"
													className="form-label"
													id="isaktif"
												>
													Status
												</label>
												<div
													className="form-check w-100 d-flex gap-10"
													role="group"
													aria-labelledby="isaktif"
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
													type="submit"
												>
													Save
												</button>
											</div>
										</div>
									</div>
								</Form>
							);
						}}
					</Formik>
				</div>
			)}
		</div>
	);
};

export default FormInput;
