import React, { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { Form, Formik } from 'formik';
import AuditDetails from './AuditDetails';
import DataAudit from './DataAudit';
import NavbarSubmitting from '../../../Helper/Navbar/NavbarSubmitting';
import ModalConfirmation from '../../../Helper/Modal/ModalConfirmation';
import LoaderFormPkat from '../../../Helper/LoaderComponents/LoaderFormPkat1';

type Props = {
	initialValues: InitValuesSpecialAudite;
	validationScheme: any;
	submitHandler: any;
	years: number[];
	optionsAuditee: any;
	optionsAuditeeLoading: boolean;
	comboStaf: Staff[];
	comboAuditeType: AuditeesType[];
	comboActivityType: TypeOfActivityType[];
	setIdActivityType: any;
	isLoading: boolean;
	setPeriod: any;
	minDate: any;
	maxDate: any;
	setDateCalc: any;
	handlerDuration: (data: string) => void;
	calcResult: any;
	duration: string;
};

const View: React.FC<Props> = ({
	initialValues,
	validationScheme,
	submitHandler,
	years,
	optionsAuditee,
	optionsAuditeeLoading,
	comboStaf,
	comboActivityType,
	comboAuditeType,
	setIdActivityType,
	isLoading,
	setPeriod,
	minDate,
	maxDate,
	setDateCalc,
	handlerDuration,
	calcResult,
	duration,
}) => {
	return (
		<div className="container-fluid px-0">
			<div className="row">
				<div className="col-12">
					{isLoading ? (
						<LoaderFormPkat />
					) : (
						<Formik
							initialValues={initialValues}
							enableReinitialize
							validationSchema={validationScheme}
							onSubmit={(values) => {
								submitHandler(values);
							}}
						>
							{({ values, setFieldValue, isValid, errors }) => {
								useEffect(() => {
									setIdActivityType(
										values?.jenisKegiatanId || ''
									);
									setPeriod(values.tahun);
									setDateCalc([values.start, values.end]);
								}, [values]);

								return (
									<Form>
										<div className="row">
											<div className="col-lg-3 col-12 position-relative">
												<AuditDetails
													optionsAuditee={
														optionsAuditee
													}
													years={years}
													setFieldVal={setFieldValue}
												/>
											</div>
											<div className="col-lg-9 position-relative">
												<DataAudit
													comboStaf={comboStaf}
													initValues={values}
													setFieldVal={setFieldValue}
													comboActivityType={
														comboActivityType
													}
													comboAuditeType={
														comboAuditeType
													}
													maxDate={maxDate}
													minDate={minDate}
													handlerDuration={
														handlerDuration
													}
													calcResult={calcResult}
													duration={duration}
												/>
												<div className="position-sticky bottom-0 rounded-bottom w-100 p-5 bg-white d-flex align-items-center justify-content-end gap-4">
													<button
														className="btn w-100px btn-sm btn-outline btn-outline-danger"
														type="button"
														data-bs-toggle="modal"
														data-bs-target="#modalDiscard"
													>
														Discard
													</button>
													<button
														className="btn w-100px btn-sm btn-outline btn-outline-primary"
														type="submit"
														onClick={() =>
															setFieldValue(
																'status',
																'0'
															)
														}
													>
														Save Draft
													</button>
													<button
														className="btn w-100px btn-sm btn-primary"
														type="submit"
														onClick={() => {
															setFieldValue(
																'status',
																'0.1'
															);
														}}
													>
														Submit
													</button>
												</div>
												<ModalConfirmation typeModal="discard" />
											</div>
										</div>
									</Form>
								);
							}}
						</Formik>
					)}
				</div>
			</div>
		</div>
	);
};

export default View;
