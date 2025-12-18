import { Field, FieldArray } from 'formik';
import React, { useEffect, useState } from 'react';

type Props = {
	totalRisk: number;
	initialVal: any;
	values: any;
	setFieldValue: any;
	dropdownRiskCriteria: any;
	getLabelCriteria: any;
};

const FormAddRiskAssesment = ({
	totalRisk,
	initialVal,
	values,
	setFieldValue,
	dropdownRiskCriteria,
	getLabelCriteria,
}: Props) => {
	const [label, setLabel] = useState<any>([]);
	useEffect(() => {
		const newArray = getLabelCriteria?.filter((el: any) => {
			return totalRisk >= el.awal && totalRisk <= el.akhir;
		});
		if (newArray) {
			setLabel(newArray[0]);
		}
	}, [totalRisk, values?.levelResikoGrupId, getLabelCriteria]);
	return (
		<table className="w-100 table table-row-bordered px-0 mx-0">
			<thead>
				<tr className="fw-semibold">
					<th className="p-2  min-w-20px align-middle text-center">
						{' '}
					</th>
					<th className="p-2 w-350px min-w-200px p-1 align-middle text-start">
						Criteria
					</th>
					<th className="p-2 w-50px align-middle text-end">
						Evaluation
					</th>
					<th className="p-2 min-w-70px align-middle text-end">
						Risk(%)
					</th>
					<th className="p-2 w-50px align-middle text-end">Total</th>
					<th className="p-2 min-w-200px align-middle text-start">
						Notes
					</th>
				</tr>
			</thead>
			<FieldArray name="detail">
				{({ push, remove }) => (
					<tbody>
						{initialVal?.detail?.map(
							(detail: any, index: number) => {
								return (
									<tr key={index} className="">
										<td
											onClick={() => remove(index)}
											className="p-2  min-w-20px align-middle text-center"
										>
											<i className="bi bi-dash-square-fill fs-6 text-danger cursor-pointer" />
										</td>
										<td className="p-2">
											<Field
												name={`detail[${index}].kriteriaId`}
												as="select"
												onClick={(e: any) => {
													const idx =
														e.target.selectedIndex;

													setFieldValue(
														`detail[${index}].bobot`,
														dropdownRiskCriteria
															.kriteria_resiko[
															idx - 1
														]
															?.kriteria_resiko_bobot ||
															0
													);
												}}
												className="form-select form-select-sm"
											>
												<option value="-0">
													Choose Criteria Risk
												</option>
												{dropdownRiskCriteria.kriteria_resiko?.map(
													(
														item: any,
														kriteriaResikoIndex: number
													) => {
														const disabled =
															initialVal.detail.find(
																(
																	initRisk: any
																) =>
																	initRisk.kriteriaId ===
																	item.kriteria_resiko_id
															);

														return (
															<option
																value={
																	item.kriteria_resiko_id
																}
																key={
																	kriteriaResikoIndex
																}
																disabled={
																	disabled
																		? true
																		: false
																}
															>
																{
																	item.kriteria_resiko_name
																}
															</option>
														);
													}
												)}
											</Field>
										</td>
										<td className="p-2 ">
											<input
												name={`detail[${index}].nilai`}
												className="form-control form-control-sm text-end"
												type="number"
												placeholder="1-10"
												autoComplete="off"
												value={
													values.detail[index].nilai
												}
												onChange={(e: any) =>
													setFieldValue(
														`detail[${index}].nilai`,
														e.target.value > 10
															? 10
															: e.target.value
													)
												}
												min={0}
												max={10}
											/>
										</td>
										<td className="p-2 w-75px">
											<div className="text-center w-75px">
												<Field
													name={`detail[${index}].bobot`}
													className="form-control form-control-sm border-0 w-40px text-end d-inline text-gray-700"
													style={{ outline: 'none' }}
													readOnly
												/>
												<span className="text-gray-600">
													%
												</span>
											</div>
										</td>
										<td className="p-2 ">
											<div className="text-end w-50px form-control form-control-sm border-0">
												{Number(
													detail?.nilai *
														(detail?.bobot / 100)
												).toPrecision(3)}
											</div>
										</td>
										<td className="p-2 ">
											<div className="text-center w-100">
												<Field
													name={`detail[${index}].keterangan`}
													className="form-control form-control-sm  d--100"
													placeholder="Notes..."
													autoComplete="off"
												/>
											</div>
										</td>
									</tr>
								);
							}
						)}
						<tr>
							<td colSpan={4} className="p-2 text-center pe-5">
								<h6>Total Risk Score</h6>
							</td>
							<td className="p-2 pe-5 text-end">
								<h6>{totalRisk.toPrecision(3)}</h6>
							</td>
							<td className="p-2 text-start">
								<span
									className="badge"
									style={{
										background: label?.color
											? label?.color
											: 'blue',
									}}
								>
									{label?.name || 'Undefined'}
								</span>
								{/* <span className="badge badge-primary">TEs</span> */}
							</td>
						</tr>
						<tr>
							<td colSpan={6}>
								<button
									type="button"
									onClick={() => {
										push({
											kriteriaId: '',
											nilai: 0,
											bobot: 0,
											keterangan: '',
										});
									}}
									className={
										initialVal?.detail?.length ===
										dropdownRiskCriteria?.kriteria_resiko
											?.length
											? 'd-none'
											: 'btn btn-light w-100 rounded-0 text-start align-middle'
									}
									disabled={
										initialVal?.detail?.length ===
										dropdownRiskCriteria?.kriteria_resiko
											?.length
									}
								>
									<i className="bi bi-plus-circle-fill text-success fs-6" />
									Add New Criteria
								</button>
							</td>
						</tr>
					</tbody>
				)}
			</FieldArray>
			<tfoot>
				<tr>
					<td></td>
				</tr>
			</tfoot>
		</table>
	);
};

export default FormAddRiskAssesment;
