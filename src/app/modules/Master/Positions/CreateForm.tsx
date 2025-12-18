/* eslint-disable prettier/prettier */
import React, { useState } from 'react';
import axios from 'axios';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import { headersMultipart } from '../../Helper/services/utils';
import { formPositions, url, ValidationPositions } from './InitValues';
import { alertAfterAction } from '../../Helper/Alert/alertAfterAction';
import ModalConfirmation from '../../Helper/Modal/ModalConfirmation';
// import { createFail } from '../../Helper/Alert/createFail';

type Props = {
	setSubmited: (callback: (prevValue: number) => number) => void;
	options?: Positions[];
	comboPositions: Array<Positions>;
	refetch: any;
};

const CreateForm: React.FC<Props> = ({
	setSubmited,
	options,
	comboPositions,
	refetch,
}) => {
	return (
		<div
			className="offcanvas offcanvas-end"
			tabIndex={-1}
			style={{ zIndex: 1800 }}
			id="addPosition"
			aria-labelledby="offcanvasExampleLabel"
		>
			<div className="offcanvas-header">
				<h5 className="offcanvas-title" id="offcanvasExampleLabel">
					Add Position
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
					initialValues={formPositions}
					validateOnMount
					validationSchema={ValidationPositions}
					onSubmit={async (values, { resetForm }) => {
						const formData = new FormData();
						formData.append('name', values.name);
						formData.append('code', values.code);
						formData.append('descriptions', values.descriptions);
						formData.append('active', values.active);
						await axios({
							method: 'POST',
							url: `${url}/positions`,
							headers: headersMultipart,
							data: formData,
						})
							.then((res) => {
								resetForm();
								alertAfterAction(
									'Add Position',
									res?.data?.message,
									true
								);
								res?.data?.success && refetch();
							})
							.catch((res) => {
								alertAfterAction(
									'Add Position',
									res?.data?.message,
									false
								);
							});
					}}
				>

					{({ isValid,setFieldTouched,
						validateForm,values }) => {
							const touchAllFields = () => {
								const fields = [
									'name',
									'code',
									'isaktif',
									'descriptions'

								];
								fields.forEach((field) => {
									setFieldTouched(field);
								});
							};
	
							const handleClickBtnSubmit = () => {
								touchAllFields();
								// Validate all fields to display error if exist
								validateForm(values).then((err) => {
									if (Object.keys(err).length === 0) {
										return null;
									} else {
										alertAfterAction(
											'Add Positions',
											'Please fill all form',
											false
										);
										return;
									}
								});
							};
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
												{(err) => (
													<span className="text-danger text-end">
														{err}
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
												placeholder="Insert Position Name"
												autoComplete="off"
											/>
											<ErrorMessage name="name">
											{(err) => (
													<span className="text-danger text-end">
														{err}
													</span>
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
												{(err) => (
													<p className="text-danger text-start">
														{err}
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
											<ErrorMessage name="isaktif">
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
												onClick={handleClickBtnSubmit}
												// {() => {
												// 	isValid
												// 		? null
												// 		: alertAfterAction(
												// 				'Add Position',
												// 				'Please fill all form',
												// 				false
												// 		  );
												// }}
											>
												Save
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
			</div>
		</div>
	);
};

export default CreateForm;
