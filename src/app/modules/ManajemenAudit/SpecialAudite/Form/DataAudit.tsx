/* eslint-disable @typescript-eslint/restrict-plus-operands */
import axios from 'axios';
import dayjs from 'dayjs';
import { ErrorMessage, Field, FieldArray } from 'formik';
import React, { useEffect, useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { formatter } from '../../../Helper/services/utils';
import { NumericFormat } from 'react-number-format';
import CkEditor from '../../../Helper/CkEditor/CkEditor';
type Props = {
	initValues: any;
	setFieldVal: any;
	comboStaf: Staff[];
	comboAuditeType: AuditeesType[];
	comboActivityType: TypeOfActivityType[];
	minDate: any;
	maxDate: any;
	handlerDuration: (data: string) => void;
	calcResult: any;
	duration: string;
};

const DataAudit: React.FC<Props> = ({
	initValues,
	comboStaf,
	setFieldVal,
	comboActivityType,
	comboAuditeType,
	maxDate,
	minDate,
	handlerDuration,
	calcResult,
	duration,
}) => {
	const [total, setTotal] = useState<number>(0);

	const calcTotal = () => {
		setTotal(0);
		initValues.budget?.forEach((item: any) => {
			setTotal((prevTotal: any) => prevTotal + item.biaya);
		});
	};

	useEffect(() => {
		calcTotal();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [initValues]);

	/*
	useEffect dibawah ini jagan digabung, apabila digabung dapat mengakibatkan,
	request ke api 2x.
	*/
	useEffect(() => {
		calcResult?.endDate ? setFieldVal('end', calcResult?.endDate) : null;
	}, [calcResult]); //ngeset disaat hasil calcResult(start/end) berubah saja

	useEffect(() => {
		duration ? setFieldVal('duration', duration) : null;
	}, [duration]); // ngeset disaat hasil duration(totalDays) berubah saja

	return (
		<div className="card my-10 my-lg-0">
			<div className="card-header">
				<h4 className="card-title fw-bold">Audit Data</h4>
			</div>
			<div className="card-body px-0">
				<div className="row px-10">
					<div className="col-lg-6 mb-10">
						<label
							htmlFor="jenisKegitanId"
							className="form-label-sm w-100 fw-semibold mb-3"
						>
							Activity Type
						</label>
						<p>
							<label className="fw-semibold my-3">
								Assurances
							</label>
						</p>
						{/* <Field
							id="jenisKegitanId"
							name={`jenisKegiatanId`}
							as="select"
							className="form-select form-select-sm form-select-solid w-100 border border-1"
						>
							<option value="">Select Activity Type</option>
							{comboActivityType?.map(
								(item: any, index: React.Key) => {
									return (
										<option key={index} value={item.id}>
											{item.name}
										</option>
									);
								}
							)}
						</Field> */}
						<ErrorMessage name="jenisKegiatanId">
							{() => <p className="text-danger">Required!</p>}
						</ErrorMessage>
					</div>
					<div className="col-lg-6 mb-10">
						<label
							htmlFor="tipeId"
							className="form-label-sm w-100 fw-semibold mb-3"
						>
							Audit Type
						</label>
						<Field
							id="tipeId"
							name={`tipeId`}
							as="select"
							className="form-select form-select-sm form-select-solid w-100 border border-1"
						>
							<option value="">Select Audit Type</option>
							{comboAuditeType ? (
								comboAuditeType?.map(
									(item: any, index: React.Key) => {
										return (
											<option key={index} value={item.id}>
												{item.name}
											</option>
										);
									}
								)
							) : (
								<option>
									Please Select Activity Type First
								</option>
							)}
						</Field>
						<ErrorMessage name={`tipeId`}>
							{(msg) => <p className="text-danger">{msg}</p>}
						</ErrorMessage>
					</div>
					<div className="col-lg-4 mb-10">
						<label
							htmlFor="start"
							className="form-label-sm w-100 fw-semibold mb-3"
						>
							Audit Start Period
						</label>
						<DatePicker
							selected={
								initValues?.start && new Date(initValues?.start)
							}
							minDate={new Date(minDate)}
							maxDate={new Date(maxDate)}
							dateFormat="dd/MM/yyyy"
							onChange={(val: any) => {
								if (val === null) {
									setFieldVal(`start`, '');
								} else {
									setFieldVal(
										`start`,
										dayjs(val).format('YYYY-MM-DD')
									);
								}
							}}
							className="form-control form-control-sm form-control-solid w-100 border border-1"
							placeholderText="Click to select a date"
						/>
						<ErrorMessage name={`start`}>
							{(msg) => <p className="text-danger">{msg}</p>}
						</ErrorMessage>
					</div>
					<div className="col-lg-4 mb-10">
						<label
							htmlFor="duration"
							className="form-label-sm w-100 fw-semibold mb-3"
						>
							Duration
						</label>
						<input
							id="duration"
							name="duration"
							className="form-control form-control-sm form-control-solid w-100 border border-1"
							autoComplete="off"
							placeholder="Insert duration"
							value={initValues.duration}
							onChange={(e: any) => {
								setFieldVal('duration', e.target.value);
								handlerDuration(e.target.value);
							}}
						/>
						<ErrorMessage name={`duration`}>
							{(msg) => <p className="text-danger">{msg}</p>}
						</ErrorMessage>
					</div>
					<div className="col-lg-4 mb-10">
						<label
							htmlFor="end"
							className="form-label-sm w-100 fw-semibold mb-3"
						>
							Audit End Period
						</label>
						<DatePicker
							selected={
								initValues?.end && new Date(initValues?.end)
							}
							minDate={
								new Date(
									initValues?.start
										? new Date(initValues?.start)
										: new Date(minDate)
								)
							}
							dateFormat="dd/MM/yyyy"
							onChange={
								(val: any) => {
									if (val === null) {
										setFieldVal(`end`, '');
									} else {
										setFieldVal(
											`end`,
											dayjs(val).format('YYYY-MM-DD')
										);
									}
								}
								// setFieldVal(
								// 	`end`,
								// 	dayjs(val).format('YYYY-MM-DD')
								// )
							}
							className="form-control form-control-sm form-control-solid w-100 border border-1"
							placeholderText="Click to select a date"
						/>
						<ErrorMessage name={`end`}>
							{(msg) => <p className="text-danger">{msg}</p>}
						</ErrorMessage>
					</div>
					<div className="col-lg-12 mb-10">
						<label
							htmlFor="judul"
							className="form-label-sm w-100 fw-semibold mb-3"
						>
							Audit Plan Name
						</label>
						<Field
							id="judul"
							name={`judul`}
							className="form-control form-control-sm form-control-solid w-100 border border-1"
							placeholder="Insert Audit Plan Name"
							autoComplete="off"
						/>
						<ErrorMessage name={`judul`}>
							{(msg) => <p className="text-danger">{msg}</p>}
						</ErrorMessage>
					</div>
					<div className="col-lg-12 mb-10">
						<label
							htmlFor="lingkup"
							className="form-label-sm w-100 fw-semibold mb-3"
						>
							Inspection Scope
						</label>
						<CkEditor
							setFieldValue={setFieldVal}
							fieldName={`lingkup`}
							value={initValues?.lingkup}
						/>
						<ErrorMessage name={`lingkup`}>
							{(msg) => <p className="text-danger">{msg}</p>}
						</ErrorMessage>
					</div>
				</div>
				<hr style={{ borderColor: '#aeaeae' }} />
				<div className="row px-10">
					<h4 className="py-5">Team & Authority</h4>
					<FieldArray name={`auditor`}>
						{({ push, remove }) => (
							<div className="row">
								{initValues.auditor
									?.sort(
										(
											firstAuditor: any,
											secondAuditor: any
										) =>
											Number(firstAuditor.sort) -
											Number(secondAuditor.sort)
									)
									?.map((pegawai: any, indexPegawai: any) => (
										<div
											className={`mb-10 col-lg-6 ${indexPegawai > 1 &&
												'col-lg-6 offset-lg-6'
												}`}
											key={indexPegawai}
										>
											<div className="w-100">
												<label className="form-label-sm w-100 fw-semibold mb-3">
													{' '}
													{indexPegawai === 0
														? 'Team Leader'
														: `Team Member ${indexPegawai}`}
												</label>
												<div className="d-flex gap-2 align-items-center">
													<Field
														as="select"
														name={`auditor[${indexPegawai}].pegawaiId`}
														className="form-select form-select-sm form-select-solid w-100 border border-1"
														placeholder={`Masukkan Anggota Tim ${indexPegawai}`}
													>
														<option value="" id="">
															Select Employee
														</option>
														{comboStaf?.map(
															(
																item: any,
																index: React.Key
															) => {
																const disabled =
																	initValues?.auditor?.find(
																		(
																			initAuditor: any
																		) =>
																			initAuditor?.pegawaiId ===
																			item?.id
																	);
																return (
																	<option
																		key={
																			index
																		}
																		disabled={
																			disabled
																		}
																		value={
																			item?.id
																		}
																	>
																		{
																			item?.name
																		}
																	</option>
																);
															}
														)}
													</Field>
													{indexPegawai > 1 && (
														<i
															className={`bi bi-dash-square-fill text-danger fs-1 cursor-pointer`}
															onClick={() =>
																indexPegawai >
																1 &&
																remove(
																	indexPegawai
																)
															}
														></i>
													)}
												</div>
												<ErrorMessage
													name={`auditor[${indexPegawai}].pegawaiId`}
												>
													{(msg) => (
														<p className="text-danger">
															{msg}
														</p>
													)}
												</ErrorMessage>
											</div>
										</div>
									))}
								<div className="mb-10">
									<button
										type="button"
										className="btn btn-sm btn-light w-lg-50 w-100 float-end"
										onClick={() => {
											push({
												pegawaiId: '',
												sort: initValues?.auditor
													?.length,
											});
										}}
									>
										<i className="bi bi-plus-circle-fill text-success fs-3"></i>
										<span>Add New Member</span>
									</button>
								</div>
							</div>
						)}
					</FieldArray>
				</div>
				<hr style={{ borderColor: '#aeaeae' }} />
				<div className="row">
					<h4 className="py-5 px-10">Budgeting</h4>
					<FieldArray name={`budget`}>
						{({ push, remove }) => (
							<div className="overflow-auto">
								<table
									className="w-100 table table-row-bordered border mb-0"
									style={{ minWidth: '768pxx' }}
								>
									<thead>
										<tr
											key={'heading'}
											className="text-center fw-bold"
										>
											<td className="ps-10 text-end w-50px">
												No.
											</td>
											<td className="">Detail</td>
											<td className="">Information</td>
											<td className="">Expense</td>
										</tr>
									</thead>
									<tbody>
										{initValues.budget?.map(
											(
												budgetItem: any,
												indexBudget: any
											) => (
												<tr key={indexBudget}>
													<td className="ps-10 text-end align-middle">
														{indexBudget + 1}
													</td>
													<td>
														<Field
															name={`budget[${indexBudget}].rincian`}
															className="form-control form-control-sm form-control-solid w-100 "
															placeholder="Detail"
															autoComplete="off"
														/>
														<ErrorMessage
															name={`budget[${indexBudget}].rincian`}
														>
															{(msg) => (
																<p className="text-danger">
																	{msg}
																</p>
															)}
														</ErrorMessage>
													</td>
													<td>
														<Field
															name={`budget[${indexBudget}].keterangan`}
															className="form-control form-control-sm form-control-solid w-100 "
															placeholder="Information"
															autoComplete="off"
														/>
														<ErrorMessage
															name={`budget[${indexBudget}].keterangan`}
														>
															{(msg) => (
																<p className="text-danger">
																	{msg}
																</p>
															)}
														</ErrorMessage>
													</td>
													<td>
														<div className="d-flex align-items-center gap-3">
															<NumericFormat
																className="form-control form-control-sm form-control-solid border border-1"
																value={Number(
																	budgetItem?.biaya
																)}
																prefix={'IDR. '}
																thousandsGroupStyle={
																	'thousand'
																}
																decimalScale={0}
																allowNegative={
																	false
																}
																onValueChange={(
																	values
																) => {
																	setFieldVal(
																		`budget[${indexBudget}].biaya`,
																		Number(
																			values?.value
																		)
																	);
																}}
																thousandSeparator=","
															/>
														</div>
														<ErrorMessage
															name={`budget[${indexBudget}].biaya`}
														>
															{() => (
																<p className="text-danger">
																	Required!
																</p>
															)}
														</ErrorMessage>
													</td>
													<td className="p-0 pe-3 text-center align-middle">
														{indexBudget !== 0 ? (
															<i
																className="bi bi-dash-square-fill text-danger fs-1 cursor-pointer"
																onClick={() =>
																	initValues
																		.budget
																		.length >
																		1
																		? remove(
																			indexBudget
																		)
																		: null
																}
															></i>
														) : null}
													</td>
												</tr>
											)
										)}
										<tr
											onClick={() => {
												push({
													rincian: '',
													keterangan: '',
													biaya: 0,
												});
											}}
										>
											<td></td>
											<td
												colSpan={4}
												className="h-45px align-middle cursor-pointer"
											>
												<i className="bi bi-plus-circle-fill text-success fs-5"></i>
												<span className="fs-5 fw-bold ps-3">
													{' '}
													Add New Data
												</span>
											</td>
										</tr>
										<tr className="align-middle fs-4 fw-bold">
											<td
												className="text-end"
												colSpan={3}
											>
												Total
											</td>
											<td
												className="text-end pe-10"
												colSpan={4}
											>
												{formatter.format(total)}
											</td>
										</tr>
									</tbody>
								</table>
							</div>
						)}
					</FieldArray>
				</div>
				<div className="row px-10">
					<h4 className="py-5">Notes</h4>
					<div className="col-12">
						<Field
							name={`keterangan`}
							as="textarea"
							placeholder="Insert other notes"
							className="form-control form-control-sm form-control-solid w-100 border border-1"
							id=""
							cols={30}
							rows={10}
						/>
					</div>
				</div>
			</div>
		</div>
	);
};

export default DataAudit;
