import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toAbsoluteUrl } from '../../../../_metronic/helpers';
import { Field, FieldArray, Form, Formik } from 'formik';
import { ReactSortable } from 'react-sortablejs';
import LoaderTable from '../../../modules/Helper/LoaderComponents/LoaderTable';
import ModalConfirmation from '../../Helper/Modal/ModalConfirmation';

type Props = {
	data: Employee[];
	isLoading: boolean;
	auditors: any;
	isLoadingAuditor: boolean;
	submitHandler: (data: any, mode: string) => Promise<void>;
};

const View: React.FC<Props> = ({
	data,
	isLoading,
	auditors,
	isLoadingAuditor,
	submitHandler,
}) => {
	const [list, setList] = useState<Employee[]>([]);

	useEffect(() => {
		!isLoading && setList(data);
	}, [isLoading]);

	return (
		<div className="container-fluid px-0">
			<div className="row">
				<div className="col-12">
					<div className="d-flex gap-1">
						<Link
							to="/settings/approval/preparation"
							className={
								'btn btn-light h-50px d-flex align-items-center rounded-bottom-0'
							}
						>
							<span className="fs-6 fw-semibold text-primary">
								Preparation Approval
							</span>
						</Link>
						<Link
							to="/settings/approval/realization"
							className={
								'btn btn-light h-50px d-flex align-items-center rounded-bottom-0 opacity-50 '
							}
						>
							<span className="fs-6 fw-semibold text-primary">
								Realization Approval
							</span>
						</Link>
						<Link
							to="/settings/approval/monitoring"
							className={
								'btn btn-light h-50px d-flex align-items-center rounded-bottom-0 opacity-50 '
							}
						>
							<span className="fs-6 fw-semibold text-primary">
								Monitoring Approval
							</span>
						</Link>
					</div>
					<div className="col-12">
						<div className="card rounded-start-0 px-0">
							<div className="card-header d-flex align-items-center">
								<span className="fs-4 fw-bold d-block">
									Preparation Approval
								</span>
							</div>
							<div className="card-body px-0">
								{isLoading || isLoadingAuditor ? (
									<LoaderTable />
								) : (
									<Formik
										initialValues={{ data: list }}
										enableReinitialize
										onSubmit={(values) =>
											submitHandler(
												values.data,
												'perencanaan'
											)
										}
									>
										{({ values, setFieldValue }) => (
											<Form>
												<div className="w-100 table border">
													<div className="fw-semibold">
														<div className="border-bottom d-flex flex-row">
															<p className="border-end w-50px p-0"></p>
															<p className="w-50px">
																No
															</p>
															<p className="w-100">
																Nama
															</p>
															<p className="w-75px tex-center">
																Action
															</p>
														</div>
													</div>
													<FieldArray name="data">
														{({ push, remove }) => {
															const { data } =
																values;

															return (
																<div>
																	<ReactSortable
																		className="w-100"
																		list={
																			data
																		}
																		setList={(
																			updatedList
																		) => {
																			const updatedData =
																				updatedList.map(
																					(
																						item,
																						index
																					) => ({
																						...item,
																						sort:
																							index +
																							1,
																					})
																				);
																			setFieldValue(
																				'data',
																				updatedData
																			);
																			setList(
																				updatedData
																			);
																		}}
																	>
																		{values?.data
																			?.sort(
																				(
																					firstAuditor: any,
																					secondAuditor: any
																				) =>
																					Number(
																						firstAuditor.sort
																					) -
																					Number(
																						secondAuditor.sort
																					)
																			)
																			?.map(
																				(
																					item: any,
																					indexRow: number
																				) => (
																					<div
																						key={
																							item.pegawaiId
																						}
																						className="border-bottom w-100 d-flex"
																					>
																						<div className="d-flex justify-content-center align-items-center">
																							<img
																								className="w-25px ps-3 cursor-pointer"
																								src={toAbsoluteUrl(
																									'/media/icons/duotune/abstract/abs031.svg'
																								)}
																							/>
																						</div>
																						<div className="d-flex justify-content-center align-items-center w-50px">
																							{indexRow +
																								1}
																						</div>
																						<div className="w-100">
																							<Field
																								name={`data[${indexRow}].pegawaiId`}
																								className="form-select form-select-sm form-select-solid"
																								as="select"
																							>
																								<option value="">
																									Select
																									an
																									Employee
																								</option>
																								{auditors?.data.map(
																									(
																										auditor: EmployeesType
																									) => {
																										const disabled =
																											values.data.find(
																												(
																													item: any
																												) =>
																													item.pegawaiId ===
																													auditor.id
																											);

																										return (
																											<option
																												value={
																													auditor.id
																												}
																												key={
																													auditor.id
																												}
																												disabled={
																													disabled &&
																													true
																												}
																											>
																												{
																													auditor.name
																												}
																											</option>
																										);
																									}
																								)}
																							</Field>
																						</div>
																						<div className="d-flex justify-content-center align-items-center w-100px">
																							<i
																								className={`bi bi-dash-square-fill fs-6 text-danger cursor-pointer`}
																								onClick={() => {
																									remove(
																										indexRow
																									);
																									const updatedList =
																										values.data.filter(
																											(
																												_,
																												index
																											) =>
																												index !==
																												indexRow
																										);
																									const updatedData =
																										updatedList.map(
																											(
																												item,
																												index
																											) => ({
																												...item,
																												sort:
																													index +
																													1,
																											})
																										);
																									setFieldValue(
																										'data',
																										updatedData
																									);
																									setList(
																										updatedData
																									);
																								}}
																							/>
																						</div>
																					</div>
																				)
																			)}
																	</ReactSortable>
																	<div>
																		<div
																			onClick={() => {
																				push(
																					{
																						sort:
																							values
																								?.data
																								?.length +
																							1,
																						pegawaiId:
																							'',
																					}
																				);
																			}}
																			className="w-100 fw-semibold align-middle ps-10 cursor-pointer"
																		>
																			<i className="bi bi-plus-circle-fill text-success fs-6 me-4" />
																			<span>
																				Add
																				New
																				Data
																			</span>
																		</div>
																	</div>
																</div>
															);
														}}
													</FieldArray>
												</div>
												<button
													className="btn btn-sm btn-primary w-100px float-end me-10"
													type="button"
													data-bs-toggle="modal"
													data-bs-target="#submit-perencanaan-approval"
												>
													Save
												</button>
												<ModalConfirmation
													typeModal="submit"
													idModal="submit-perencanaan-approval"
													menu="Preparation Approval"
												/>
											</Form>
										)}
									</Formik>
								)}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default View;
