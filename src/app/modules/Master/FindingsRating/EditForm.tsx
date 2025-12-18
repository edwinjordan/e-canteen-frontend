import React from 'react';
import { ErrorMessage, Field, Form, Formik, FormikHelpers } from 'formik';
import {
	getBaseUrl,
	headersDefault,
	headersMultipart,
} from '../../Helper/services/utils';
import {
	alertAfterAction,
	createSuccess,
} from '../../Helper/Alert/alertAfterAction';

import ModalConfirmation from '../../Helper/Modal/ModalConfirmation';

import axios from 'axios';

type Props = {
	selected: any;
	refetch: any;
	endpoint: string;
	submitHandler?: ((
		values: any,
		formikHelpers: FormikHelpers<any>
	) => void | Promise<any>) &
		void;
	menuName: string;
};

const EditForm: React.FC<Props> = ({
	selected,
	endpoint,
	menuName,
	refetch,
}) => {
	return (
		<div
			className="offcanvas offcanvas-end"
			tabIndex={-1}
			style={{ zIndex: 1800 }}
			id="editTypeOfAuditee"
			aria-labelledby="offcanvasExampleLabel"
		>
			<div className="offcanvas-header">
				<h5 className="offcanvas-title" id="offcanvasExampleLabel">
					{menuName}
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
					initialValues={selected}
					enableReinitialize
					// validationSchema={ValidationAudite}
					onSubmit={async (values, { resetForm }) => {
						const formData = new FormData();
						formData.append('kode', values.kode);
						formData.append('name', values.name);
						formData.append('isaktif', values.isaktif);
						formData.append('sort', values.sort);
						await axios({
							method: 'POST',
							url: `${getBaseUrl()}/rating-temuan/${
								selected?.id
							}`,
							headers: headersMultipart,
							data: formData,
						})
							.then((res) => {
								if (res?.data?.success) {
									refetch();
									resetForm();
									alertAfterAction(
										'Audite Types',
										res?.data?.message,
										res?.data?.success
									);
								} else {
									alertAfterAction(
										'Audite Types',
										res?.data?.message,
										res?.data?.success
									);
								}
							})
							.catch(() => {
								alertAfterAction(
									'Audite Types',
									'Somethings Wrong!',
									false
								);
							});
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
										Type Auditee Name
									</label>
									<Field
										name="name"
										className="form-control form-control-sm bg-light border-0"
										placeholder="Insert Audite Name"
										autoComplete="off"
									/>
									<ErrorMessage name="nama">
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
								<div className="col-lg-12 text-center">
									<button
										className="btn btn-sm btn-primary d-inline w-150px"
										data-bs-toggle="modal"
										data-bs-target="#editModal"
										type="button"
									>
										Edit
									</button>
								</div>
							</div>
						</div>
						<ModalConfirmation
							typeModal="submit"
							idModal="editModal"
							menu="Findings Rate"
						/>
					</Form>
				</Formik>
			</div>
		</div>
	);
};

export default EditForm;
