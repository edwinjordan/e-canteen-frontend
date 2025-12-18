import React from 'react';
import axios from 'axios';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import { getBaseUrl, headersMultipart } from '../../Helper/services/utils';
import {
	alertAfterAction,
	createSuccess,
} from '../../Helper/Alert/alertAfterAction';
import ModalConfirmation from '../../Helper/Modal/ModalConfirmation';
import { deleteHelper, saveHelper } from '../../Helper/Action/actionHandler';

type Props = {
	refetch: any;
	initialValues: any;
};

const CreateForm: React.FC<Props> = ({ refetch, initialValues }) => {
	return (
		<div
			className="offcanvas offcanvas-end"
			tabIndex={-1}
			style={{ zIndex: 1800 }}
			id="addTypeOfAuditee"
			aria-labelledby="offcanvasExampleLabel"
		>
			<div className="offcanvas-header">
				<h5 className="offcanvas-title" id="offcanvasExampleLabel">
					Add Status Recomendation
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
					initialValues={initialValues}
					// validationSchema={ValidationAudite}
					onSubmit={async (values, { resetForm }) => {
						const formData = new FormData();
						formData.append('kode', values.kode);
						formData.append('name', values.name);
						formData.append('isaktif', values.isaktif);
						formData.append('sort', values.sort);
						formData.append('isopen', values.isopen);
						await axios({
							method: 'POST',
							url: `${getBaseUrl()}/status-rekomendasi/`,
							headers: headersMultipart,
							data: formData,
						})
							.then((res) => {
								if (res?.data?.success) {
									alertAfterAction(
										'Status Recomendation',
										res?.data?.message,
										res?.data?.success
									);
									refetch();
									resetForm();
								} else {
									alertAfterAction(
										'Status Recomendation',
										res?.data?.message,
										res?.data?.success
									);
								}
							})
							.catch((res) => {
								alertAfterAction(
									'Status Recomendation',
									res?.data?.message,
									res?.data?.success,
									false
								);
							});
						// saveHelper({
						// 	url: `${getBaseUrl()}/status-rekomendasi/`,
						// 	dataForm: formData,
						// 	confirm: true,
						// 	callback: (response: any) => {
						// 		if (response.success) {
						// 			// reset form
						// 			resetForm();
						// 		}
						// 	},
						// });
					}}
				>
					<Form>
						<div className="container">
							<div className="row">
								<div className="col-12 h-80px">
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
										{() => (
											<span className="text-danger text-end">
												*Required !
											</span>
										)}
									</ErrorMessage>
								</div>
								<div className="col-12 h-80px">
									<label
										htmlFor="name"
										className="form-label"
									>
										Recomendation
									</label>
									<Field
										name="name"
										className="form-control form-control-sm bg-light border-0"
										placeholder="Insert Recomendation"
										autoComplete="off"
									/>
									<ErrorMessage name="name">
										{() => (
											<p className="text-danger text-end">
												*Required !
											</p>
										)}
									</ErrorMessage>
								</div>
								<div className="col-12 h-80px">
									<label
										htmlFor="name"
										className="form-label"
									>
										Sort
									</label>
									<Field
										name="sort"
										className="form-control form-control-sm bg-light border-0"
										placeholder="Insert sort"
									/>
									<ErrorMessage name="sort">
										{() => (
											<span className="text-danger text-end">
												*Required !
											</span>
										)}
									</ErrorMessage>
								</div>
								<div className="col-12 h-80px">
									<label
										htmlFor="name"
										className="form-label"
									>
										Status
									</label>
									<div className="form-check w-100 d-flex gap-10">
										<label
											htmlFor=""
											className="form-check-label"
										>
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
										<label
											htmlFor=""
											className="form-check-label"
										>
											<Field
												name="isaktif"
												type="radio"
												value="1"
												className="form-check-input ps-5 ms-2"
											/>
											<span className="ps-2">Active</span>
										</label>
									</div>
									<ErrorMessage name="kode">
										{() => (
											<span className="text-danger text-end">
												*Required !
											</span>
										)}
									</ErrorMessage>
								</div>
								<div className="col-12 h-80px">
									<label
										htmlFor="name"
										className="form-label"
									>
										Open
									</label>
									<div className="form-check w-100 d-flex gap-10">
										<label
											htmlFor=""
											className="form-check-label"
										>
											<Field
												name="isopen"
												type="radio"
												value="0"
												className="form-check-input ps-5"
											/>
											<span className="ps-1 me-10">
												Not Open
											</span>
										</label>
										<label
											htmlFor=""
											className="form-check-label"
										>
											<Field
												name="isopen"
												type="radio"
												value="1"
												className="form-check-input ps-5 ms-2"
											/>
											<span className="ps-2">Open</span>
										</label>
									</div>
									<ErrorMessage name="kode">
										{() => (
											<span className="text-danger text-end">
												*Required !
											</span>
										)}
									</ErrorMessage>
								</div>
								<div className="col-lg-12 text-center">
									<button
										className="btn btn-sm btn-primary d-inline w-150px"
										data-bs-toggle="modal"
										data-bs-target="#submitModal"
										type="button"
									>
										Save
									</button>
								</div>
							</div>
						</div>
						<ModalConfirmation
							idModal="submitModal"
							menu="Status Recomendation"
						/>
					</Form>
				</Formik>
			</div>
		</div>
	);
};

export default CreateForm;
