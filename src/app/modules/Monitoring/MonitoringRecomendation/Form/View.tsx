import { ErrorMessage, Field, Form, Formik } from 'formik';
import React from 'react';
import DropzoneFileEvidence from './DropzoneFileEvidence';
import LoaderFormDetail from '../../../Helper/LoaderComponents/LoaderFormMaster';
import ModalConfirmation from '../../../Helper/Modal/ModalConfirmation';
import { useNavigate } from 'react-router-dom';
import CkEditor from '../../../Helper/CkEditor/CkEditor';

type Props = {
	data: any;
	initialValues: any;
	isLoading: boolean;
	ValidationScheme: any;
	onSubmit: (values: any) => void;
};

const View: React.FC<Props> = ({
	data,
	initialValues,
	isLoading,
	ValidationScheme,
	onSubmit,
}) => {
	const navigate = useNavigate();
	return (
		<div className="container-fluid">
			<div className="row">
				<div className="col-12">
					<div className="card">
						<div className="card-header d-flex align-items-center justify-content-start gap-5">
							<button
								className="btn btn-sm btn-icon btn-outline btn-outline-primary"
								type="button"
								onClick={() =>
									navigate(
										'/monitoring/monitoring-rekomendasi'
									)
								}
							>
								<i className="bi bi-arrow-left fs-6" />
							</button>
							<span className="fs-4 fw-bold">
								Form Realization Recommendation
							</span>
						</div>
						{isLoading ? (
							<LoaderFormDetail />
						) : (
							<div className="card-body">
								<div className="row">
									<div className="col-lg-3 col-6 d-flex flex-column gap-2">
										<span className="fs-4 fw-bold">
											Detail Audit
										</span>
										<div className="">
											<span className="text-muted">
												No.Lha
											</span>
											<p className="fw-semibold text-dark">
												{data?.noLha}
											</p>
										</div>
										<div className="">
											<span className="text-muted">
												Date
											</span>
											<p className="fw-semibold text-dark">
												{data?.date}
											</p>
										</div>
										<div className="">
											<span className="text-muted">
												Audit Title
											</span>
											<p className="fw-semibold text-dark">
												{data?.title}
											</p>
										</div>
										<div className="">
											<span className="text-muted">
												Activity Type
											</span>
											<p className="fw-semibold text-dark">
												{data?.activityTypeName}
											</p>
										</div>
										<div className="">
											<span className="text-muted">
												Audite Type
											</span>
											<p className="fw-semibold text-dark">
												{data?.auditTypeName}
											</p>
										</div>
										<div className="">
											<span className="text-muted">
												Audite Name
											</span>
											<p className="fw-semibold text-dark">
												{data?.auditTypeName}
											</p>
										</div>
										{data.audit_team_lead_name && (
											<>
												<div className="">
													<span className="text-muted">
														Team Leader
													</span>
													<p className="fw-semibold text-dark">
														{data.audit_team_lead_name}
													</p>
												</div>
												{data.auditAuditorData.map((value: any, index: number) => (
													<>
														<div className="row">
															<div className="col-lg-6">
																<span className="fw-semibold text-dark">
																	Team Member {index + 1}
																</span>
															</div>
															<div className="col-lg-6">
																<p className="fw-semibold text-dark">
																	{value.name}
																</p>
															</div>
														</div>
													</>
												))}
											</>
										)}
									</div>
									<div className="col-lg-9 col-6 d-flex flex-column gap-2">
										<span className="fs-4 fw-bold">
											Detail Temuan & Rekomendasi
										</span>
										<div className="my-2">
											<label className="form-label text-muted d-block">
												Temuan
											</label>
											{data?.findingTitle}
										</div>
										<div className="my-2">
											<label className="form-label text-muted d-block">
												Rekomendasi
											</label>
											<span>
												<CkEditor
													value={
														data?.recommendationDescription
													}
													isDisable={true}
													fitContent={true}
												/>

											</span>
										</div>
										<Formik
											initialValues={initialValues}
											enableReinitialize
											validationSchema={ValidationScheme}
											onSubmit={(values) =>
												onSubmit(values)
											}
										>
											{({ values, setFieldValue }) => (
												<Form>
													<div className="">
														<label className="form-label text-muted">
															Tindak Lanjut
														</label>
														<CkEditor fieldName="evidence" setFieldValue={setFieldValue} value={initialValues.evidence} isDisable={!data.isEditable} />
														<ErrorMessage name="evidence">
															{(msg) => (
																<span className="text-danger">
																	{msg}
																</span>
															)}
														</ErrorMessage>
													</div>
													<div className="mt-8">
														<label
															htmlFor="fileEvidence"
															className="form-label form-label-sm text-muted"
														>
															Evidence
														</label>
														<div className="d-flex flex-row gap-5 flex-wrap mb-5">
															{values?.fileEvidences ? (
																values?.fileEvidences?.map(
																	(
																		file: any,
																		fileIndex: number
																	) => (
																		<span
																			key={
																				fileIndex
																			}
																			className="bg-light border border-1 rounded-pill text-center p-2"
																		>
																			<i className="fi fi-bs-file-pdf text-danger fs-6 me-3" />
																			{`${file.name}`}
																			{data.isEditable && (
																				<button className="btn p-0 ms-5">
																					<i
																						className="bi bi-x-circle-fill fs-6"
																						onClick={() => {
																							setFieldValue(
																								'fileEvidences',
																								[
																									...values.fileEvidences.filter(
																										(
																											fileFilter: any,
																											fileFilterIndex: number
																										) =>
																											fileFilterIndex !==
																											fileIndex
																									),
																								]
																							);

																							if (
																								file.id
																							) {
																								setFieldValue(
																									'deletedFileIds',
																									[
																										...values.deletedFileIds,
																										file.id,
																									]
																								);
																							}
																						}}
																					/>
																				</button>
																			)}
																		</span>
																	)
																)
															) : (
																<></>
															)}
														</div>
														<label
															className="form-label text-muted w-100"
															htmlFor="fileEvindence"
														>
															{data.isEditable && (
																<DropzoneFileEvidence
																	setFieldValue={
																		setFieldValue
																	}
																	formValues={
																		values
																	}
																/>
															)}
														</label>
														<ErrorMessage name="fileEvidences">
															{(msg) => (
																<span className="text-danger">
																	{msg}
																</span>
															)}
														</ErrorMessage>
													</div>

													{data.isEditable && (
														<div className="position-sticky bottom-0 right-0 d-flex justify-content-end gap-5 py-3 bg-white">
															<button
																className="w-100px btn btn-outline btn-sm btn-outline-danger"
																type="button"
																data-bs-toggle="modal"
																data-bs-target="#discardModal"
															>
																Discard
															</button>
															<button
																className="w-100px btn btn-outline btn-sm btn-outline-primary"
																type="button"
																data-bs-toggle="modal"
																data-bs-target="#draftModal"
																onClick={() =>
																	setFieldValue(
																		'status',
																		0
																	)
																}
															>
																Save Draft
															</button>
															<button
																className="w-100px btn btn-primary btn-sm"
																type="button"
																data-bs-toggle="modal"
																data-bs-target="#submitModal"
																onClick={() =>
																	setFieldValue(
																		'status',
																		1
																	)
																}
															>
																Send
															</button>
														</div>
													)}
													<ModalConfirmation
														typeModal="draft"
														idModal="draftModal"
														menu="Monitoring External"
														selectedName={
															data?.title
														}
													/>
													<ModalConfirmation
														typeModal="submit"
														idModal="submitModal"
														menu="Monitoring External"
														selectedName={
															data?.title
														}
													/>
													<ModalConfirmation
														typeModal="discard"
														menu="Monitoring External"
														idModal="discardModal"
														selectedName={
															data?.title
														}
													/>
												</Form>
											)}
										</Formik>
									</div>
								</div>
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	);
};

export default View;
