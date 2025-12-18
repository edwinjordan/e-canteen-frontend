import { Field } from 'formik';
import React, { useState } from 'react';
import { toAbsoluteUrl } from '../../../../../_metronic/helpers';
import { getFormattedDate } from '../../../Helper/services/utils';
import CkEditor from '../../../Helper/CkEditor/CkEditor';

type Props = {
	temuan: any;
	updateRecommendation: (params: any) => void;
	addComment: (params: any) => void;
	formValues: any;
	setFieldValue: (fieldName: string, value: any) => void;
	navigate: (url: any) => void;
	isChiefAudite: boolean;
	totalTindaklanjut: number;
	setDisableSubmit: (disableSubmit: boolean) => void;
	indexTemuan: number;
};

const NotisiDetail: React.FC<Props> = ({
	temuan,
	updateRecommendation,
	addComment,
	formValues,
	setFieldValue,
	navigate,
	isChiefAudite,
	totalTindaklanjut,
	setDisableSubmit,
	indexTemuan,
}) => {
	const [loadMore, setLoadMore] = useState<number>(3);
	const notNullComment = (komen: string) => {
		if (komen?.length) {
			return false;
		} else {
			return true;
		}
	};

	function hasCreatedAtProperty(obj: any): obj is { createdAt: any } {
		return 'createdAt' in obj;
	}

	return (
		<div className={indexTemuan === 0 ? `card` : `card my-10`}>
			<div className="card-header d-flex align-items-center">
				<h3 className="fs-5 text-primary mb-0">
					Findings: {temuan.temuanJudul}
				</h3>
			</div>
			<div className="card-body">
				<label className="fw-semibold text-muted mb-5">
					Description
				</label>
				<CkEditor value={temuan.temuanDeskripsi} isDisable />
			</div>
			<div className="card-body">
				{temuan.tindaklanjut.map(
					(tindaklanjut: NotisiTindaklanjutType, index: number) => {
						return (
							<div key={index} className="mb-10">
								<div className="mb-5 d-flex align-items-center justify-content-between">
									<h3 className="fs-5 mb-0">
										Recommendation {index + 1}
									</h3>
									{isChiefAudite && (
										<label className="form-check form-switch form-check-custom form-check-solid form-check-approve me-10">
											<Field
												className="form-check-input"
												type="checkbox"
												role="switch"
												name={`approve-${indexTemuan}-${tindaklanjut.id}`}
												onChange={() => {
													setFieldValue(
														`approve-${indexTemuan}-${tindaklanjut.id}`,
														!formValues[
															`approve-${indexTemuan}-${tindaklanjut.id}`
														]
													);

													const approvedData =
														Object.fromEntries(
															Object.entries(
																formValues
															).filter(
																([
																	key,
																	value,
																]) => {
																	return (
																		key !==
																			'approveAll' &&
																		value ===
																			true
																	);
																}
															)
														);

													const totalApproved =
														Object.keys(
															approvedData
														).length +
														(formValues[
															`approve-${indexTemuan}-${tindaklanjut.id}`
														]
															? -1
															: 1);
													if (
														totalTindaklanjut ===
														totalApproved
													) {
														setFieldValue(
															'approveAll',
															true
														);
														setDisableSubmit(false);
													} else {
														setFieldValue(
															'approveAll',
															false
														);
														setDisableSubmit(true);
													}
												}}
												style={{ height: '1.5rem' }}
											/>
										</label>
									)}
								</div>
								<div className="d-flex align-items-center gap-5 mb-9">
									<div className="badge badge-light-primary max-w-200px"></div>
									<div className="bg-gray-200 p-3 rounded-3 w-100 d-flex flex-column px-5 p-5">
										<div className="mb-3">
											<span
												className="badge py-3 px-4"
												style={{
													background: '#2E90FA',
												}}
											>
												{tindaklanjut.auditeName}
											</span>
										</div>
										<div className="d-flex flex-stack gap-5">
											{(() => {
												if (
													isChiefAudite ||
													formValues[
														`edit-recommendation-${indexTemuan}-${index}`
													] === false
												) {
													return (
														<span className="fw-bold">
															<CkEditor
																value={
																	formValues[
																		`recommendation-${indexTemuan}-${index}`
																	]
																}
																isDisable={true}
																fitContent={
																	true
																}
															/>
														</span>
													);
												}
												return (
													<CkEditor
														value={
															formValues[
																`current-recommendation-${indexTemuan}-${index}`
															]
														}
														fieldName={`recommendation-${indexTemuan}-${index}`}
														setFieldValue={
															setFieldValue
														}
														fitContent
													/>
												);
											})()}
											{(() => {
												if (
													isChiefAudite === false &&
													(tindaklanjut.auditeApproved ===
														'0' ||
														tindaklanjut.auditeApproved ===
															null)
												) {
													if (
														formValues[
															`edit-recommendation-${indexTemuan}-${index}`
														]
													) {
														return (
															<div className="d-flex gap-3">
																<button
																	className="btn p-0"
																	onClick={() => {
																		// setFieldValue(
																		// 	`recommendation-${indexTemuan}-${index}`,
																		// 	formValues[
																		// 		`current-recommendation-${indexTemuan}-${index}`
																		// 	]
																		// );
																		setFieldValue(
																			`edit-recommendation-${indexTemuan}-${index}`,
																			false
																		);
																	}}
																>
																	<i className="fi fi-rs-cross fs-6 text-danger" />
																</button>
																<button
																	type="button"
																	className="btn p-0"
																	onClick={(
																		e
																	) => {
																		e.preventDefault();
																		updateRecommendation(
																			{
																				tindakLanjutId:
																					tindaklanjut.id,
																				data: {
																					description:
																						formValues[
																							`recommendation-${indexTemuan}-${index}`
																						],
																				},
																				onSuccess:
																					() => {
																						setFieldValue(
																							`current-recommendation-${indexTemuan}-${index}`,
																							formValues[
																								`recommendation-${indexTemuan}-${index}`
																							]
																						);
																						setFieldValue(
																							`edit-recommendation-${indexTemuan}-${index}`,
																							false
																						);
																					},
																			}
																		);
																	}}
																>
																	<i className="fi fi-rs-check fs-6 text-success" />
																</button>
															</div>
														);
													}

													return (
														<button
															className="btn p-0"
															onClick={() => {
																setFieldValue(
																	`edit-recommendation-${indexTemuan}-${index}`,
																	true
																);
															}}
														>
															<i className="fi fi-ss-pencil text-body fs-6" />
														</button>
													);
												}
											})()}
										</div>
									</div>
								</div>
								<div className="ps-8">
									<div className="mb-7">
										<h4 className="fs-6 mb-0">
											<i
												className="bi bi-chat-right-fill pe-2 text-primary fs-6 position-relative"
												style={{ top: '1.5px' }}
											/>
											Comment
											<span className="text-gray-400 fw-light">
												({tindaklanjut.comment.length})
											</span>
										</h4>
									</div>
									{(loadMore ===
										tindaklanjut.comment.length ||
										loadMore >
											tindaklanjut.comment.length) && (
										<button
											className={`btn p-0 text-primary mb-5 ${
												tindaklanjut.comment.length <=
													3 && 'd-none'
											}`}
											type="button"
											onClick={() => setLoadMore(3)}
										>
											Less Comment
										</button>
									)}
									{tindaklanjut.comment.length > 0 ? (
										<button
											className={
												tindaklanjut.comment.length ==
													loadMore ||
												tindaklanjut.comment.length <
													loadMore
													? `d-none`
													: `btn p-0 text-primary mb-5`
											}
											type="button"
											onClick={() =>
												setLoadMore(loadMore + 3)
											}
										>
											Load More
										</button>
									) : (
										<p className="mb-5">No comment</p>
									)}
									<div>
										{tindaklanjut.comment
											.sort(
												(a, b) =>
													(new Date(
														a.createdAt
													) as any) -
													(new Date(
														b.createdAt
													) as any)
											)
											.map(
												(
													comment: any,
													index: number
												) => {
													if (
														index >
														tindaklanjut.comment
															.length -
															1 -
															loadMore
													) {
														return (
															<div
																className="d-flex align-items-center gap-3"
																key={comment.id}
															>
																<img
																	alt="Logo"
																	src={toAbsoluteUrl(
																		'media/avatars/blank.png'
																	)}
																	className="h-20px h-lg-30px rounded-circle align-self-start"
																/>{' '}
																<div className="mb-5">
																	<span className="fs-4 fw-bold d-block">
																		{
																			comment.createdByName
																		}
																	</span>
																	<small className="text-muted">
																		Commented
																		on{' '}
																		{getFormattedDate(
																			comment.createdAt
																		)}
																		, by{' '}
																		<span className="fw-bold text-dark">
																			{
																				comment.createdByName
																			}
																		</span>
																	</small>
																	<p className="mb-0">
																		{
																			comment.deskripsi
																		}
																	</p>
																</div>
															</div>
														);
													}
												}
											)}
									</div>
									{(tindaklanjut.auditeApproved === '0' ||
										tindaklanjut.auditeApproved ===
											null) && (
										<div className="d-flex gap-3 mt-0">
											<img
												alt="Logo"
												src={toAbsoluteUrl(
													'media/avatars/blank.png'
												)}
												className="h-20px h-lg-30px rounded-circle align-self-start"
											/>
											<Field
												type="text"
												name={`comment-${indexTemuan}-${index}`}
												className="form-control form-control-sm form-control-solid"
												placeholder="Drop your reply here.."
												onKeyDown={(event: any) => {
													if (event.key === 'Enter') {
														event.preventDefault();
														event.target.nextSibling.click();
													}
												}}
											/>
											<button
												className="btn btn-sm btn-icon"
												type="button"
												disabled={notNullComment(
													formValues[
														`comment-${indexTemuan}-${index}`
													]
												)}
												onClick={() => {
													addComment({
														tindakLanjutId:
															tindaklanjut.id,
														data: {
															comment:
																formValues[
																	`comment-${indexTemuan}-${index}`
																],
														},

														temuanId:
															temuan.temuanId,
														onSuccess: () =>
															setFieldValue(
																`comment-${indexTemuan}-${index}`,
																''
															),
													});
												}}
											>
												<i className="fi fi-ss-paper-plane-top text-primary fs-6" />
											</button>
										</div>
									)}
								</div>
							</div>
						);
					}
				)}
			</div>
		</div>
	);
};

export default NotisiDetail;
