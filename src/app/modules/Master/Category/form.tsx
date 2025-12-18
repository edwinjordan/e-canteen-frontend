import React from 'react';
import { Form, Formik } from 'formik';
import * as Yup from 'yup';
import LoaderForm from './loaderForm';

const validationSchema = Yup.object().shape({
	category_name: Yup.string().required('Category name is required'),
});

type Props = {
	initialValues: any;
	saveHandler: any;
	setInitialValues: any;
	newInitialValues: any;
	formLoading: boolean;
};

const FormComponent = ({
	initialValues,
	saveHandler,
	setInitialValues,
	newInitialValues,
	formLoading,
}: Props) => {
	return (
		<div
			className="modal fade"
			tabIndex={-1}
			id="kt_modal_form_category"
		>
			<div className="modal-dialog modal-dialog-centered">
				<div className="modal-content">
					<div className="modal-header">
						<h5 className="modal-title">
							{initialValues?.category_id
								? 'Edit Category'
								: 'Add Category'}
						</h5>
						<div
							className="btn btn-icon btn-sm btn-active-light-primary ms-2"
							data-bs-dismiss="modal"
							aria-label="Close"
						>
							<i className="bi bi-x-lg"></i>
						</div>
					</div>
					{formLoading ? (
						<LoaderForm />
					) : (
						<Formik
							initialValues={initialValues}
							validationSchema={validationSchema}
							onSubmit={(values, { resetForm }) => {
								const type = values.category_id
									? 'edit'
									: 'add';
								saveHandler(values, resetForm, type);
							}}
							enableReinitialize
						>
							{({ values, errors, touched, handleChange }) => (
								<Form name="formCategory">
									<div className="modal-body">
										<div className="mb-5">
											<label className="form-label required">
												Category Name
											</label>
											<input
												type="text"
												name="category_name"
												className={`form-control ${
													errors.category_name &&
													touched.category_name
														? 'is-invalid'
														: ''
												}`}
												placeholder="Enter category name"
												value={values.category_name}
												onChange={handleChange}
											/>
											{errors.category_name &&
												touched.category_name && (
													<div className="invalid-feedback">
														{errors.category_name}
													</div>
												)}
										</div>
									</div>
									<div className="modal-footer">
										<button
											type="button"
											className="btn btn-light"
											data-bs-dismiss="modal"
											onClick={() =>
												setInitialValues(
													newInitialValues
												)
											}
										>
											Close
										</button>
										<button
											type="submit"
											className="btn btn-primary"
											data-bs-dismiss="modal"
										>
											Save
										</button>
									</div>
								</Form>
							)}
						</Formik>
					)}
				</div>
			</div>
		</div>
	);
};

export default FormComponent;
