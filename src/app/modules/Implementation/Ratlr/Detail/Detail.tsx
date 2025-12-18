/* eslint-disable react/display-name */
import React, { forwardRef, useState } from 'react';
import { toAbsoluteUrl } from '../../../../../_metronic/helpers';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import Select from 'react-select';
import employeeApi from '../../../Helper/services/api/employeeApi';
import { FieldArray } from 'formik';
import { getFormattedDate } from '../../../Helper/services/utils';
import CkEditor from '../../../Helper/CkEditor/CkEditor';

type Props = {
	indexTemuan: number;
	temuan: any;
	isChiefAudite: boolean;
	navigate: (url: string | number) => void;
	formValues: any;
	setFieldValue: (fieldName: string, value: any) => void;
	updateDueDate: (values: any) => void;
	addPic: (values: any) => void;
	deletePic: (values: any) => void;
	isSubmitted: boolean;
};

const DatePickerInput = forwardRef(
	({ value, onClick, onChange }: any, ref: any) => (
		<div className="position-relative" style={{ width: 'fit-content' }}>
			<input
				type="text"
				value={value}
				onClick={onClick}
				onChange={onChange}
				ref={ref}
				className="px-4 py-3 border-0 w-150px rounded-1"
				style={{
					background: '#F2F5FA80',
				}}
			/>
			<i
				className="fi fi-bs-calendar text-body position-absolute top-50 fs-6 translate-middle-y"
				style={{ right: 12 }}
				onClick={onClick}
			/>
		</div>
	)
);

