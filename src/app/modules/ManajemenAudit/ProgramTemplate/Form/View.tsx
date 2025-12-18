import { Form, Formik } from 'formik';
import React from 'react';
import AuditDetails from './AuditDetails';
import { FormAuditDetails, ValidationForm } from './InitValues';
import Inspection from './Inspection';
import ModalCancel from './ModalCancel';
import ModalConfirmation from '../../../Helper/Modal/ModalConfirmation';

type Props = {
	formValues: any;
	handleDiscard: () => void;
	handleSubmit: any;
	modalOption: any;
	setModalOption: any;
	processes: ProcessType[];
	createProgramProcess: (newProcess: ProcessType) => void;
	updateProgramProcess: (processId: string, newProcess: ProcessType) => void;
	deleteProgramProcess: (processId: string) => void;
	createProgramRisk: (newRisk: any) => void;
	updateProgramRisk: (riskId: string, newRisk: any) => void;
	deleteProgramRisk: (riskId: string, processId: string) => void;
	createProgramControl: (newControl: any) => void;
	updateProgramControl: (controlId: string, newControl: any) => void;
	deleteProgramControl: (controlId: string, parentIds: any) => void;
	createProgramProcedure: (newProcedure: any) => void;
	updateProgramProcedure: (procedureId: string, newProcedure: any) => void;
	deleteProgramProcedure: (procedureId: string, parentIds: any) => void;
};

const View: React.FC<Props> = ({
	formValues,
	handleDiscard,
	handleSubmit,
	modalOption,
	setModalOption,
	processes,
	createProgramProcess,
	updateProgramProcess,
	deleteProgramProcess,
	createProgramRisk,
	updateProgramRisk,
	deleteProgramRisk,
	createProgramControl,
	updateProgramControl,
	deleteProgramControl,
	createProgramProcedure,
	updateProgramProcedure,
	deleteProgramProcedure,
}) => (
	<div className="container-fluid px-0">
		<div className="row">
			<div className="col-lg-12">
				<Formik
					initialValues={formValues}
					validationSchema={ValidationForm}
					enableReinitialize
					onSubmit={handleSubmit}
				>
					{({ errors, touched, values, setFieldValue }) => (
						<Form className="row">
							<div className="col-lg-12">
								<AuditDetails
									handleDiscard={handleDiscard}
									errors={errors}
									touched={touched}
									values={values}
									setFieldValue={setFieldValue}
								/>
							</div>
							<div className="col-lg-12 mt-10">
								<Inspection
									processes={processes}
									modalOption={modalOption}
									setModalOption={setModalOption}
									createProgramProcess={createProgramProcess}
									updateProgramProcess={updateProgramProcess}
									deleteProgramProcess={deleteProgramProcess}
									createProgramRisk={createProgramRisk}
									updateProgramRisk={updateProgramRisk}
									deleteProgramRisk={deleteProgramRisk}
									createProgramControl={createProgramControl}
									updateProgramControl={updateProgramControl}
									deleteProgramControl={deleteProgramControl}
									createProgramProcedure={
										createProgramProcedure
									}
									updateProgramProcedure={
										updateProgramProcedure
									}
									deleteProgramProcedure={
										deleteProgramProcedure
									}
								/>
								<nav className="navbar fixed-bottom navbar-expand-lg bg-white pe-10">
									<div className="w-100 d-flex justify-content-end gap-3 pe-10">
										<button
											type="button"
											className="btn btn-sm btn-outline w-100px btn-outline-danger"
											data-bs-toggle="modal"
											data-bs-target="#cancelModal"
										>
											Discard
										</button>
										<button
											type="button"
											disabled={false}
											data-bs-toggle="modal"
											data-bs-target="#submitModal"
											className="btn btn-sm btn-primary w-100px"
										>
											Save
										</button>
									</div>
								</nav>
							</div>
							<ModalConfirmation
								menu="Edit Program Template"
								idModal="submitModal"
								typeModal="submit"
							/>
							<ModalCancel handleDiscard={handleDiscard} />
						</Form>
					)}
				</Formik>
			</div>
		</div>
	</div>
);

export default View;
