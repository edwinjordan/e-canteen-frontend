import React from 'react';
import { Field, FieldArray, FieldProps, Form, Formik, replace } from 'formik';
import { Tab, TabList, TabPanel, Tabs } from 'react-tabs';
import { years } from '../../../Helper/services/utils';
import ModalSaveDraft from './ModalSaveDraft';
import DatePicker from 'react-datepicker';
import dayjs from 'dayjs';
import ModalConfirmation from '../../../Helper/Modal/ModalConfirmation';
import CkEditor from '../../../Helper/CkEditor/CkEditor';

type Props = {
	initialValues: any;
	selectedAuditTab: number;
	selectedFindingTab: number;
	onAddAudit: (params: any) => void;
	onRemoveAudit: (auditLength: number, remove: () => void) => void;
	onAddFinding: (findingLength: number, push: (data: any) => void) => void;
	onRemoveFinding: (findingLength: number, remove: () => void) => void;
	onAddRecommendation: (push: (data: any) => void) => void;
	onRemoveRecommendation: (remove: () => void) => void;
	onChangeAuditTab: (params: any) => void;
	onChangeFindingTab: (tabIndex: number) => void;
	auditTypes: any;
	activityTypes: any;
	findingRatings: any;
	findingCategories: any;
	riskCriterias: any;
	auditees: any;
	findingId?: string;
	onSaveDraft: (params: any) => void;
	onSubmit: (params: any) => void;
	roleExternal: string;
	isSubmitted: boolean;
};

