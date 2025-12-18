import React from 'react';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import { initialValues, validateionFindingTypes } from './initValues';
import Combobox from '../../Helper/Combobox';
import LoaderForm from './loaderForm';

type Props = {
	formTitle?: string;
	formLoading?: boolean;
	initialValues?: any;
	comboFindingCategories: any;
	submitHandler: (dataForm: initialValues) => void;
};

const FormFindingType: React.FC<Props> = ({
	formTitle,
	formLoading,
	initialValues,
	comboFindingCategories,
	submitHandler,
}) => {
	formTitle = `${initialValues?.id ? 'Edit' : 'Add'} ${formTitle}`;
	return (
		<div
			className="offcanvas offcanvas-end"
			tabIndex={-1}
			style={{ zIndex: 1800 }}
			id="formFindingTypes"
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
						validationSchema={validateionFindingTypes}
						onSubmit={(values) => submitHandler(values)}
					>
						{({ values, setFieldValue, resetForm }) => {
							return (
								<Form>
									<div className="container">
										<div className="row">
											<div className="col-12 h-80px">
												<label
													htmlFor="kode"
													className="form-label"
												>
													Findings Type Code{' '}
													<span className="text-danger">
														*
													</span>
												</label>
												<Field
													name="kode"
													className="form-control form-control-sm bg-light border-0"
													placeholder="Insert Code"
													autoComplete="off"
												/>
												<ErrorMessage name="kode">
													{() => (
														<span className="text-danger">
															*Required
														</span>
													)}
												</ErrorMessage>
											</div>
											<div className="col-12 h-80px">
												<label
													htmlFor="name"
													className="form-label"
												>
													Findings Type Name{' '}
													<span className="text-danger">
														*
													</span>
												</label>
												<Field
													name="nama"
													className="form-control form-control-sm bg-light border-0"
													placeholder="Insert Finding Type"
													autoComplete="off"
												/>
												<ErrorMessage name="nama">
													{() => (
														<p className="text-danger">
															*Required
														</p>
													)}
												</ErrorMessage>
											</div>
											<div className="col-12 h-80px">
												<label
													htmlFor="kategoriId"
													className="form-label"
												>
													Findings Category{' '}
													<span className="text-danger">
														*
													</span>
												</label>
												<Field
													name="kategoriId"
													placeholder="Select Finding Category"
													className="form-control form-control-sm bg-light border-0"
													component={Combobox}
													options={
														comboFindingCategories
													}
												/>
												<ErrorMessage name="kategoriId">
													{() => (
														<span className="text-danger">
															*Required
														</span>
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

export default FormFindingType;
