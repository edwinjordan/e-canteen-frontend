import React from 'react';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import ModalConfirmation from '../../Helper/Modal/ModalConfirmation';

type Props = {
	refetch: any;
	initialValues: any;
	submitHandler: (values: AuditType) => void;
};

const CreateForm: React.FC<Props> = ({
	refetch,
	initialValues,
	submitHandler,
}) => {
	return (
		<div
			className="offcanvas offcanvas-end"
			tabIndex={-1}
			style={{ zIndex: 1800 }}
			id="addAuditType"
			aria-labelledby="offcanvasExampleLabel"
		>
			<div className="offcanvas-header">
				<h5 className="offcanvas-title" id="offcanvasExampleLabel">
					Add Audite Type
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
					enableReinitialize
					// validationSchema={ValidationAudite}
					onSubmit={(values, { resetForm }) => {
						submitHandler(values);
						resetForm();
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
										Audit Type Name
									</label>
									<Field
										name="name"
										className="form-control form-control-sm bg-light border-0"
										placeholder="Insert Audit Type Name"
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
							menu="Create Auditee"
						/>
					</Form>
				</Formik>
			</div>
		</div>
	);
};

export default CreateForm;
