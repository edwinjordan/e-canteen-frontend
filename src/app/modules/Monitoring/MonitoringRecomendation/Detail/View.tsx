import React from 'react';
import NavbarView from './NavbarView';
import LoaderFormDetail from '../../../Helper/LoaderComponents/LoaderFormMaster';
import { useNavigate } from 'react-router-dom';
import NavbarApprove from '../../../Helper/Navbar/NavbarApprove';
import ModalConfirmation from '../../../Helper/Modal/ModalConfirmation';
import { Modal } from 'react-bootstrap';
import ModalApproverList from '../../../Helper/ApproverList/ModalApproverList';
import ModalHistory from '../../../Helper/History/ModalHistory';
import CkEditor from '../../../Helper/CkEditor/CkEditor';

type Props = {
	data: any;
	isLoading: boolean;
	approveHandler: () => Promise<void>;
	rejectHandler: (dataReject: any) => Promise<void>;
	statusRecomendation: any;
	approverRecommendation: { data: Approver[] };
	approverRecommendationLoading: boolean;
	approverRecommendationRefetch: () => void;
	historyRecommendation: { data: History[] };
	historyRecommendationLoading: boolean;
	historyRecommendationRefetch: () => void;
};

const View: React.FC<Props> = ({
	data,
	isLoading,
	approveHandler,
	rejectHandler,
	statusRecomendation,
	approverRecommendation,
	approverRecommendationLoading,
	approverRecommendationRefetch,
	historyRecommendation,
	historyRecommendationLoading,
	historyRecommendationRefetch,
}) => {
	const navigateTo = useNavigate();

	return (
		<div className="container-fluid">
			<div className="row">
				<div className="col-12">
					<div className="card">
						<div className="card-header d-flex justify-content-start gap-5 align-items-center">
							<button
								className="btn btn-sm btn-icon btn-outline btn-outline-primary"
								type="button"
								onClick={() => navigateTo(-1)}
							>
								<i className="bi bi-chevron-left fs-6" />
							</button>
							<span className="fs-4 fw-bold">
								Corrective Action Review
							</span>
						</div>
						<div className="card-body">
							{isLoading ? (
								<LoaderFormDetail />
							) : (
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
												Audit Type
											</span>
											<p className="fw-semibold text-dark">
												{data?.auditTypeName}
											</p>
										</div>
									</div>
									<div className="col-lg-9 col-6 d-flex flex-column gap-2">
										<span className="fs-4 fw-bold">
											Findings & Recomendation Detail
										</span>
										<div className="my-2">
											<label className="form-label text-muted d-block">
												Findings
											</label>
											{data?.findingTitle}
										</div>
										<div className="my-2">
											<label className="form-label text-muted d-block">
												Recomendation
											</label>
											<span>
												<CkEditor
													value={
														data?.recommendationDescription
													}
													isDisable
													fitContent
												/>
											</span>
										</div>

										<div className="my-2">
											<label className="form-label text-muted d-block">
												Corrective Action
											</label>
											<CkEditor
												value={data?.evidence}
												isDisable={!data.isEditable}
											/>
										</div>
										<div className="mt-8">
											<label
												htmlFor="fileEvidance"
												className="form-label form-label-sm text-muted"
											>
												Evidence
											</label>
											<div className="d-flex flex-row gap-5 flex-wrap mb-5">
												{data?.fileEvidences?.map(
													(
														file: any,
														i: React.Key
													) => (
														<a
															key={i}
															href={file?.url}
															target="_blank"
															rel="noopener noreferrer"
															className="bg-light border border-1 rounded-pill text-center p-2"
														>
															<i className="fi fi-bs-file-pdf fs-6 text-danger me-3" />
															{`${
																file?.name
																	? file?.name
																	: 'Undefined'
															}`}
														</a>
													)
												)}
											</div>
										</div>
										{data?.role === 'reviewer' ? (
											<>
												{data?.isReview ? (
													<NavbarApprove
														discardButton={false}
														disabledButton={
															statusRecomendation
														}
														handlerApprove={
															approveHandler
														}
														handlerReject={
															rejectHandler
														}
														approvalRefetch={
															approverRecommendationRefetch
														}
													/>
												) : (
													<div className="position-sticky bottom-0 d-flex justify-content-end gap-5 py-3 bg-white">
														<button
															type="button"
															className="btn btn-sm btn-outline btn-primary btn-outline-primary"
															onClick={() =>
																approverRecommendationRefetch()
															}
															data-bs-toggle="modal"
															data-bs-target="#approver"
														>
															<i className="fi fi-rs-time-past fs-6 me-2" />
															Approver List
														</button>
														<button
															type="button"
															className="btn btn-sm btn-outline btn-primary btn-outline-primary"
															onClick={() =>
																historyRecommendationRefetch()
															}
															data-bs-toggle="modal"
															data-bs-target="#history"
														>
															<i className="fi fi-rs-time-past fs-6 me-2" />
															History
														</button>
													</div>
												)}
												<ModalConfirmation
													typeModal="approve"
													idModal="approveAuditExternal"
													selectedName={`Approve ${data?.title}`}
													handlerApprove={
														approveHandler
													}
												/>
												<ModalConfirmation
													typeModal="reject"
													textArea
													handlerReject={
														rejectHandler
													}
													idModal="rejectAuditExternal"
													selectedName={data?.title}
												/>
												<ModalConfirmation
													typeModal="discard"
													menu="to Review"
													idModal="discardModal"
												/>
											</>
										) : (
											<>
												<NavbarView />
												<ModalConfirmation
													idModal="submit"
													typeModal="submit"
													menu="Detail Monitoring External"
												/>
												<ModalConfirmation
													typeModal="draft"
													idModal="saveDraftModal"
													menu="Detail Monitoring External"
												/>
												<ModalConfirmation
													typeModal="discard"
													menu="to Review"
													idModal="discardModal"
												/>
											</>
										)}
									</div>
								</div>
							)}
						</div>
					</div>
				</div>
			</div>
			<ModalApproverList
				data={approverRecommendation}
				isLoading={approverRecommendationLoading}
			/>
			<ModalHistory
				data={historyRecommendation}
				isLoading={historyRecommendationLoading}
			/>
		</div>
	);
};

export default View;
