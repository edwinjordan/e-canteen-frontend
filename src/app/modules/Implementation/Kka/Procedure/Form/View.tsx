import React from 'react';
import { Field, FieldArray, Form, Formik } from 'formik';
import Body from './Body';
import axios from 'axios';
import ModalConfirmation from '../../../../Helper/Modal/ModalConfirmation';
import { getBaseUrl, headersDefault } from '../../../../Helper/services/utils';
import { useNavigate } from 'react-router-dom';
import CkEditor from '../../../../Helper/CkEditor/CkEditor';
import './Form.style.css';
import { isEncoded } from '../../../../Helper/CkEditor/CheckIsEncode';
import { Base64 } from 'js-base64';
import { pushAttachment } from './InitValues';

type Props = {
	comboAuditees: Array<RekomendasiType>;
	isLoadingAttachment: boolean;
	formValues: any;
	auditPaperInformation: AuditPaper;
	procedureId: string;
	handlerSubmit: (values: ResponseTemuan) => void;
	attachment: AttachmentTypes[];
	handlerAttachment: (values: any) => void;
	handleDeleteAttachment: (dokumenId: string) => void;
};

const View = ({ formValues, procedureId, isLoadingAttachment, auditPaperInformation, handlerSubmit, comboAuditees, attachment, handlerAttachment, handleDeleteAttachment }: Props) => {
	const navigateTo = useNavigate();
	return (
		<div className="container-fluid px-0">
			<Formik
				initialValues={formValues}
				enableReinitialize
				onSubmit={(values) => handlerSubmit(values)}
			>
				{({ values, setFieldValue }) => (
					<div className="row">
						<div className="col-12">
							<div className="card">
								<div className="card-header d-flex align-items-center justify-content-start">
									<button
										className="btn btn-icon btn-sm btn-outline btn-outline-primary me-5"
										onClick={() => navigateTo(-1)}
									>
										<i className="bi bi-chevron-left fs-6" />
									</button>
									<span className="fs-4 fw-bold">
										{auditPaperInformation.AuditJudul}
									</span>
								</div>
								<div className="card-body">
									<div className="mb-5">
										<h4 className="mb-5">Audit Program</h4>
										<p className="fs-5">Auditor: {auditPaperInformation.PegawaiName}</p>
										<p className="fs-5">Auditee: {auditPaperInformation.AuditeName}</p>
									</div>
									<div className="row">
										<div className="col-lg-4 col-12 mb-5">
											<h4 className="mb-7">Procces</h4>
											<div
												dangerouslySetInnerHTML={
													isEncoded(`${auditPaperInformation.ProcessName}`)
														? { __html: Base64.decode(`${auditPaperInformation.ProcessName}`) }
														: { __html: `${auditPaperInformation.ProcessName}` }
												}
											></div>
										</div>
										<div className="col-lg-4 col-12 mb-5">
											<h4 className="mb-7">Risk</h4>
											<div
												dangerouslySetInnerHTML={
													isEncoded(`${auditPaperInformation.RiskName}`)
														? { __html: Base64.decode(`${auditPaperInformation.RiskName}`) }
														: { __html: `${auditPaperInformation.RiskName}` }
												}
											></div>
										</div>
										<div className="col-lg-4 col-12 mb-5">
											<h4 className="mb-7">Control</h4>
											<div
												dangerouslySetInnerHTML={
													isEncoded(`${auditPaperInformation.ControlName}`)
														? { __html: Base64.decode(`${auditPaperInformation.ControlName}`) }
														: { __html: `${auditPaperInformation.ControlName}` }
												}
											></div>
										</div>
										<div className="col-lg-4 col-12 mb-5">
											<h4 className="mb-7">Procedure</h4>
											<div
												dangerouslySetInnerHTML={
													isEncoded(`${auditPaperInformation.ProcedureName}`)
														? { __html: Base64.decode(`${auditPaperInformation.ProcedureName}`) }
														: { __html: `${auditPaperInformation.ProcedureName}` }
												}
											></div>
										</div>
									</div>
									<h4 className="mt-5 mb-10">Working Paper</h4>
									<div className="row">
										<div className="col-6">
											<Form>
												<label htmlFor="condition" className="fs-5 fw-bold mb-7">Condition</label>
												<CkEditor
													fieldName={`condition`}
													setFieldValue={setFieldValue}
													value={`${auditPaperInformation.Condition ? auditPaperInformation.Condition : ''}`}
												/>
											</Form>
										</div>
										<div className="col-6">
											<label htmlFor="file" className="fs-5 fw-bold mb-7">Attachment</label>
											{
												attachment?.map((item, index) => (
													<div key={index} className="d-flex gap-2 mb-4">
														<span
															className="bg-light border border-1 rounded-pill d-flex justify-content-start align-items-center px-5 py-4 w-75 cursor-pointer"
														>
															<i className="fi fi-bs-file-pdf text-danger fs-6 me-3 d-flex justify-content-center align-items-center h-100"></i>
															{item.dokumen_name ?
																item.dokumen_name :
																'No File Selected'
															}
														</span>
														<button
															type="button"
															className="btn"
															onClick={() => handleDeleteAttachment(item.dokumen_id)}
														>
															<i className="fi fi-rs-trash text-danger fs-6 cursor-pointer"></i>
														</button>
													</div>
												))
											}
											<Formik
												initialValues={{ file: [] }}
												onSubmit={() => { }}
											>
												{({ values }) => (
													<Form>
														<FieldArray name="file">
															{({ push, remove }) => (
																<>
																	{values?.file?.map((_, index) => (
																		<div key={index} className="d-flex gap-2 mb-4">
																			<input
																				id={`file.[${index}]`}
																				type="file"
																				className="form-control w-75"
																				name={`file.[${index}]`}
																				onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
																					handlerAttachment(event?.currentTarget?.files?.[0]);
																					event.target.value = '';
																					remove(index);
																				}}
																			/>
																			<button
																				type="button"
																				className="btn"
																				onClick={() => remove(index)}
																			>
																				<i className="fi fi-rs-trash text-danger fs-6 cursor-pointer"></i>
																			</button>
																		</div>
																	))}
																	<button
																		className="btn btn-secondary w-75"
																		onClick={() => push(pushAttachment)}
																	>
																		{isLoadingAttachment ? (
																			<span
																				className="indicator-progress"
																				style={{ display: 'block' }}
																			>
																				Please wait...
																				<span className="spinner-border spinner-border-sm align-middle ms-2"></span>
																			</span>
																		) : (
																			<>
																				<i className="fi fi-rs-add fs-6 text-success"></i> Add New Attachment
																			</>
																		)}
																	</button>
																</>
															)}
														</FieldArray>
													</Form>
												)}
											</Formik>
										</div>
									</div>
								</div>
								<div className="card-body p-0">
									<Form>
										<Body values={values} setFieldValue={setFieldValue} comboAuditees={comboAuditees} />
										<nav className="d-flex flex-end sticky-bottom px-5 py-3 bg-white gap-3">
											<button
												type="button"
												data-bs-toggle="modal"
												data-bs-target="#discardModal"
												className="w-100px btn btn-sm btn-outline btn-outline-danger"
											>
												Discard
											</button>
											<button
												data-bs-toggle="modal"
												data-bs-target="#submitModal"
												className="w-100px btn btn-sm btn-primary"
												type="button"
											>
												Save
											</button>
										</nav>
										<ModalConfirmation
											menu="Saving Data"
											middle="Are you sure to save this data?"
											typeModal="kkasubmit"
											idModal="submitModal"
										/>
										<ModalConfirmation
											menu="Discard Data"
											typeModal="discard"
											idModal="discardModal"
										/>
									</Form>
								</div>
							</div>
						</div>
					</div >
				)}
			</Formik>
		</div >
	);
};

export default View;