const RatlrDetail: React.FC<Props> = ({
	indexTemuan,
	temuan,
	isChiefAudite,
	navigate,
	formValues,
	setFieldValue,
	updateDueDate,
	addPic,
	deletePic,
	isSubmitted,
}) => (
	<div className={indexTemuan === 0 ? `card` : `card my-10`}>
		<div className="card-header d-flex align-items-center">
			<h3 className="fs-5 text-primary mb-0">
				Findings: {temuan.temuanJudul}
			</h3>
		</div>
		<div className="card-body">
			<label className="fw-semibold text-muted mb-5">Description</label>
			<CkEditor value={temuan.temuanDeskripsi} isDisable fitContent />
		</div>
		<div className="card-body d-flex flex-column gap-10 border-top">
			{temuan?.tindaklanjut?.map(
				(tindaklanjut: any, indexTindaklanjut: number) => (
					<div key={indexTindaklanjut}>
						<h3 className="fs-5 mb-8">
							Rekomendasi {indexTindaklanjut + 1}
						</h3>
						<div
							className="p-3 rounded-3 w-100 d-flex flex-column px-5 p-5 mb-5"
							style={{ background: '#003A970D' }}
						>
							<div className="mb-3">
								<span className="badge badge-white text-primary py-3 px-4">
									{tindaklanjut.auditeName}
								</span>
							</div>
							<CkEditor value={tindaklanjut.rekomendasiDeskripsi} isDisable fitContent />
						</div>
						<div className="d-flex gap-5">
							<div className="w-25 d-flex flex-column gap-4 h-100">
								<span className="fw-semibold">Due Date</span>
								{(() => {
									if (
										isChiefAudite &&
										isSubmitted === false
									) {
										return (
											<DatePicker
												dateFormat="dd-MM-yyyy"
												selected={
													formValues[
													`dueDate-${indexTemuan}-${indexTindaklanjut}`
													]
												}
												onChange={(date: any) => {
													setFieldValue(
														`dueDate-${indexTemuan}-${indexTindaklanjut}`,
														date
													);

													updateDueDate({
														tindaklanjutId:
															tindaklanjut.id,
														data: {
															duedate:
																getFormattedDate(
																	date,
																	{
																		shortNumericDate:
																			true,
																	}
																),
														},
													});
												}}
												customInput={
													<DatePickerInput />
												}
											/>
										);
									}
									return (
										<span className="text-muted ms-2">
											{tindaklanjut.duedate
												? tindaklanjut.duedate
												: '-'}
										</span>
									);
								})()}
							</div>
							<div className="w-75">
								<span className="fw-semibold">PIC Auditee</span>
								<div
									className="p-5 d-flex gap-3 flex-wrap rounded-2 mt-2"
									style={{
										background: '#FAFAFA',
									}}
								>
									<FieldArray
										name={`employees-${indexTemuan}-${indexTindaklanjut}`}
									>
										{({ push, remove, replace }) => (
											<>
												{formValues[
													`employees-${indexTemuan}-${indexTindaklanjut}`
												]?.map(
													(
														employee: any,
														indexEmployee: number
													) => {
														return (
															<span
																className="badge badge-white rounded-pill h-35px px-4 d-flex align-items-center gap-2"
																key={
																	indexEmployee
																}
																style={{
																	border: '1px solid #5E5E5E33',
																}}
															>
																<img
																	alt="Logo"
																	src={
																		employee.photo
																			? employee.photo
																			: toAbsoluteUrl(
																				'media/avatars/blank.png'
																			)
																	}
																	className="h-15px h-lg-25px rounded-circle"
																/>{' '}
																{isChiefAudite &&
																	isSubmitted ===
																	false ? (
																	<>
																		{employee.disabled ? (
																			<span className="d-inline-block min-w-70px text-start">
																				{
																					employee
																						.selectedOption
																						.value
																				}
																			</span>
																		) : (
																			<Select
																				options={
																					employee.options ||
																					[]
																				}
																				value={
																					employee.selectedOption ||
																					{}
																				}
																				onKeyDown={(
																					event: any
																				) => {
																					clearTimeout(
																						employee.searchTimer
																					);
																					replace(
																						indexEmployee,
																						{
																							...employee,
																							searchTimer:
																								setTimeout(
																									async () => {
																										if (
																											event
																												.target
																												.value
																												.length >=
																											2
																										) {
																											const response =
																												await employeeApi.getEmployees(
																													event
																														.target
																														.value
																												);

																											if (
																												response.success
																											) {
																												const options =
																													response.data.map(
																														(
																															employee: any
																														) => ({
																															id: employee.id,
																															label: employee.name,
																															value: employee.name,
																															photo: employee.photo,
																														})
																													);
																												replace(
																													indexEmployee,
																													{
																														...employee,
																														options,
																													}
																												);
																											}
																										}
																									},
																									600
																								),
																						}
																					);
																				}}
																				onChange={(
																					option: any
																				) => {
																					addPic(
																						{
																							tindaklanjutId:
																								tindaklanjut.id,
																							data: {
																								pic: option.id,
																							},
																							onSuccess:
																								() => {
																									replace(
																										indexEmployee,
																										{
																											...employee,
																											selectedOption:
																												option,
																											disabled:
																												true,
																										}
																									);
																								},
																						}
																					);
																				}}
																				placeholder="Search PIC"
																				styles={{
																					control:
																						(
																							baseStyles,
																							state
																						) => ({
																							...baseStyles,
																							border: 'none',
																							cursor: 'text',
																							minHeight:
																								'unset',
																							minWidth: 70,
																							textAlign:
																								'left',
																						}),
																					menu: (
																						baseStyles,
																						state
																					) => ({
																						...baseStyles,
																						width: 'initial',
																						minWidth:
																							'100%',
																					}),
																					valueContainer:
																						(
																							baseStyles,
																							state
																						) => ({
																							...baseStyles,
																							padding: 0,
																						}),
																					indicatorsContainer:
																						(
																							baseStyles,
																							state
																						) => ({
																							...baseStyles,
																							display:
																								'none',
																						}),
																				}}
																			/>
																		)}
																		<button
																			className="btn btn-sm p-0"
																			onClick={() => {
																				remove(
																					indexEmployee
																				);
																				deletePic(
																					{
																						tindaklanjutId:
																							tindaklanjut.id,
																						picId: employee
																							.selectedOption
																							.id,
																					}
																				);
																			}}
																		>
																			<i className="bi bi-x-circle fs-6 cursor-pointer ms-1" />
																		</button>
																	</>
																) : (
																	<span className="d-inline-block min-w-70px text-start">
																		{
																			employee
																				.selectedOption
																				.value
																		}
																	</span>
																)}
															</span>
														);
													}
												)}
												{isChiefAudite &&
													isSubmitted === false && (
														<button
															type="button"
															className="badge badge-white rounded-pill h-35px fw-bold px-4"
															style={{
																border: '1px solid #5E5E5E33',
															}}
															onClick={() => {
																push({
																	selectedOption:
																		{},
																	options: [],
																	searchTimer:
																		null,
																});
															}}
														>
															<i className="bi bi-plus-circle-fill fs-6 text-success" />
															<span className="ms-2">
																Add New
															</span>
														</button>
													)}
											</>
										)}
									</FieldArray>
									{(!isChiefAudite || isSubmitted) &&
										formValues[
											`employees-${indexTemuan}-${indexTindaklanjut}`
										]?.length === 0 && <span>No data</span>}
								</div>
							</div>
						</div>
					</div>
				)
			)}
		</div>
	</div>
);

export default RatlrDetail;
