import React, { useState } from 'react';
import axios from 'axios';
import {
	ErrorMessage,
	Field,
	FieldArray,
	Form,
	Formik,
	FormikHelpers,
} from 'formik';
import ModalConfirmation from '../../Helper/Modal/ModalConfirmation';

type Props = {
	initialValues: any;
	selected?: LevelRiskGroupType;
	menuName?: string;
	endpoint: string;
	submitHandler: (data: any, endpoint: string) => Promise<void>;
	updateHandler: (data: any, id: string) => Promise<void>;
};

const CreateForm: React.FC<Props> = ({
	initialValues,
	endpoint,
	submitHandler,
	updateHandler,
}) => {
	return (
		<div
			className="offcanvas offcanvas-end min-w-800px"
			tabIndex={-1}
			style={{ zIndex: 1800 }}
			id="addRiskLevelGroup"
			aria-labelledby="offcanvasExampleLabel"
		>
			<div className="offcanvas-header">
				<h5 className="offcanvas-title" id="offcanvasExampleLabel">
					Add Risk Level Group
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
					onSubmit={(values) => {
						if (!values?.id) {
							submitHandler(values, 'level-resiko-grup');
						} else {
							updateHandler(values, initialValues?.id);
						}
					}}
				>
					{({ values, isValid }) => (
						<Form>
							<div className="container">
								<div className="row">
									<div className="col-12 h-80px">
										<label
											htmlFor="name"
											className="form-label"
										>
											Group Level Name
										</label>
										<Field
											name="name"
											className="form-control form-control-sm bg-light border-0"
											placeholder="Insert Code"
											autoComplete="off"
										/>
										<ErrorMessage name="name">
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
										<div>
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
													Inactive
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
									<div className="col-12 my-5">
										<FieldArray name="levelResiko">
											{({ push, remove }) => (
												<>
													<button
														type="button"
														className="btn btn-sm btn-primary my-3"
														onClick={() =>
															push({
																name: '',
																color: '#000000',
																rentangAudit: 0,
																awal: 0,
																akhir: 0,
															})
														}
													>
														Add Risk Level
													</button>
													<div className="row">
														<div className="col-12 mh-250px">
															{values?.levelResiko?.map(
																(
																	itemLevel: LevelResikoType,
																	indexLevel: number
																) => {
																	return (
																		<div
																			className="border border-dashed rounded rounded-3 p-3 mb-3"
																			key={
																				indexLevel
																			}
																		>
																			<div className="row">
																				<div className="col-lg-6 col-md-6 col-sm-12 d-flex flex-row">
																					<div className="text-muted fs-7 me-3">
																						{indexLevel +
																							1}

																						.
																					</div>
																					<div className="d-flex flex-column w-100">
																						<div className="mb-3">
																							<label
																								className="form-label text-muted fs-7"
																								htmlFor={`levelResiko[${indexLevel}].name`}
																							>
																								Level
																								Name
																							</label>
																							<Field
																								name={`levelResiko[${indexLevel}].name`}
																								className="form-control form-control-sm form-control-solid"
																								placeholder="Insert Risk Level Name"
																								autoComplete="off"
																							/>
																						</div>
																						<div className="mb-3">
																							<label
																								className="form-label text-muted fs-7"
																								htmlFor=""
																							>
																								Range
																								Value
																							</label>
																							<div className="input-group input-group-solid input-group-sm mb-5">
																								<Field
																									name={`levelResiko[${indexLevel}].awal`}
																									className="form-control form-control-sm form-control-solid"
																									placeholder="1-10"
																									min="0"
																									max="10"
																									type="float"
																									value={
																										itemLevel?.awal >
																										10
																											? 10
																											: itemLevel?.awal
																									}
																									style={{
																										borderRightColor:
																											'#E4E6EF',
																									}}
																								/>
																								<span className="input-group-text ">
																									to
																								</span>
																								<Field
																									name={`levelResiko[${indexLevel}].akhir`}
																									className="form-control form-control-sm form-control-solid"
																									placeholder="1-10"
																									min="0"
																									max="10"
																									type="float"
																									value={
																										itemLevel?.akhir >
																										10
																											? 10
																											: itemLevel?.akhir
																									}
																								/>
																							</div>
																						</div>
																					</div>
																				</div>
																				<div className="col-lg-6 col-md-6 col-sm-12 d-flex flex-row">
																					<div className="d-flex flex-column w-100">
																						<div className="mb-3">
																							<label
																								className="form-label text-muted fs-7"
																								htmlFor={`levelResiko[${indexLevel}].rentangAudit`}
																							>
																								Audit
																								Range
																							</label>
																							<Field
																								name={`levelResiko[${indexLevel}].rentangAudit`}
																								className="form-control form-control-sm form-control-solid"
																								placeholder="1-10"
																								min="0"
																								type="number"
																							/>
																						</div>
																						<div className="mb-3">
																							<label
																								className="form-label text-muted fs-7"
																								htmlFor={`levelResiko[${indexLevel}].color`}
																							>
																								Color
																								Identity
																							</label>
																							<label
																								className="d-flex align-items-center gap-4"
																								htmlFor={`${itemLevel}[${indexLevel}]`}
																							>
																								<Field
																									name={`levelResiko[${indexLevel}].color`}
																									className="form-control form-control-sm w-50px"
																									placeholder="1-10"
																									min="0"
																									max="10"
																									type="color"
																								/>
																								<span>
																									{
																										itemLevel.color
																									}
																								</span>
																							</label>
																						</div>
																					</div>
																					<div className="ms-3">
																						<i
																							className="bi bi-dash-square-fill fs-4 text-danger cursor-pointer"
																							onClick={() =>
																								remove(
																									indexLevel
																								)
																							}
																						></i>
																					</div>
																				</div>
																			</div>
																		</div>
																	);
																}
															)}
															<div className="col-lg-12 text-center pb-10">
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
													{/* <table className="table w-100">
														<thead>
															<tr className="fw-bold">
																<th>No.</th>
																<th className="min-w-250px">
																	Name
																</th>
																<th className="min-w-100px">
																	Color
																</th>
																<th>Start</th>
																<th>End</th>
																<th></th>
															</tr>
														</thead>
														<tbody>
														</tbody>
													</table> */}
												</>
											)}
										</FieldArray>
									</div>
								</div>
							</div>
							{isValid ? (
								<ModalConfirmation
									idModal="submitModal"
									menu="Risk Level"
									typeModal="submit"
								/>
							) : (
								<></>
							)}

							{/* <ModalConfirmation
								idModal="submitModal"
								menu="Risk Level"
								typeModal="submit"
							/> */}
						</Form>
					)}
				</Formik>
			</div>
		</div>
	);
};

export default CreateForm;
