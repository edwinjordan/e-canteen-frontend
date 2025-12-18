import React from 'react';
import { ErrorMessage, Field, FieldArray, Form, Formik } from 'formik';
import * as Yup from 'yup';
import LoaderForm from './loaderForm';

type Props = {
	initialValues: any;
	saveHandler: any;
	formLoading: any;
	categoriesList: any;
	variansList: any;
	setDeletedVarians?: any;
};

const FormProduct = ({
	initialValues,
	saveHandler,
	formLoading,
	categoriesList,
	variansList,
	setDeletedVarians,
}: Props) => {
	const validationSchema = Yup.object().shape({
		product_code: Yup.string().required('Product code is required'),
		product_name: Yup.string().required('Product name is required'),
		product_category_id: Yup.string().required('Category is required'),
		product_desc: Yup.string(),
		product_photo: Yup.string(),
		varians: Yup.array().of(
			Yup.object().shape({
				varian_name: Yup.string().required('Varian name is required'),
				product_varian_price: Yup.number()
					.min(0, 'Price must be positive')
					.required('Price is required'),
				product_varian_qty_booth: Yup.number()
					.min(0, 'Quantity must be positive')
					.required('Quantity is required'),
			})
		).min(1, 'At least one varian is required'),
	});

	return (
		<>
			<div className="modal fade" tabIndex={-1} id="kt_modal_form_product">
				<div className="modal-dialog modal-xl">
					<div className="modal-content">
						<div className="modal-header">
							<h5 className="modal-title">
								{initialValues.product_id
									? 'Edit Product'
									: 'Add Product'}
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
										initialValues.product_id ? 'edit' : 'add'
									);
									setSubmitting(false);
								}}
								enableReinitialize
							>
								{({ values, isSubmitting, setFieldValue }) => (
									<Form>
										<div className="modal-body" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
											{/* Product Information */}
											<div className="mb-7">
												<h4 className="mb-5">Product Information</h4>
												<div className="row mb-5">
													<div className="col-md-6">
														<label className="required form-label">
															Product Code
														</label>
														<Field
															type="text"
															name="product_code"
															className="form-control"
															placeholder="Enter product code"
														/>
														<div className="text-danger mt-2">
															<ErrorMessage name="product_code" />
														</div>
													</div>
													<div className="col-md-6">
														<label className="required form-label">
															Product Name
														</label>
														<Field
															type="text"
															name="product_name"
															className="form-control"
															placeholder="Enter product name"
														/>
														<div className="text-danger mt-2">
															<ErrorMessage name="product_name" />
														</div>
													</div>
												</div>

												<div className="row mb-5">
													<div className="col-md-6">
														<label className="required form-label">
															Category
														</label>
														<Field
															as="select"
															name="product_category_id"
															className="form-select"
														>
															<option value="">
																Select Category
															</option>
															{categoriesList?.map((category: any) => (
																<option
																	key={category.category_id}
																	value={category.category_id}
																>
																	{category.category_name}
																</option>
															))}
														</Field>
														<div className="text-danger mt-2">
															<ErrorMessage name="product_category_id" />
														</div>
													</div>
													<div className="col-md-6">
														<label className="form-label">
															Product Photo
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
														<label className="form-label">
															Description
														</label>
														<Field
															as="textarea"
															name="product_desc"
															className="form-control"
															placeholder="Enter product description"
															rows={3}
														/>
														<div className="text-danger mt-2">
															<ErrorMessage name="product_desc" />
														</div>
													</div>
												</div>
											</div>

											{/* Varians Section */}
											<div className="mb-7">
												<div className="d-flex justify-content-between align-items-center mb-5">
													<h4 className="mb-0">Product Varians</h4>
												</div>

												<FieldArray name="varians">
													{({ push, remove }) => (
														<>
															{values.varians.map((varian: any, index: number) => (
																<div key={index} className="border rounded p-4 mb-4 position-relative">
																	{/* Hidden field for varian_id when editing */}
																	<Field
																		type="hidden"
																		name={`varians.${index}.varian_id`}
																	/>

																	{values.varians.length > 1 && (
																		<button
																			type="button"
																			className="btn btn-icon btn-sm btn-light-danger position-absolute top-0 end-0 mt-2 me-2"
																			onClick={() => {
																				const varianId = values.varians[index].varian_id;
																				if (varianId && setDeletedVarians) {
																					setDeletedVarians((prev: string[]) => [...prev, varianId]);
																				}
																				remove(index);
																			}}
																		>
																			<i className="bi bi-trash-fill"></i>
																		</button>
																	)}

																	<h6 className="mb-4">
																		Varian {index + 1}

																	</h6>

																	<div className="row mb-3">
																		<div className="col-md-4">
																			<label className="required form-label">
																				Varian Name
																			</label>
																			<Field
																				type="text"
																				name={`varians.${index}.varian_name`}
																				className="form-control"
																				placeholder="Enter varian name"
																			/>
																			<div className="text-danger mt-2">
																				<ErrorMessage name={`varians.${index}.varian_name`} />
																			</div>
																		</div>
																		<div className="col-md-4">
																			<label className="required form-label">
																				Price
																			</label>
																			<Field
																				type="number"
																				name={`varians.${index}.product_varian_price`}
																				className="form-control"
																				placeholder="Enter price"
																				min="0"
																			/>
																			<div className="text-danger mt-2">
																				<ErrorMessage name={`varians.${index}.product_varian_price`} />
																			</div>
																		</div>
																		<div className="col-md-4">
																			<label className="required form-label">
																				Quantity
																			</label>
																			<Field
																				type="number"
																				name={`varians.${index}.product_varian_qty_booth`}
																				className="form-control"
																				placeholder="Enter quantity"
																				min="0"
																			/>
																			<div className="text-danger mt-2">
																				<ErrorMessage name={`varians.${index}.product_varian_qty_booth`} />
																			</div>
																		</div>
																	</div>
																</div>
															))}

															<button
																type="button"
																className="btn btn-light-primary btn-sm"
																onClick={() =>
																	push({
																		varian_id: '',
																		varian_name: '',
																		product_varian_price: 0,
																		product_varian_qty_booth: 0,
																	})
																}
															>
																<i className="bi bi-plus-circle me-2"></i>
																Add Varian
															</button>
														</>
													)}
												</FieldArray>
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

export default FormProduct;
