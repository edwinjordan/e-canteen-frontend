import { ErrorMessage, Field, FieldArray, Form } from 'formik';
import { formRiskCriteria, url, ValidationRiskCriteria } from './InitValues';
import React from 'react';
import { customAlphabet } from 'nanoid';

type Props = {
	kriteriaResiko: Array<any>;
	setFieldValue: any;
	totalWeight?: number;
	values?: any;
	errors?: any;
};

const FieldItem: React.FC<Props> = ({
	kriteriaResiko,
	setFieldValue,
	totalWeight,
	values,
	// errors
}) => {
	const id = customAlphabet('abcdefghijklmnopqrstuvwxyz0123456789', 32)();
	return (
		<FieldArray name="kriteriaResiko">
			{({ push, remove }) => (
				<table className="table my-5">
					<thead className="">
						<tr className="fw-semibold">
							{/* <td className="">hiddem</td> */}
							<td className="w-50 min-w-150px pb-8">Criteria</td>
							<td
								className={`w-25 min-w-150px d-flex flex-column ${
									Number(totalWeight) == 100 ? 'pb-8' : ''
								}`}
							>
								Weight ({totalWeight}%)
								<span
									className={
										totalWeight !== 100
											? 'text-danger text-start fs-8'
											: 'd-none'
									}
								>
									Total must be 100%
								</span>
							</td>
							<td className="w-25 min-w-150px pb-8">Status</td>
							<td className="min-w-50px"></td>
						</tr>
						<tr className="border" aria-colspan={3}></tr>
					</thead>
					<tbody>
						{kriteriaResiko?.length !== 0 &&
							kriteriaResiko?.map(
								(kriteria: ItemRiskCriteria, index: number) => (
									<tr className="pb-0" key={index}>
										{/* <td className="w-50 ">
											<Field
												name={`kriteriaResiko[${index}].id`}
												className="form-control form-control-solid form-control-sm "
												placeholder="Criteria Name"
											/>
											<ErrorMessage
												name={`kriteriaResiko[${index}].id`}
											>
												{(err) => (
													<span className="text-danger text-end">
														{err}
													</span>
												)}
											</ErrorMessage>
										</td> */}
										<td className="w-50 ">
											<Field
												name={`kriteriaResiko[${index}].name`}
												className="form-control form-control-solid form-control-sm"
												placeholder="Insert Criteria"
											/>
											<ErrorMessage
												name={`kriteriaResiko[${index}].name`}
											>
												{(err) => (
													<span className="text-danger text-end">
														{err}
													</span>
												)}
											</ErrorMessage>
										</td>
										<td className="w-25">
											<div className="input-group input-group-sm input-group-solid">
												<input
													type="number"
													name={`kriteriaResiko[${index}].bobot`}
													className="form-control form-control-solid form-control-sm"
													placeholder="0"
													style={{
														borderRightColor:
															'#E4E6EF',
													}}
													onChange={(e) =>
														setFieldValue(
															`kriteriaResiko[${index}].bobot`,
															Number(
																e.target.value
															) > 100
																? 100
																: Number(
																		e.target
																			.value
																  )
														)
													}
													value={
														values?.kriteriaResiko[
															index
														]?.bobot || ''
													}
												/>
												<span className="input-group-text">
													%
												</span>
											</div>
											<ErrorMessage
												name={`kriteriaResiko[${index}].bobot`}
											>
												{(err) => (
													<span className="text-danger text-end">
														{err}
													</span>
												)}
											</ErrorMessage>
										</td>
										<td className="w-25 ">
											<label className="form-check form-switch form-check-custom form-check-solid me-10">
												<input
													className="form-check-input"
													type="checkbox"
													role="switch"
													name={`kriteriaResiko[${index}].isaktif`}
													checked={
														Number(
															kriteriaResiko[
																index
															].isaktif
														) === 1
															? true
															: false
													}
													value={Number(
														kriteriaResiko[index]
															.isaktif
													)}
													onChange={() => {
														if (
															Number(
																kriteriaResiko[
																	index
																].isaktif
															) === 0
														) {
															setFieldValue(
																`kriteriaResiko[${index}].isaktif`,
																1
															);
														} else {
															setFieldValue(
																`kriteriaResiko[${index}].isaktif`,
																0
															);
														}
													}}
												/>
												{Number(
													kriteriaResiko[index]
														.isaktif
												) === 0 ? (
													<span className="badge badge-light-danger badge-sm ms-3">
														Inactive
													</span>
												) : (
													<span className="badge badge-light-success badge-sm ms-3">
														Active
													</span>
												)}
											</label>
											<ErrorMessage
												name={`kriteriaResiko[${index}].isaktif`}
											>
												{(err) => (
													<span className="text-danger text-end">
														{err}
													</span>
												)}
											</ErrorMessage>
										</td>
										<td
											className=" align-middle text-center px-3"
											onClick={() => remove(index)}
										>
											<i className="bi bi-dash-square-fill fs-6 text-danger cursor-pointer"></i>
										</td>
									</tr>
								)
							)}
						<tr className="p-0">
							<td
								className="text-center align-middle h-50px p-0"
								colSpan={4}
							>
								<button
									type="button"
									onClick={() => {
										push({
											id,
											name: '',
											bobot: 0,
											isaktif: 0,
										});
									}}
									className="btn btn-sm btn-light border-0 w-100 text-start"
								>
									<i className="bi bi-plus-circle-fill text-success fs-5 pe-5"></i>
									<span className="fs-5 fw-semibold">
										Add New Criteria
									</span>
								</button>
							</td>
						</tr>
					</tbody>
				</table>
			)}
		</FieldArray>
	);
};

export default FieldItem;