const View: React.FC<Props> = ({
	initialValues,
	selectedAuditTab,
	selectedFindingTab,
	onAddAudit,
	onRemoveAudit,
	onAddFinding,
	onRemoveFinding,
	onAddRecommendation,
	onRemoveRecommendation,
	onChangeAuditTab,
	onChangeFindingTab,
	auditTypes,
	activityTypes,
	findingRatings,
	findingCategories,
	riskCriterias,
	auditees,
	findingId,
	onSaveDraft,
	onSubmit,
	roleExternal,
	isSubmitted,
}) => {
	return (
		<div className="container-fluid px-0">
			<div className="row">
				<div className="col-12">
					<Formik
						initialValues={initialValues}
						enableReinitialize
						onSubmit={(values) => {
							onSubmit(values);
						}}
					>
						{({ values, isSubmitting, setFieldValue }) => (
							<Form>
								<div className="row">
									<div className="col-lg-3 col-12 position-relative">
										<div className="card sticky-lg-top">
											<div className="card-header d-flex align-items-center">
												<span className="fs-4 fw-bold">
													External Audit
												</span>
											</div>
											<div className="card-body">
												<label className="form-label-sm pb-2">
													Audit Period
												</label>
												<Field
													className="form-select form-select-sm form-select-solid"
													name="period"
												>
													{({
														field,
													}: FieldProps) => (
														<DatePicker
															{...field}
															className="w-100 h-fill form-control form-control-sm pe-5 d-block"
															showYearPicker
															dateFormat={'yyyy'}
															selected={
																new Date(
																	values.period,
																	0
																)
															}
															onChange={(date) =>
																setFieldValue(
																	'period',
																	date
																		?.getFullYear()
																		.toString()
																)
															}
														/>
													)}
												</Field>
											</div>
										</div>
									</div>

									<div className="col-lg-9 col-12">
										<FieldArray name="audit">
											{({
												push,
												remove,
												replace: replaceAudit,
											}) => (
												<Tabs
													className="my-10 my-lg-0"
													selectedIndex={
														selectedAuditTab
													}
													onSelect={(
														index: number,
														lastIndex: number
													) =>
														index !== lastIndex &&
														onChangeAuditTab({
															tabIndex: index,
															currentIndex:
																lastIndex,
															formValues: values,
															replace:
																replaceAudit,
															setFieldValue,
														})
													}
												>
													<TabList className="p-0 mb-0 mt-0">
														{values?.audit?.map(
															(
																item: any,
																index: number
															) => (
																<Tab
																	className="d-inline px-10 py-5 bg
														rounded-top bg-white opacity-50
														fw-semibold fs-5 cursor-pointer"
																	selectedClassName=" opacity-100"
																	key={index}
																>
																	<span className="me-4">
																		Penugasan{' '}
																		{index +
																			1}
																	</span>
																	<i
																		className={
																			index !==
																			0
																				? 'bi bi-dash-square-fill fs-4 text-danger'
																				: 'd-none'
																		}
																		onClick={(
																			event
																		) => {
																			event.stopPropagation();
																			onRemoveAudit(
																				values
																					.audit
																					.length,
																				() => {
																					remove(
																						index
																					);
																				}
																			);
																		}}
																	></i>
																</Tab>
															)
														)}
														{findingId ===
															undefined && (
															<button
																className="btn btn-secondary btn-light-white m-0 py-5 rounded-0 fw-semibold"
																onClick={() =>
																	onAddAudit({
																		formValues:
																			values,
																		push,
																		replace:
																			replaceAudit,
																		setFieldValue,
																	})
																}
																type="button"
																disabled={
																	isSubmitted
																}
															>
																<i className="bi bi-plus-circle-fill text-success fs-4"></i>
																Add Audit
															</button>
														)}
													</TabList>
													{values.audit?.map(
														(
															item: any,
															index: number
														) => (
															<TabPanel
																className="bg-white ps-0"
																key={index}
																style={{
																	borderTopRightRadius:
																		'10px',
																	borderBottomLeftRadius:
																		'10x',
																	borderBottomRightRadius:
																		'10px',
																}}
															>
																<FieldArray
																	name={`audit[${index}].findings`}
																>
																	{({
																		push,
																		remove,
																	}) => (
																		<Tabs
																			className="row"
																			selectedIndex={
																				selectedFindingTab
																			}
																			onSelect={(
																				index: number
																			) =>
																				onChangeFindingTab(
																					index
																				)
																			}
																		>
																			<div className="col-12">
																				<div className="row p-5">
																					<div className="col-lg-6 my-5">
																						<label
																							htmlFor={`audit[${index}].title`}
																							className="form-label-sm form-label"
																						>
																							Task
																							Title
																						</label>
																						<Field
																							name={`audit[${index}].title`}
																							className="form-control form-control-sm form-control-solid"
																							placeholder="Insert "
																						/>
																					</div>
																					<div className="col-lg-6 my-5">
																						<label
																							htmlFor={`audit[${index}].typeId`}
																							className="form-label-sm form-label"
																						>
																							Audit
																							Type
																						</label>
																						<Field
																							as="select"
																							className="form-select form-select-sm form-select-solid"
																							name={`audit[${index}].typeId`}
																						>
																							<option
																								value=""
																								disabled
																							>
																								Select
																								Audit
																								Type
																							</option>
																							{auditTypes?.map(
																								(
																									auditType: any
																								) => (
																									<option
																										value={
																											auditType.id
																										}
																										key={
																											auditType.id
																										}
																									>
																										{
																											auditType.name
																										}
																									</option>
																								)
																							)}
																						</Field>
																					</div>
																					<div className="col-lg-6 my-5">
																						<label
																							htmlFor={`audit[${index}].reportNumber`}
																							className="form-label-sm form-label"
																						>
																							Report
																							Number
																						</label>
																						<Field
																							name={`audit[${index}].reportNumber`}
																							className="form-control form-control-sm form-control-solid"
																							placeholder="Insert "
																						/>
																					</div>
																					<div className="col-lg-6 my-5">
																						<label
																							htmlFor={`audit[${index}].reportDate`}
																							className="form-label-sm form-label"
																						>
																							Report
																							Date
																						</label>
																						<DatePicker
																							selected={
																								(values
																									.audit[
																									index
																								]
																									.reportDate &&
																									new Date(
																										values.audit[
																											index
																										].reportDate
																									)) ||
																								null
																							}
																							onChange={(
																								val
																							) => {
																								setFieldValue(
																									`audit[${index}].reportDate`,
																									val
																										? dayjs(
																												val
																										  ).format(
																												'YYYY-MM-DD'
																										  )
																										: null
																								);
																							}}
																							dateFormat="yyyy-MM-dd"
																							placeholderText="Select a date"
																							className="form-control form-control-sm form-control-solid border border-1 w-100"
																						/>
																					</div>
																					<div className="col-lg-6 my-5">
																						<label
																							htmlFor={`audit[${index}].activityTypeId`}
																							className="form-label-sm form-label"
																						>
																							Activity
																							Type
																						</label>
																						<Field
																							as="select"
																							className="form-select form-select-sm form-select-solid"
																							name={`audit[${index}].activityTypeId`}
																						>
																							<option
																								value=""
																								disabled
																							>
																								Select
																								Activity
																								Type
																							</option>
																							{activityTypes?.map(
																								(
																									activityType: any
																								) => (
																									<option
																										value={
																											activityType.id
																										}
																										key={
																											activityType.id
																										}
																									>
																										{
																											activityType.name
																										}
																									</option>
																								)
																							)}
																						</Field>
																					</div>
																				</div>
																			</div>
																			<div className="col-lg-2 col-3 ps-0">
																				<TabList className="w-100 ps-2">
																					{values?.audit[
																						index
																					]?.findings?.map(
																						(
																							finding: any,
																							indexFinding: number
																						) => (
																							<Tab
																								className="w-100 h-75px border rounded-0 border-1 d-flex px-5 opacity-50
																					gap-3 fs-6 fw-semibold align-items-center
																					justify-content-between cursor-pointer"
																								selectedClassName="bg-light opacity-100"
																								key={`${index}-${indexFinding}`}
																							>
																								<span>
																									Findings{' '}
																									{indexFinding +
																										1}
																								</span>
																								<i
																									className={`bi bi-dash-square-fill fs-3 text-danger cursor-pointer
																						${indexFinding === 0 && ' d-none'}`}
																									onClick={(
																										event
																									) => {
																										event.stopPropagation();
																										onRemoveFinding(
																											values
																												.audit[
																												index
																											]
																												?.findings
																												?.length,
																											() => {
																												remove(
																													indexFinding
																												);
																											}
																										);
																									}}
																								></i>
																							</Tab>
																						)
																					)}
																					<button
																						className="w-100 btn btn-active-light border rounded-0 border-0 px-0"
																						onClick={() =>
																							onAddFinding(
																								values
																									.audit[
																									index
																								]
																									?.findings
																									?.length,
																								push
																							)
																						}
																						type="button"
																						disabled={
																							isSubmitted
																						}
																					>
																						<i className="bi bi-plus-circle-fill text-success fs-4"></i>
																						New
																						Temuan
																					</button>
																				</TabList>
																			</div>
																			<div className="col-lg-10 col-9">
																				{values?.audit[
																					index
																				]?.findings?.map(
																					(
																						finding: any,
																						indexFinding: number
																					) => (
																						<TabPanel
																							key={`${index}-${indexFinding}`}
																						>
																							<div className="row p-5">
																								<div className="col-lg-12 my-5 d-flex d-flex">
																									<label
																										htmlFor={`audit[${index}].findings[${indexFinding}].title`}
																										className="form-label-sm w-150px form-label pt-2"
																									>
																										Title
																										Findings
																									</label>
																									<Field
																										name={`audit[${index}].findings[${indexFinding}].title`}
																										className="form-control form-control-sm form-control-solid w-50"
																										placeholder="Insert"
																									></Field>
																								</div>
																								<div className="col-lg-12 my-5 d-flex d-flex">
																									<label
																										htmlFor={`audit[${index}].findings[${indexFinding}].description`}
																										className="form-label-sm w-150px form-label pt-2"
																									>
																										Description
																									</label>
																									<Field
																										name={`audit[${index}].findings[${indexFinding}].description`}
																										className="form-control form-control-sm form-control-solid w-50"
																										placeholder="Insert"
																									>
																										{({
																											field,
																										}: FieldProps) => (
																											<CkEditor
																												{...field}
																												value={
																													field.value
																														? field.value
																														: 'no description provided'
																												}
																												fieldName={`audit[${index}].findings[${indexFinding}].description`}
																												setFieldValue={
																													setFieldValue
																												}
																											/>
																										)}
																									</Field>
																								</div>
																								<div className="col-lg-12 my-5 d-flex">
																									<label
																										htmlFor={`audit[${index}].findings[${indexFinding}].rating`}
																										className="form-label-sm w-150px form-label pt-2"
																									>
																										Finding
																										Rating
																									</label>
																									<Field
																										as="select"
																										className="form-select form-select-sm form-select-solid w-50"
																										name={`audit[${index}].findings[${indexFinding}].rating`}
																									>
																										<option
																											value=""
																											disabled
																										>
																											Select
																											Finding
																											Rating
																										</option>
																										{findingRatings?.map(
																											(
																												findingRating: any
																											) => (
																												<option
																													value={
																														findingRating.rating_temuan_id
																													}
																													key={
																														findingRating.rating_temuan_id
																													}
																												>
																													{
																														findingRating.rating_temuan_name
																													}
																												</option>
																											)
																										)}
																									</Field>
																								</div>
																								<div className="col-lg-12 my-5 d-flex">
																									<label
																										htmlFor={`audit[${index}].findings[${indexFinding}].category`}
																										className="form-label-sm w-150px form-label pt-2"
																									>
																										Category
																									</label>
																									<Field
																										as="select"
																										className="form-select form-select-sm form-select-solid w-50"
																										name={`audit[${index}].findings[${indexFinding}].category`}
																									>
																										<option
																											value=""
																											disabled
																										>
																											Select
																											Category
																										</option>
																										{findingCategories?.map(
																											(
																												findingCategory: any
																											) => (
																												<option
																													value={
																														findingCategory.id
																													}
																													key={
																														findingCategory.id
																													}
																												>
																													{
																														findingCategory.nama
																													}
																												</option>
																											)
																										)}
																									</Field>
																								</div>
																								<div className="col-lg-12 my-5 d-flex">
																									<label
																										htmlFor={`audit[${index}].findings[${indexFinding}].riskType`}
																										className="form-label-sm w-150px form-label pt-2"
																									>
																										Findings
																										Type
																									</label>
																									<Field
																										as="select"
																										className="form-select form-select-sm form-select-solid w-50"
																										name={`audit[${index}].findings[${indexFinding}].riskType`}
																									>
																										<option
																											value=""
																											disabled
																										>
																											Select
																											Findings
																											Type
																										</option>
																										{riskCriterias?.map(
																											(
																												riskCriteria: any
																											) => (
																												<option
																													value={
																														riskCriteria.id
																													}
																													key={
																														riskCriteria.id
																													}
																												>
																													{
																														riskCriteria.nama
																													}
																												</option>
																											)
																										)}
																									</Field>
																								</div>
																							</div>
																							<FieldArray
																								name={`audit[${index}].findings[${indexFinding}].recommendations`}
																							>
																								{({
																									push,
																									remove,
																								}) => (
																									<div className="col-12 overflow-auto">
																										<button
																											className="btn btn-primary btn-sm"
																											onClick={() =>
																												onAddRecommendation(
																													push
																												)
																											}
																											type="button"
																											disabled={
																												isSubmitted
																											}
																										>
																											Add
																											Recomendation
																										</button>
																										<table className="w-100 table table-bordered my-4 min-w-600px">
																											<thead>
																												<tr className="border border-1 text-center">
																													<th>
																														No.
																													</th>
																													<th>
																														Recomendation
																													</th>
																													<th>
																														PIC
																													</th>
																													<th>
																														Start
																														Date
																													</th>
																													<th>
																														End
																														Date
																													</th>
																													<th></th>
																												</tr>
																											</thead>
																											<tbody>
																												{finding?.recommendations?.map(
																													(
																														recommendation: any,
																														indexRecommendation: number
																													) => (
																														<tr
																															className="border border-1"
																															key={
																																index +
																																'-' +
																																indexFinding +
																																'-' +
																																indexRecommendation
																															}
																														>
																															<td className="w-50px text-center">
																																{indexRecommendation +
																																	1}
																															</td>
																															<td className="w-300px w-auto p-3">
																																<Field
																																	name={`audit[${index}].findings[${indexFinding}].recommendations[${indexRecommendation}].description`}
																																	id=""
																																	className="w-100 form-control form-control-sm"
																																>
																																	{({
																																		field,
																																	}: FieldProps) => (
																																		<CkEditor
																																			{...field}
																																			setFieldValue={
																																				setFieldValue
																																			}
																																			fieldName={`audit[${index}].findings[${indexFinding}].recommendations[${indexRecommendation}].description`}
																																		/>
																																	)}
																																</Field>
																															</td>
																															<td className="w-150px p-3">
																																{recommendation.pics.map(
																																	(
																																		pic: any,
																																		picIndex: number
																																	) => (
																																		<Field
																																			name={`audit[${index}].findings[${indexFinding}].recommendations[${indexRecommendation}].pics[${picIndex}].picId`}
																																			id=""
																																			key={
																																				picIndex
																																			}
																																			className="w-100 form-select form-select-sm"
																																			as="select"
																																		>
																																			<option
																																				value={
																																					''
																																				}
																																				disabled
																																			>
																																				Select
																																				PIC
																																			</option>
																																			{auditees?.map(
																																				(
																																					auditee: any
																																				) => (
																																					<option
																																						value={
																																							auditee.id
																																						}
																																						key={
																																							auditee.id
																																						}
																																					>
																																						{
																																							auditee.name
																																						}
																																					</option>
																																				)
																																			)}
																																		</Field>
																																	)
																																)}
																															</td>
																															<td className="w-150px w-auto p-3">
																																<DatePicker
																																	selected={
																																		(values
																																			.audit[
																																			index
																																		]
																																			.findings[
																																			indexFinding
																																		]
																																			.recommendations[
																																			indexRecommendation
																																		]
																																			.start &&
																																			new Date(
																																				values.audit[
																																					index
																																				].findings[
																																					indexFinding
																																				].recommendations[
																																					indexRecommendation
																																				].start
																																			)) ||
																																		null
																																	}
																																	onChange={(
																																		val
																																	) => {
																																		setFieldValue(
																																			`audit[${index}].findings[${indexFinding}].recommendations[${indexRecommendation}].start`,
																																			dayjs(
																																				val
																																			).format(
																																				'YYYY-MM-DD'
																																			)
																																		);
																																	}}
																																	dateFormat="yyyy-MM-dd"
																																	placeholderText="Select a date"
																																	className="form-control form-control-sm form-control-solid border border-1 w-100"
																																/>
																															</td>
																															<td className="w-150px w-auto p-3">
																																<DatePicker
																																	selected={
																																		(values
																																			.audit[
																																			index
																																		]
																																			.findings[
																																			indexFinding
																																		]
																																			.recommendations[
																																			indexRecommendation
																																		]
																																			.end &&
																																			new Date(
																																				values.audit[
																																					index
																																				].findings[
																																					indexFinding
																																				].recommendations[
																																					indexRecommendation
																																				].end
																																			)) ||
																																		null
																																	}
																																	onChange={(
																																		val
																																	) => {
																																		setFieldValue(
																																			`audit[${index}].findings[${indexFinding}].recommendations[${indexRecommendation}].end`,
																																			dayjs(
																																				val
																																			).format(
																																				'YYYY-MM-DD'
																																			)
																																		);
																																	}}
																																	dateFormat="yyyy-MM-dd"
																																	placeholderText="Select a date"
																																	className="form-control form-control-sm form-control-solid border border-1 w-100"
																																/>
																															</td>
																															<td className="w-50px text-center">
																																<i
																																	className={
																																		indexRecommendation !==
																																		0
																																			? 'bi bi-dash-square-fill fs-4 text-danger cursor-pointer'
																																			: 'd-none'
																																	}
																																	onClick={() =>
																																		onRemoveRecommendation(
																																			() => {
																																				remove(
																																					indexRecommendation
																																				);
																																			}
																																		)
																																	}
																																></i>
																															</td>
																														</tr>
																													)
																												)}
																											</tbody>
																										</table>
																									</div>
																								)}
																							</FieldArray>
																						</TabPanel>
																					)
																				)}
																			</div>
																		</Tabs>
																	)}
																</FieldArray>
																{/* NavF */}
																<nav
																	className="navbar navbar-expand-lg bg-white pe-5 sticky-bottom"
																	style={{
																		zIndex: 0,
																	}}
																>
																	<div className="w-100 d-flex justify-content-end gap-7 py-4">
																		<button
																			type="button"
																			className="btn btn-sm btn-outline w-100px btn-outline-danger"
																			data-bs-toggle="modal"
																			data-bs-target="#discardModal"
																		>
																			Discard
																		</button>
																		<button
																			type="button"
																			className="btn btn-sm btn-outline btn-outline-primary"
																			data-bs-toggle="modal"
																			data-bs-target="#draftModal"
																		>
																			Save
																			Draft
																		</button>
																		<button
																			type="button"
																			// disabled={
																			// 	isSubmitted
																			// }
																			className="btn btn-sm btn-primary"
																			data-bs-toggle="modal"
																			data-bs-target="#submitModal"
																		>
																			Submit
																		</button>
																	</div>
																</nav>
																<ModalConfirmation
																	typeModal="discard"
																	idModal="discardModal"
																	menu="Audite External"
																/>
																{isSubmitted ? null : (
																	<>
																		<ModalSaveDraft
																			formValues={
																				values
																			}
																			replace={
																				replaceAudit
																			}
																			currentIndex={
																				index
																			}
																			setFieldValue={
																				setFieldValue
																			}
																			onSaveDraft={
																				onSaveDraft
																			}
																		/>
																		<ModalConfirmation
																			typeModal="submit"
																			idModal="submitModal"
																			menu="Audite External"
																		/>
																	</>
																)}
															</TabPanel>
														)
													)}
												</Tabs>
											)}
										</FieldArray>
									</div>
								</div>
							</Form>
						)}
					</Formik>
				</div>
			</div>
		</div>
	);
};

export default View;
