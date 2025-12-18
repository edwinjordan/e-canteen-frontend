import axios from 'axios';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import React from 'react';
import FormSidbar1 from '../../Helper/LoaderComponents/FormSidbar1';
import { headersMultipart } from '../../Helper/services/utils';
import { initialValues, url, ValidationPositions } from './InitValues';
import { alertAfterAction } from '../../Helper/Alert/alertAfterAction';
import ModalConfirmation from '../../Helper/Modal/ModalConfirmation';

type Props = {
	options: Positions[];
	idPositions: string;
	setSubmited: (callback: (prevValue: number) => number) => void;
	editPositions: initialValues;
	loaderPositions: boolean;
	comboPositions: Array<Positions>;
	refetch: any;
};

const EditForm: React.FC<Props> = ({
	options,
	idPositions,
	editPositions,
	loaderPositions,
	comboPositions,
	refetch,
}) => {
	return (
		<div
			className="offcanvas offcanvas-end"
			tabIndex={-1}
			style={{ zIndex: 1800 }}
			id="editPositions"
			aria-labelledby="editPositionsLabel"
		>
			<div className="offcanvas-header">
				<h5 className="offcanvas-title" id="editPositionsLabel">
					Edit Positions
				</h5>
				<button
					type="button"
					className="btn-close text-reset"
					data-bs-dismiss="offcanvas"
					aria-label="Close"
				></button>
			</div>
			<div className="offcanvas-body">
				{loaderPositions ? (
					<FormSidbar1 />
				) : (
					<Formik
						initialValues={editPositions}
						validateOnMount
						validationSchema={ValidationPositions}
						enableReinitialize={true}
						onSubmit={async (values) => {
							const formData = new FormData();
							formData.append('name', values.name);
							formData.append('code', values.code);
							formData.append(
								'descriptions',
								values.descriptions
							);
							formData.append('active', values.active);
							await axios({
								method: 'POST',
								url: `${url}/positions/${idPositions}`,
								headers: headersMultipart,
								data: formData,
							}).then((res) => {
								if (res?.data?.success) {
									refetch();
									alertAfterAction(
										'Add Positions',
										res?.data?.message,
										true
									);
								} else {
									alertAfterAction(
										'Add Positions',
										res?.data?.message,
										true
									);
								}
							});
						}}
					>
						{({ isValid }) => {
							return (
								<Form>
									<div className="container">
										<div className="row">
											<div className="col-12 h-80px">
												<label
													htmlFor="code"
													className="form-label"
												>
													Code
												</label>
												<Field
													name="code"
													className="form-control form-control-sm bg-light border-0"
													placeholder="Insert Code"
													autoComplete="off"
												/>
												<ErrorMessage name="code">
													{() => (
														<span className="text-danger text-start">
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
													Positions Name
												</label>
												<Field
													name="name"
													className="form-control form-control-sm bg-light border-0"
													placeholder="Insert Audite Name"
													autoComplete="off"
												/>
												<ErrorMessage name="name">
													{() => (
														<p className="text-danger text-start">
															*Required !
														</p>
													)}
												</ErrorMessage>
											</div>
											<div className="col-12 h-80px">
												<label
													htmlFor="descriptions"
													className="form-label"
												>
													Description
												</label>
												<Field
													name="descriptions"
													className="form-control form-control-sm bg-light border-0"
													placeholder="Insert descriptions"
													autoComplete="off"
												/>
												<ErrorMessage name="descriptions">
													{() => (
														<p className="text-danger text-start">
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
														htmlFor="active"
														className="form-check-label"
													>
														<Field
															name="active"
															type="radio"
															value="0"
															className="form-check-input ps-5"
														/>
														<span className="ps-1 me-10">
															Non Active
														</span>
													</label>
													<label
														htmlFor="active"
														className="form-check-label"
													>
														<Field
															name="active"
															type="radio"
															value="1"
															className="form-check-input ps-5 ms-2"
														/>
														<span className="ps-2">
															Active
														</span>
													</label>
												</div>
												<ErrorMessage name="active">
													{() => (
														<span className="text-danger text-start">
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
													onClick={() => {
														isValid
															? null
															: alertAfterAction(
																	'Add Position',
																	'Please fill all form',
																	false
															  );
													}}
												>
													Submit
												</button>
											</div>
										</div>
									</div>
									{isValid ? (
										<ModalConfirmation
											idModal="submitModal"
											menu="Position"
											typeModal="submit"
										/>
									) : (
										<></>
									)}
								</Form>
							);
						}}
					</Formik>
				)}
			</div>
		</div>
	);
};

export default EditForm;
