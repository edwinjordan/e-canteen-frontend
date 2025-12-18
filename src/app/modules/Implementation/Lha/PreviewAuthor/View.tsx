import React, { useCallback } from 'react';
import { Formik } from 'formik';
import { getBaseUrl, getFormattedDate } from '../../../Helper/services/utils';
import { useNavigate } from 'react-router-dom';
import BigSkeletonLoader from '../../../Helper/LoaderComponents/BigSkeletonLoader';
import ModalConfirmation from '../../../Helper/Modal/ModalConfirmation';
import ModalHistory from '../../../Helper/History/ModalHistory';
import ModalApproverList from '../../../Helper/ApproverList/ModalApproverList';
import DetailReviewAuditPreparation from '../ModalDetailAudit';

function decodeHTML(content: string) {
	const decoded = atob(content);
	const parser = new DOMParser();
	const doc = parser.parseFromString(decoded, 'text/html');
	const textInsideTag = doc.querySelector('p')?.textContent;
	return textInsideTag;
}

type Props = {
	initialValues: any;
	frameLoading: boolean;
	docUrl: string;
	onFrameLoad: (event: any) => void;
	handlerReject: (e: any) => void;
	handlerApprove: (e: any) => void;
	isLoading: boolean;
	historyLha: { data: History[] };
	historyLhaLoading: boolean;
	approvalLha: { data: Approver[] };
	approvalLhaLoading: boolean;
};

const View = ({
	initialValues,
	frameLoading,
	docUrl,
	onFrameLoad,
	isLoading,
	handlerReject,
	handlerApprove,
	historyLha,
	historyLhaLoading,
	approvalLha,
	approvalLhaLoading,
}: Props) => {
	const navigateTo = useNavigate();
	return (
		<div className="container-fluid px-0">
			<div className="row">
				<div className="col-lg-12">
					<div className="card">
						<div className="card-header d-flex align-items-center justify-content-start gap-4">
							<button
								className="btn btn-sm btn-icon btn-outline btn-outline-primary"
								onClick={() => navigateTo(-1)}
							>
								<i className="bi bi-chevron-left"></i>
							</button>
							<span className="fs-4 fw-bold">
								Final Report Review
							</span>
						</div>
						{isLoading ? (
							<div className="card-body min-h-500px p-7">
								<BigSkeletonLoader />
							</div>
						) : (
							<div className="card-body min-h-500px">
								{initialValues.htmlDocument && (
									<div
										className="w-100 h-650px px-2 pb-2 d-flex flex-column"
										style={{
											background: '#191919',
										}}
									>
										<div className="px-6 py-5">
											<h3 className="text-white mb-0">
												PDF Viewer
											</h3>
										</div>
										<iframe
											onLoad={(event: any) =>
												onFrameLoad(event)
											}
											srcDoc={`
														<style>
															body {
																margin: 0;
															}

															.page {
																background-color: #fff;
																padding: 30px 15px;
															}

															pagebreak .page {
																margin-top: 10px;
															}
														</style>
														${(() => {
															const htmlDocument =
																document.createElement(
																	'div'
																) as any;
															htmlDocument.innerHTML =
																atob(
																	initialValues.htmlDocument
																);

															htmlDocument
																.querySelectorAll(
																	'.page'
																)
																.forEach(
																	(
																		element: any,
																		index: number
																	) => {
																		if (
																			index >
																			0
																		) {
																			element
																				.querySelector(
																					':first-child'
																				)
																				.insertAdjacentHTML(
																					'beforebegin',
																					atob(
																						initialValues.headerDocument
																					)
																				);
																		}
																	}
																);
															htmlDocument.querySelector(
																'#date'
															).innerText =
																getFormattedDate(
																	initialValues?.date ||
																		new Date(),
																	{
																		noTime: true,
																	}
																);
															htmlDocument.querySelector(
																'#date'
															).innerText =
																getFormattedDate(
																	initialValues?.date ||
																		new Date(),
																	{
																		noTime: true,
																	}
																);
															htmlDocument.querySelector(
																'.auditNoLHA'
															).innerText =
																initialValues?.noLha;
															htmlDocument
																.querySelectorAll(
																	'.auditTglLHA'
																)
																.forEach(
																	(
																		element: any
																	) => {
																		element.innerText =
																			getFormattedDate(
																				initialValues?.tgl ||
																					new Date(),
																				{
																					shortNumericDate:
																						true,
																					reverse:
																						true,
																				}
																			);
																	}
																);
															htmlDocument.querySelector(
																'#auditTujuan'
															).innerText =
																decodeHTML(
																	initialValues?.goals
																);
															htmlDocument.querySelector(
																'#auditPendahuluan'
															).innerText =
																decodeHTML(
																	initialValues?.prelimenary
																);
															htmlDocument.querySelector(
																'#auditKriteria'
															).innerText =
																decodeHTML(
																	initialValues?.criteria
																);
															return htmlDocument.innerHTML;
														})()}
													`}
											className={`w-100 h-100 ${
												frameLoading ? 'invisible' : ''
											}`}
										></iframe>
									</div>
								)}
							</div>
						)}

						<div className="card-footer sticky-bottom bg-white p-4 row">
							<div className="col-6">
								<button
									type="button"
									className="btn btn-sm btn-outline btn-primary btn-outline-primary mt-5 py-3"
									data-bs-toggle="modal"
									data-bs-target="#detailAudit"
								>
									See Audit Details
								</button>
							</div>
							<div className="col-6 d-flex flex-end">
								<button
									type="button"
									className="btn btn-sm btn-outline btn-primary btn-outline-primary me-5"
									data-bs-toggle="modal"
									data-bs-target="#approver"
								>
									<span className="pt-2">
										<i className="fi fi-rs-time-past" />
										Approver List
									</span>
								</button>
								<button
									type="button"
									className="btn btn-sm btn-outline btn-primary btn-outline-primary me-5"
									data-bs-toggle="modal"
									data-bs-target="#history"
								>
									<span className="pt-2">
										<i className="fi fi-rs-time-past" />
										History
									</span>
								</button>
								{!initialValues.isSubmitted && (
									<>
										<button
											className="btn btn-sm btn-outline btn-outline-danger me-5"
											data-bs-toggle="modal"
											data-bs-target="#reject"
										>
											Reject
										</button>
										<button
											className="btn btn-sm btn-primary"
											data-bs-toggle="modal"
											data-bs-target="#approve"
										>
											Approve
										</button>
									</>
								)}
							</div>
						</div>

						<ModalConfirmation
							typeModal="reject"
							idModal="reject"
							handlerReject={handlerReject}
							textArea
						/>
						<ModalConfirmation
							typeModal="approve"
							idModal="approve"
							handlerApprove={handlerApprove}
						/>

						<ModalHistory
							data={historyLha}
							isLoading={historyLhaLoading}
						/>
						<ModalApproverList
							data={approvalLha}
							isLoading={approvalLhaLoading}
						/>
						<DetailReviewAuditPreparation />
					</div>
				</div>
			</div>
		</div>
	);
};

export default View;
