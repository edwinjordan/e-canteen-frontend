import React from 'react';
import { Formik, Form, Field } from 'formik';
import Detail from './Detail';
import ModalConfirmation from '../../../Helper/Modal/ModalConfirmation';
import CkEditor from '../../../Helper/CkEditor/CkEditor';

type Props = {
	dataNotisi: any;
	updateRecommendation: (params: any) => void;
	addComment: (params: any) => void;
	handleSubmit: (values: any) => void;
	navigate: (url: any) => void;
	isChiefAudite: boolean;
	initialValues: any;
	disableSubmit: boolean;
	setDisableSubmit: (disableSubmit: boolean) => void;
};

const View = ({
	dataNotisi,
	updateRecommendation,
	addComment,
	handleSubmit,
	navigate,
	isChiefAudite,
	initialValues,
	disableSubmit,
	setDisableSubmit,
}: Props) => (
	<div className="container-fluid px-0">
		<div className="row">
			<div className="col-12">
				<Formik
					initialValues={initialValues}
					enableReinitialize
					onSubmit={(values) => handleSubmit(values)}
				>
					{({ values, setFieldValue, resetForm }) => (
						<Form>
							<>
								<div className="card mb-10">
									<div
										className={`card-header d-flex align-items-center justify-content-start gap-5`}
									>
										<button
											className="btn btn-sm btn-icon btn-outline btn-outline-primary"
											type="button"
											onClick={() =>
												navigate(
													'/implementation/notisi'
												)
											}
										>
											<i className="bi bi-arrow-left fs-6" />
										</button>
										<h2 className="fs-4 mb-0">
											Notisi Detail
										</h2>
									</div>
									<div className="card-body">
										<h2 className="fs-5 mb-10">
											Detail Audit
										</h2>
										<div className="row px-10 mb-2">
											<div className="col-lg-12">
												<h6 className="fs-7 text-muted mb-4">
													Audit Name
												</h6>
												<p className="fw-semibold">
													{dataNotisi.auditJudul}
												</p>
											</div>
										</div>
										<div className="row px-10">
											<div className="col-lg-6">
												<h6 className="fs-7 text-muted mb-4">
													Preliminary
												</h6>
												<CkEditor
													value={
														dataNotisi.auditProgramPendahuluan
													}
													isDisable
													fitContent
												/>
											</div>
											<div className="col-lg-6">
												<h6 className="fs-7 text-muted mb-4">
													Criteria
												</h6>
												<CkEditor
													value={
														dataNotisi.auditProgramKriteria
													}
													fitContent
													isDisable
												/>
											</div>
										</div>
									</div>
								</div>
								{dataNotisi?.temuan?.map(
									(
										temuan: NotisiDetailType,
										index: number
									) => (
										<Detail
											updateRecommendation={
												updateRecommendation
											}
											addComment={addComment}
											temuan={temuan}
											indexTemuan={index}
											formValues={values}
											setFieldValue={setFieldValue}
											navigate={navigate}
											isChiefAudite={isChiefAudite}
											totalTindaklanjut={
												dataNotisi?.totalTindaklanjut
											}
											setDisableSubmit={setDisableSubmit}
											key={index}
										/>
									)
								)}
								{isChiefAudite && (
									<div
										className="fixed-bottom bg-white px-10 py-5"
										style={{ zIndex: 50 }}
									>
										<div className="w-100 d-flex justify-content-between gap-7 ps-20 pe-10">
											<label className="form-check form-switch form-check-custom form-check-solid form-check-approve me-10">
												<Field
													className="form-check-input"
													type="checkbox"
													role="switch"
													name="approveAll"
													onChange={() => {
														setFieldValue(
															'approveAll',
															!values.approveAll
														);

														for (
															let indexTemuan = 0;
															indexTemuan <
															dataNotisi?.temuan
																?.length;
															indexTemuan++
														) {
															for (
																let indexRecommendation = 0;
																indexRecommendation <
																dataNotisi
																	?.temuan[
																	indexTemuan
																]?.tindaklanjut
																	.length;
																indexRecommendation++
															) {
																setFieldValue(
																	`approve-${indexTemuan}-${dataNotisi?.temuan[indexTemuan]?.tindaklanjut[indexRecommendation].id}`,
																	!values.approveAll
																);
															}
														}

														setDisableSubmit(
															values.approveAll
														);
													}}
													style={{ height: '1.5rem' }}
												/>
												<span className="ms-3 fw-bold">
													I Aggree With All
													Recomendation
												</span>
											</label>
											<button
												type="button"
												data-bs-toggle={
													disableSubmit ? '' : 'modal'
												}
												data-bs-target="#modalSubmit"
												className="btn btn-sm btn-primary"
												disabled={disableSubmit}
											>
												Submit Approval
											</button>
										</div>
									</div>
								)}
								<ModalConfirmation
									typeModal="submit"
									idModal="modalSubmit"
									menu="Notisi"
								/>
							</>
						</Form>
					)}
				</Formik>
			</div>
		</div>
	</div>
);

export default View;
