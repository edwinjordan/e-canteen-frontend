import React from 'react';
import CardHeader from '../../../Monitoring/AuditeExternal/CardHeader';
import NavbarApprove from '../../../Helper/Navbar/NavbarApprove';
import LoaderTable from '../../../Helper/LoaderComponents/LoaderTable';
import { toAbsoluteUrl } from '../../../../../_metronic/helpers';
import ModalConfirmation from '../../../Helper/Modal/ModalConfirmation';
import TooltipComponent from '../../../Helper/Tooltip/Tooltip';
import ModalApproverList from '../../../Helper/ApproverList/ModalApproverList';
import ModalHistory from '../../../Helper/History/ModalHistory';
import dayjs from 'dayjs';
import { formatDate } from '@formatjs/intl';
import { formatDateHelper } from '../../../Helper/util/dateformatter';
import CkEditor from '../../../Helper/CkEditor/CkEditor';

type Props = {
	data: any;
	isLoading: boolean;
	statusExternal: boolean;
	approveHandler: () => Promise<void>;
	rejectHandler: (dataReject: string) => Promise<void>;
	approverExternal: { data: Approver[] };
	approverExternalLoading: boolean;
	approverExternalRefetch: () => void;
	historyExternal: { data: History[] };
	historyExternalLoading: boolean;
	historyExternalRefetch: () => void;
};

const View: React.FC<Props> = ({
	data,
	isLoading,
	statusExternal,
	approveHandler,
	rejectHandler,
	approverExternal,
	approverExternalLoading,
	approverExternalRefetch,
	historyExternal,
	historyExternalLoading,
	historyExternalRefetch,
}) => {
	if (!data === undefined) return null;
	return (
		<div className="container-fluid px-0">
			<div className="row">
				<div className="col-12">
					<div className="card">
						<CardHeader menu="Detail External Audit" />
						<div className="card-body">
							{isLoading ? (
								<LoaderTable />
							) : (
								<>
									<div className="row">
										<div className="col-lg-4 col-6 my-3">
											<p>Task Title</p>
											<h6>{data?.title}</h6>
										</div>
										<div className="col-lg-4 col-6 my-3">
											<p>Report Number</p>
											<h6>{data?.reportNumber}</h6>
										</div>
										<div className="col-lg-4 col-6 my-3">
											<p>Report Date</p>
											<h6>
												{formatDateHelper(
													data?.reportDate
												)}
											</h6>
										</div>
										<div className="col-lg-4 col-6 my-3 my-lg-7">
											<p>Audit Period</p>
											<h6>{data?.period}</h6>
										</div>
										<div className="col-lg-4 col-6 my-3 my-lg-7">
											<p>PIC Auditee</p>
											<h6>PIC</h6>
										</div>
										<div className="col-lg-4 col-6 my-3 my-lg-7">
											<p>Category </p>
											<h6>{data?.activityType}</h6>
										</div>
									</div>
									<div className="row">
										<div className="col-12">
											<table className="table">
												<thead className="border fw-semibold">
													<tr>
														<th className="w-50px px-2">
															No.
														</th>
														<th>Findings</th>
														<th className="ps-8">
															Recomendation
														</th>
													</tr>
												</thead>
												<tbody>
													{data?.findings?.map(
														(
															finding: any,
															indexFinding: number
														) => (
															<tr
																key={
																	indexFinding
																}
																className="border"
															>
																<th className="text-center px-2 align-middle">
																	{indexFinding +
																		1}
																</th>
																<td className="align-middle col-6">
																	{
																		finding.title
																	}
																</td>
																<td className="p-0 col-6">
																	{data.findings[
																		indexFinding
																	]?.recommendations?.map(
																		(
																			recomendation: any,
																			indexRecomendation: number
																		) => {
																			return (
																				<span
																					className="d-flex flex-column border-bottom px-0 py-2"
																					key={
																						recomendation.id
																					}
																				>
																					<span className="ms-8">
																						<CkEditor
																							value={
																								recomendation.description
																							}
																							isDisable
																							fitContent
																						/>
																					</span>
																					<span className="d-flex align-items-center ms-8 my-2 py-2">
																						<span className="me-2 fw-light">
																							PIC
																							:
																						</span>
																						{recomendation?.pics?.map(
																							(
																								pic: any
																							) => {
																								return (
																									<div
																										key={
																											pic.id
																										}
																									>
																										{`${pic.auditeName}, ${pic.name}`}
																									</div>
																								);
																							}
																						)}
																					</span>
																					<span className="ms-8">
																						<span>
																							Period
																							:{' '}
																						</span>
																						<span>
																							{formatDateHelper(
																								recomendation.start
																							)}{' '}
																							s/d{' '}
																							{formatDateHelper(
																								recomendation.end
																							)}
																						</span>
																					</span>
																				</span>
																			);
																		}
																	)}
																</td>
															</tr>
														)
													)}
												</tbody>
											</table>
										</div>
									</div>
								</>
							)}
						</div>
					</div>
				</div>
				{data?.role === 'reviewer' && data?.isReview === true ? (
					<>
						<NavbarApprove
							discardButton={false}
							disabledButton={statusExternal}
							handlerApprove={approveHandler}
							handlerReject={rejectHandler}
							approvalRefetch={approverExternalRefetch}
						/>
						<ModalConfirmation
							idModal="approveAuditExternal"
							selectedName={data?.title}
							handlerApprove={approveHandler}
							typeModal="approve"
						/>
						<ModalConfirmation
							idModal="rejectAuditExternal"
							typeModal="reject"
							selectedName={data?.title}
							handlerReject={rejectHandler}
							textArea
						/>
					</>
				) : (
					<div className="position-sticky bottom-0 d-flex justify-content-end gap-5 py-3 bg-white">
						<button
							type="button"
							className="btn btn-sm btn-outline btn-primary btn-outline-primary"
							onClick={() => approverExternalRefetch()}
							data-bs-toggle="modal"
							data-bs-target="#approver"
						>
							<i className="fi fi-rs-time-past fs-6 me-2" />
							Approver List
						</button>
						<button
							type="button"
							className="btn btn-sm btn-outline btn-primary btn-outline-primary"
							onClick={() => historyExternalRefetch()}
							data-bs-toggle="modal"
							data-bs-target="#history"
						>
							<i className="fi fi-rs-time-past fs-6 me-2" />
							History
						</button>
					</div>
				)}
			</div>
			<ModalApproverList
				data={approverExternal}
				isLoading={approverExternalLoading}
			/>
			<ModalHistory
				data={historyExternal}
				isLoading={historyExternalLoading}
			/>
		</div>
	);
};

export default View;
