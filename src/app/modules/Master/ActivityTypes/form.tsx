import React from 'react';
import axios from 'axios';
import { ErrorMessage, Field, Form, Formik, FormikHelpers } from 'formik';
import { headersDefault, getBaseUrl } from '../../Helper/services/utils';
import ModalConfirmation from '../../Helper/Modal/ModalConfirmation';
import Combobox from '../../Helper/Combobox';
import LoaderForm from './loaderForm';

type Props = {
	initialValues: TypeOfActivityType;
	submitHandler: (values: TypeOfActivityType) => void;
	refetch: any;
	endpoint: string;
	detailTypeLoading: boolean;
	comboAuditTypes: any;
};

const CreateForm: React.FC<Props> = ({
	initialValues,
	endpoint,
	submitHandler,
	detailTypeLoading,
	comboAuditTypes,
}) => {
	return (
		<div
			className="offcanvas offcanvas-end min-w-500px"
			tabIndex={-1}
			style={{ zIndex: 1800 }}
			id="addTypeOfAuditee"
			aria-labelledby="offcanvasExampleLabel"
		>
			<div className="offcanvas-header">
				<h5 className="offcanvas-title" id="offcanvasExampleLabel">
					{initialValues?.id ? `Edit` : `Add`} Activity Types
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
					enableReinitialize
					// eslint-disable-next-line @typescript-eslint/require-await
					onSubmit={async (values) => submitHandler(values)}
				>
					<Form>
						{detailTypeLoading ? (
							<LoaderForm />
						) : (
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
											Type of Activity
										</label>
										<Field
											name="name"
											className="form-control form-control-sm bg-light border-0"
											placeholder="Insert Activity Type"
											autoComplete="off"
										/>
										<ErrorMessage name="name">
											{(err) => (
												<p className="text-danger text-end">
													*Required !
												</p>
											)}
										</ErrorMessage>
									</div>
									<div className="col-12 h-80px">
										<label
											htmlFor="detailTipe"
											className="form-label"
										>
											Audit Type
										</label>
										<div>
											<Field
												className="form-control form-control-sm form-control-solid"
												name={`detailTipe`}
												placeholder="Select Audit Type"
												isMulti={true}
												component={Combobox}
												options={comboAuditTypes}
											/>
										</div>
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
												<span className="ps-2">
													Active
												</span>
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
											Tipe
										</label>
										<div className="form-check w-100 d-flex gap-10">
											<label
												htmlFor=""
												className="form-check-label"
											>
												<Field
													name="tipe"
													type="radio"
													value="0"
													className="form-check-input ps-5"
												/>
												<span className="ps-1 me-10">
													Internal
												</span>
											</label>
											<label
												htmlFor=""
												className="form-check-label"
											>
												<Field
													name="tipe"
													type="radio"
													value="1"
													className="form-check-input ps-5 ms-2"
												/>
												<span className="ps-2">
													External
												</span>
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
						)}
						<ModalConfirmation
							typeModal="submit"
							idModal="submitModal"
							menu={
								initialValues?.id
									? `Edit Activity Types`
									: `Create	 Activity Types`
							}
						/>
					</Form>
				</Formik>
			</div>
		</div>
	);
};

export default CreateForm;
