import { Field, FieldArray, Form } from 'formik';
import React from 'react';
import { useQuery } from 'react-query';
import { Tab, TabList, TabPanel, Tabs } from 'react-tabs';
import kkaApi from '../../../../Helper/services/api/kkaApi';
import { pushRekomendasi, pushTemuan } from './InitValues';
import Rekomendasi from './Rekomendasi';
import CkEditor from '../../../../Helper/CkEditor/CkEditor';

type Props = {
	values: any;
	setFieldValue: any;
	comboAuditees: Array<RekomendasiType>;
};

const Body: React.FC<Props> = ({ values, setFieldValue, comboAuditees }) => {
	const { data: comboRatingTemuan } = useQuery(
		['comboRatingTemuan'],
		() => kkaApi.getRatingTemuanCombo(),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => { },
		}
	);
	const { data: comboTipeTemuan } = useQuery(
		['comboTipeTemuan'],
		() => kkaApi.getTipetemuanCombo(),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => { },
		}
	);
	const { data: comboKategoriTemuan } = useQuery(
		['comboKategoriTemuan'],
		() => kkaApi.getKategoritemuanCombo(),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => { },
		}
	);


	return (
		<FieldArray name="temuan">
			{({ push, remove }) => (
				<Tabs className="w-100 px-0">
					<div className="row w-100">
						<div className="col-lg-3 pe-0 ">
							<TabList className="w-100 ps-0 d-flex flex-column flex-center">
								{values?.temuan?.map(
									(value: any, index: number) => (
										<Tab
											className="w-100 h-60px border rounded-0 border-1 d-flex px-3 opacity-50 gap-3 fs-6 fw-semibold align-items-center justify-content-between cursor-pointer"
											selectedClassName="bg-light opacity-100"
											key={index}
										>
											<span className="fs-6 fw-bold max-w-100">
												{value?.judul?.length === 0
													? 'New Findings'
													: value?.judul?.lenght <= 35
														? value?.judul
														: value?.judul?.slice(0, 35)}
											</span>
											<i
												className={`bi bi-dash-square-fill fs-6 text-danger cursor-pointer ${index === 0 && ' d-none'}`}
												onClick={() => remove(index)}
											/>
										</Tab>
									)
								)}
								<button
									className="w-100 btn border rounded-0 border-1 px-0"
									onClick={() => push(pushTemuan)}
									type="button"
								>
									<i className="fi fi-rs-add text-success fs-6" />
									Add Findings
								</button>
							</TabList>
						</div>
						<div className="col-lg-9">
							{values?.temuan?.map((value: any, index: number) => {
								return (
									<TabPanel
										className="bg-white"
										key={index}
										style={{
											borderTopRightRadius: '10px',
											borderBottomLeftRadius: '10x',
											borderBottomRightRadius: '10px',
										}}
									>
										<div className="row p-3">
											<div className="col-lg-6">
												<label
													htmlFor={`temuan.[${index}].judul`}
													className="form-label form-label-sm"
												>
													Findings
												</label>
												<Field
													name={`temuan.[${index}].judul`}
													placeholder="Insert findings "
													className="form-control form-control-sm form-control-solid mb-5"
												/>
												<label
													htmlFor={`temuan.[${index}].deskripsi`}
													className="form-label form-label-sm"
												>
													Description
												</label>
												<CkEditor
													fieldName={`temuan.[${index}].deskripsi`}
													value={`${value.deskripsi ? value.deskripsi : ''}`}
													setFieldValue={setFieldValue}
												/>
											</div>
											<div className="col-lg-6">
												<label
													htmlFor={`temuan.[${index}]kategoriResikoId`}
													className="form-label form-label-sm"
												>
													Findings Category
												</label>
												<Field
													name={`temuan.[${index}]kategoriResikoId`}
													as="select"
													placeholder="Lorem Ipsum is simply dummy text "
													className="form-select form-select-sm form-select-solid mb-5"
												>
													<option value="">
														Select Findings Category
													</option>
													{comboKategoriTemuan?.data?.map(
														(
															itemTipeTemua: TipeTemuan,
															indexTipeTemuan: number
														) => (
															<option
																key={
																	indexTipeTemuan
																}
																value={
																	itemTipeTemua.id
																}
															>
																{
																	itemTipeTemua.nama
																}
															</option>
														)
													)}
												</Field>
												<label
													htmlFor={`temuan.[${index}]ratingResikoId`}
													className="form-label form-label-sm"
												>
													Findings Rating
												</label>
												<Field
													name={`temuan.[${index}]ratingResikoId`}
													as="select"
													placeholder="Select Findings Rating "
													className="form-select form-select-sm form-select-solid mb-5"
												>
													<option value="">
														Select Findings Rating
													</option>
													{comboRatingTemuan?.data?.map(
														(
															itemRatingTemuan: RatingTemuanType,
															indexRatingTemuan: number
														) => (
															<option
																key={
																	indexRatingTemuan
																}
																value={
																	itemRatingTemuan.rating_temuan_id
																}
															>
																{
																	itemRatingTemuan.rating_temuan_name
																}
															</option>
														)
													)}
												</Field>
												<label
													htmlFor={`temuan.[${index}]tipeResikoId`}
													className="form-label form-label-sm"
												>
													Findings Type
												</label>
												<Field
													name={`temuan.[${index}]tipeResikoId`}
													as="select"
													placeholder="Select Findings Type"
													className="form-select form-select-sm form-select-solid"
												>
													<option value="">
														Select Findings Type
													</option>
													{comboTipeTemuan?.data?.map(
														(
															itemTipeTemua: TipeTemuan,
															indexTipeTemuan: number
														) => (
															<option
																key={
																	indexTipeTemuan
																}
																value={
																	itemTipeTemua.id
																}
															>
																{
																	itemTipeTemua.nama
																}
															</option>
														)
													)}
												</Field>
											</div>
											<div className="col-12">
												<FieldArray
													name={`temuan[${index}].rekomendasi`}
												>
													{({ remove, push }) => (
														<>
															{value?.rekomendasi?.map(
																(
																	_: any,
																	rekomendasiIndex: number
																) => (
																	<div
																		key={
																			rekomendasiIndex
																		}
																		className="card"
																	>
																		<div className="card-body border border-secondary my-5">
																			<div className="card-title fs-5 fw-bold mb-7">
																				Recommendation{' '}
																				{rekomendasiIndex + 1}
																			</div>
																			<CkEditor
																				fieldName={`temuan[${index}].rekomendasi[${rekomendasiIndex}].deskripsi`}
																				value={value.rekomendasi[rekomendasiIndex].deskripsi || ''}
																				setFieldValue={setFieldValue}
																			/>
																			<label
																				htmlFor={`temuan[${index}].rekomendasi[${rekomendasiIndex}].auditeId`}
																				className="form-label form-label-sm mt-5"
																			>
																				Auditee
																			</label>
																			<div className="d-flex gap-1">
																				<Field
																					name={`temuan[${index}].rekomendasi[${rekomendasiIndex}].auditeId`}
																					as="select"
																					className="form-select form-select-sm form-select-solid w-75"
																				>
																					<option value="">
																						Select Auditee
																					</option>
																					{comboAuditees?.map(
																						(
																							auditee: any,
																							auditeeIndex: number
																						) => (
																							<option
																								value={auditee.id}
																								key={auditeeIndex}
																							>
																								{auditee.name}
																							</option>
																						)
																					)}
																				</Field>
																				<button
																					type="button"
																					className="btn"
																					onClick={() => remove(rekomendasiIndex)}
																					disabled={value.rekomendasi.length === 1}
																				>
																					<i className="fi fi-rs-trash text-danger fs-6 cursor-pointer"></i>
																				</button>
																			</div>
																		</div>
																	</div>
																)
															)}
															<button
																className="btn btn-sm btn-primary my-5"
																type="button"
																onClick={() => {
																	push({
																		...pushRekomendasi,
																	})
																}}
															>
																<i className="fi fi-rs-plus fs-6 pe-4" />
																Recommendation
															</button>
														</>
													)}
												</FieldArray>
											</div>
										</div>

									</TabPanel>
								);
							})}
						</div>
					</div>
				</Tabs>
			)}
		</FieldArray>
	);
};

export default Body;
