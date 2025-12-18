import { Field, Form, Formik, ErrorMessage } from 'formik';
import React, { useEffect, useState } from 'react';
import { useMutation, useQuery } from 'react-query';
import { useNavigate, useParams } from 'react-router-dom';
import programApi from '../../../Helper/services/api/programApi';
import { ValidationForm, FormAuditDetails, InitialValues } from './InitValues';
import { getBaseUrl, headersDefault } from '../../../Helper/services/utils';
import axios from 'axios';
import ModalProses from '../../ProgramTemplate/Form/proses/ModalProcess';
import AccordionProcess from '../../ProgramTemplate/Form/proses/AccordionProcess';
import auditRealApi from '../../../Helper/services/api/auditRealApi';
import auditeesApi from '../../../Helper/services/api/auditeesApi';
import { alertAfterAction } from '../../../Helper/Alert/alertAfterAction';
import ModalConfirmation from '../../../Helper/Modal/ModalConfirmation';
import { customAlphabet } from 'nanoid';
import CkEditor from '../../../Helper/CkEditor/CkEditor';
import { CKEditor } from '@ckeditor/ckeditor5-react';

interface Props {
	id?: string;
	setOnStep: any;
}

const FormThird: React.FC<Props> = ({ setOnStep }) => {
	const navigate = useNavigate();
	const params = useParams();
	const [programId, setProgramId] = useState<string>('');
	const [action, setAction] = useState<string>('');
	const [formValues, setFormValues] = useState<FormAuditDetails>({
		judul: '',
		tujuan: '',
		pendahuluan: '',
		kriteria: '',
	});
	const [template, setTemplate] = useState('-1');
	const [processes, setProcesses] = useState<ProcessType[]>([]);
	const [currentPage, setCurrentPage] = useState<number>(1);
	const id = customAlphabet('abcdefghijklmnopqrstuvwxyz0123456789', 32)();

	const {
		data: program,
		isLoading: programLoading,
		refetch: programRefetch,
	} = useQuery(
		['program', programId],
		() => programApi.getProgram(programId),
		{
			refetchOnWindowFocus: false,
			enabled: programId !== null,
			retry: false,
			onSuccess: (response) => {
				if (response.success) {
					setFormValues({
						judul: response.data.judul || '',
						tujuan: response.data.tujuan || '',
						pendahuluan: response.data.pendahuluan || '',
						kriteria: response.data.kriteria || '',
					});
					setProcesses(response.data.proses || []);
				}
			},
		}
	);

	const {
		data: programs,
		isLoading: programsLoading,
		refetch: programsRefetch,
	} = useQuery(
		['programs', currentPage],
		() => programApi.getProgramsList(currentPage),
		{
			refetchOnWindowFocus: false,
			retry: false,
			onSuccess: (response) => {
				response?.success === true;
			},
		}
	);

	const [modalOption, setModalOption] = useState<any>({
		id: null,
		parentIds: null,
		name: 'Process',
		data: null,
		handler: () => {},
	});

	const {
		data: auditRealProgram,
		refetch: AuditRealProgramRefetch,
		isLoading: auditRealProgramLoading,
	} = useQuery(
		['auditRealProgram', params.id],
		() => auditRealApi.getAuditRealProgram(params.id || ''),
		{
			refetchOnWindowFocus: false,
			retry: false,
			onSuccess: (response) => {
				if (response.success) {
					setFormValues({
						judul: response.data.judul || '',
						tujuan: response.data.tujuan || '',
						pendahuluan: response.data.pendahuluan || '',
						kriteria: response.data.kriteria || '',
					});
					setProcesses(response.data.proses || []);
				}
			},
		}
	);

	const createProgramProcess = (newProcess: ProcessType) => {
		setProcesses((currentProcesses) => [
			...currentProcesses,
			{
				...newProcess,
				id: `${+new Date()}`,
				resiko: [],
			},
		]);
	};

	const updateProgramProcess = (
		processId: string,
		newProcess: ProcessType
	) => {
		setProcesses((currentProcesses) => {
			const processIndex = currentProcesses.findIndex(
				(process) => process.id === processId
			);
			currentProcesses[processIndex].deskripsi = newProcess.deskripsi;

			return (currentProcesses = [...currentProcesses]);
		});
	};

	const deleteProgramProcess = (processId: string) => {
		setProcesses((currentProcesses) =>
			currentProcesses.filter((process) => process.id !== processId)
		);
	};

	const createProgramRisk = (newRisk: any) => {
		setProcesses((currentProcesses) => {
			const processIndex = currentProcesses.findIndex(
				(process) => process.id === newRisk.prosesId
			);
			currentProcesses[processIndex].resiko = [
				...currentProcesses[processIndex].resiko,
				{
					...newRisk,
					id: `${+new Date()}`,
					control: [],
				},
			];
			return (currentProcesses = [...currentProcesses]);
		});
	};

	const updateProgramRisk = (riskId: string, newRisk: any) => {
		setProcesses((currentProcesses) => {
			const processIndex = currentProcesses.findIndex(
				(process) => process.id === newRisk.prosesId
			);
			const process = currentProcesses[processIndex];
			const riskIndex = process.resiko.findIndex(
				(risk: { id: string }) => risk.id === riskId
			);
			process.resiko[riskIndex].deskripsi = newRisk.deskripsi;

			return (currentProcesses = [...currentProcesses]);
		});
	};

	const deleteProgramRisk = (riskId: string, processId: string) => {
		setProcesses((currentProcesses) => {
			const processIndex = currentProcesses.findIndex(
				(process) => process.id === processId
			);
			const riskIndex = currentProcesses[processIndex].resiko.findIndex(
				(risk: any) => risk.id === riskId
			);
			currentProcesses[processIndex].resiko.splice(riskIndex, 1);

			return (currentProcesses = [...currentProcesses]);
		});
	};

	const createProgramControl = (newControl: any) => {
		setProcesses((currentProcesses) => {
			const processIndex = currentProcesses.findIndex(
				(process) => process.id === newControl.prosesId
			);
			const riskIndex = currentProcesses[processIndex].resiko.findIndex(
				(resiko: any) => resiko.id === newControl.resikoId
			);
			currentProcesses[processIndex].resiko[riskIndex].control = [
				...currentProcesses[processIndex].resiko[riskIndex].control,
				{
					...newControl,
					id: `${+new Date()}`,
					prosedur: [],
				},
			];

			return (currentProcesses = [...currentProcesses]);
		});
	};

	const updateProgramControl = (controlId: string, newControl: any) => {
		setProcesses((currentProcesses) => {
			const processIndex = currentProcesses.findIndex(
				(process) => process.id === newControl.prosesId
			);
			const riskIndex = currentProcesses[processIndex].resiko.findIndex(
				(resiko: any) => resiko.id === newControl.resikoId
			);
			const controlIndex = currentProcesses[processIndex].resiko[
				riskIndex
			].control.findIndex((control: any) => control.id === controlId);

			currentProcesses[processIndex].resiko[riskIndex].control[
				controlIndex
			].deskripsi = newControl.deskripsi;

			return (currentProcesses = [...currentProcesses]);
		});
	};

	const deleteProgramControl = (controlId: string, parentIds: any) => {
		setProcesses((currentProcesses) => {
			const processIndex = currentProcesses.findIndex(
				(process) => process.id === parentIds.processId
			);
			const riskIndex = currentProcesses[processIndex].resiko.findIndex(
				(risk: any) => risk.id === parentIds.riskId
			);
			const controlIndex = currentProcesses[processIndex].resiko[
				riskIndex
			].control.findIndex((control: any) => control.id === controlId);
			currentProcesses[processIndex].resiko[riskIndex].control.splice(
				controlIndex,
				1
			);

			return (currentProcesses = [...currentProcesses]);
		});
	};

	const createProgramProcedure = (newProcedure: any) => {
		setProcesses((currentProcesses) => {
			const processIndex = currentProcesses.findIndex(
				(process) => process.id === newProcedure.prosesId
			);
			const riskIndex = currentProcesses[processIndex].resiko.findIndex(
				(resiko: any) => resiko.id === newProcedure.resikoId
			);
			const controlIndex = currentProcesses[processIndex].resiko[
				riskIndex
			].control.findIndex(
				(control: any) => control.id === newProcedure.controlId
			);

			currentProcesses[processIndex].resiko[riskIndex].control[
				controlIndex
			].prosedur = [
				...currentProcesses[processIndex].resiko[riskIndex].control[
					controlIndex
				].prosedur,
				newProcedure,
			];

			return (currentProcesses = [...currentProcesses]);
		});
	};

	const updateProgramProcedure = (procedureId: string, newProcedure: any) => {
		setProcesses((currentProcesses) => {
			const processIndex = currentProcesses.findIndex(
				(process) => process.id === newProcedure.prosesId
			);
			const riskIndex = currentProcesses[processIndex].resiko.findIndex(
				(resiko: any) => resiko.id === newProcedure.resikoId
			);
			const controlIndex = currentProcesses[processIndex].resiko[
				riskIndex
			].control.findIndex(
				(control: any) => control.id === newProcedure.controlId
			);
			const procedureIndex = currentProcesses[processIndex].resiko[
				riskIndex
			].control[controlIndex].prosedur.findIndex(
				(procedure: any) => procedure.id === procedureId
			);

			currentProcesses[processIndex].resiko[riskIndex].control[
				controlIndex
			].prosedur[procedureIndex].deskripsi = newProcedure.deskripsi;
			currentProcesses[processIndex].resiko[riskIndex].control[
				controlIndex
			].prosedur[procedureIndex].updatedAt = newProcedure.updatedAt;

			return (currentProcesses = [...currentProcesses]);
		});
	};

	const deleteProgramProcedure = (procedureId: string, parentIds: any) => {
		setProcesses((currentProcesses) => {
			const processIndex = currentProcesses.findIndex(
				(process) => process.id === parentIds.processId
			);
			const riskIndex = currentProcesses[processIndex].resiko.findIndex(
				(risk: any) => risk.id === parentIds.riskId
			);
			const controlIndex = currentProcesses[processIndex].resiko[
				riskIndex
			].control.findIndex(
				(control: any) => control.id === parentIds.controlId
			);
			const procedureIndex = currentProcesses[processIndex].resiko[
				riskIndex
			].control[controlIndex].prosedur.findIndex(
				(procedure: any) => procedure.id === procedureId
			);
			currentProcesses[processIndex].resiko[riskIndex].control[
				controlIndex
			].prosedur.splice(procedureIndex, 1);

			return (currentProcesses = [...currentProcesses]);
		});
	};

	useEffect(() => {
		if (template !== '-1') {
			programsRefetch();
			return;
		}
	}, [template, programsRefetch]);

	const handleTemplateChange = (
		event: React.ChangeEvent<HTMLSelectElement>
	) => {
		const programIndex = event.target.value;
		setTemplate(programIndex);
		if (programIndex === '-1') {
			setProcesses([]);
			setFormValues({
				judul: '',
				tujuan: '',
				pendahuluan: '',
				kriteria: '',
			});
		} else {
			setProgramId(programs.data[programIndex].id);
		}
	};

	const {
		data: auditorAuditReal,
		refetch: auditorAuditRealRefetch,
		isLoading: loaderAuditorAuditReal,
	} = useQuery(
		['auditor-auditReal', params.id],
		() => auditRealApi.getComboAuditor(params.id || ''),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {},
		}
	);

	const { data: auditees } = useQuery(
		['auditees'],
		() => auditeesApi.getAuditeesComboBox(),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {},
		}
	);

	useEffect(() => {
		programsRefetch();
	}, []);

	return (
		<div className="container-fluid px-0">
			<Formik
				initialValues={formValues}
				validationSchema={ValidationForm}
				enableReinitialize
				onSubmit={async ({ judul, pendahuluan, tujuan, kriteria }) => {
					let auditeeAuditorError = false;

					for (const process of processes) {
						if (!process.auditeId || !process.pegawaiId) {
							auditeeAuditorError = true;
							break;
						}
					}

					if (auditeeAuditorError) {
						return alertAfterAction(
							'Audit Preparation',
							'Make sure you have selected auditees and auditors in each of your processes!',
							false
						);
					}

					const saveProgramResponse = await axios({
						method: 'POST',
						url: `${getBaseUrl()}/audit-real/${params.id}/program`,
						headers: headersDefault,
						data: {
							id: auditRealProgram?.data?.id || id,
							judul,
							pendahuluan,
							tujuan,
							kriteria,
							proses: processes,
						},
					});

					let saveAuditRealResponse = null;

					if (action === 'submit') {
						saveAuditRealResponse = await axios({
							method: 'POST',
							url: `${getBaseUrl()}/audit-real/${
								params.id
							}?action=submit`,
							headers: headersDefault,
						});
					}

					if (action === 'submit') {
						if (saveAuditRealResponse) {
							if (
								saveProgramResponse.data.success &&
								saveAuditRealResponse.data.success
							) {
								alertAfterAction(
									'Audit Preparation',
									'Successfully changed data.',
									true
								);
								navigate('/audit-management/audit-preparation');
							} else {
								alertAfterAction(
									'Audit Preparation',
									'Data not submit.',
									false
								);
							}
						}
					} else if (action === 'save') {
						if (saveProgramResponse.data.success) {
							alertAfterAction(
								'Audit Preparation',
								'Successfully changed data.',
								true
							);
							navigate('/audit-management/audit-preparation');
						} else {
							alertAfterAction(
								'Audit Preparation',
								'Data not save.',
								false
							);
						}
					}
				}}
			>
				{({ errors, touched, setFieldValue, values }) => (
					<Form>
						<div className="row px-10">
							<div className="col-lg-12 ">
								<label
									htmlFor="template"
									className="form-label-sm w-100 fw-semibold"
								>
									Template
								</label>
								<select
									name="template"
									className="form-select form-select-sm form-select-solid w-100 border border-1"
									onChange={(
										event: React.ChangeEvent<HTMLSelectElement>
									) => handleTemplateChange(event)}
									value={template}
								>
									<option value="-1">Blank Template</option>
									{programs?.data?.map(
										(
											program: FormAuditDetails,
											index: number
										) => (
											<option
												key={program.id}
												value={index}
											>
												{program.judul}
											</option>
										)
									)}
								</select>
							</div>
						</div>
						<div className="row">
							<div className="col-lg-12">
								<div className="card">
									<div className="card-header border-bottom border-2 d-flex justify-content-between align-items-center">
										<div className="d-flex flex-row align-items-center gap-3">
											<i
												className="fi fi-rs-clipboard-list fs-5 d-flex pr-5"
												style={{ color: '#133C69' }}
											></i>
											<h3 className="mt-2 pl-4">
												Audit Details
											</h3>
										</div>
									</div>
									<div className="card-body">
										<div className="row">
											<div className="col-12 mb-5">
												<label
													htmlFor="tujuan"
													className="form-label form-label-sm"
												>
													Audit Goals
												</label>
												<CkEditor
													setFieldValue={
														setFieldValue
													}
													fieldName={`tujuan`}
													value={values.tujuan}
													placeholder="Insert audit goals"
												/>
												<p className="text-danger">
													<ErrorMessage name="tujuan" />
												</p>
											</div>
											<div className="col-lg-6">
												<label
													htmlFor="pendahuluan"
													className="form-label form-label-sm"
												>
													Preliminary
												</label>
												<CkEditor
													setFieldValue={
														setFieldValue
													}
													fieldName={`pendahuluan`}
													value={values.pendahuluan}
													placeholder="Insert prelimenary"
												/>
												<p className="text-danger">
													<ErrorMessage name="pendahuluan" />
												</p>
											</div>
											<div className="col-lg-6">
												<label
													htmlFor="kriteria"
													className="form-label form-label-sm"
												>
													Criteria
												</label>
												<CkEditor
													setFieldValue={
														setFieldValue
													}
													fieldName={`kriteria`}
													value={values.kriteria}
													placeholder="Insert criteria"
												/>
												<p className="text-danger">
													<ErrorMessage name="kriteria" />
												</p>
											</div>
										</div>
									</div>
								</div>

								<div className="card rounded-3">
									<div className="card-header border-bottom border-2 d-flex justify-content-between align-items-center">
										<div className="d-flex flex-row align-items-center gap-3">
											<i
												className="fi fi-tr-clipboard-list fs-5 d-flex pr-5"
												style={{
													color: '#133C69',
												}}
											/>
											<h3 className="mt-2 pl-4">
												Inspection
											</h3>
										</div>
									</div>
									<div className="card-body px-0 py-4 rounded-bottom overflow-hidden">
										<div className="row">
											<div className="w-100 d-flex align-items-center justify-content-between px-10 mb-4">
												<span className="fs-4 fw-bold">
													Process
												</span>
												<button
													type="button"
													className="btn btn-primary btn-icon btn-sm fw-bold"
													data-bs-toggle="modal"
													data-bs-target="#modalProcess"
													onClick={() =>
														setModalOption({
															id: null,
															name: 'Process',
															data: null,
															handler:
																createProgramProcess,
														})
													}
												>
													<i className="fi fi-rs-plus fs-6" />
												</button>
												<ModalProses
													id={modalOption.id}
													parentIds={
														modalOption.parentIds
													}
													name={modalOption.name}
													data={modalOption.data}
													handler={
														modalOption.handler
													}
												/>
											</div>
										</div>
										<div className="col-12">
											<div
												className="accordion"
												id="kt_accordion_1"
											>
												{processes?.map(
													(
														process: ProcessType,
														index: number
													) => (
														<div key={process.id}>
															<AccordionProcess
																preparation={{
																	auditors:
																		auditorAuditReal?.data,
																	auditees:
																		auditees?.data,
																	setProcesses,
																}}
																indexKey={index}
																process={
																	process
																}
																setModalOption={
																	setModalOption
																}
																updateProgramProcess={
																	updateProgramProcess
																}
																deleteProgramProcess={
																	deleteProgramProcess
																}
																createProgramRisk={
																	createProgramRisk
																}
																updateProgramRisk={
																	updateProgramRisk
																}
																deleteProgramRisk={
																	deleteProgramRisk
																}
																createProgramControl={
																	createProgramControl
																}
																updateProgramControl={
																	updateProgramControl
																}
																deleteProgramControl={
																	deleteProgramControl
																}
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
														</div>
													)
												)}
												{(typeof processes ===
													'undefined' ||
													processes?.length ===
														0) && (
													<p className="px-7 mb-0">
														No data available
													</p>
												)}
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
						<div className="row px-10">
							<div className="col-12 d-flex justify-content-end gap-3 my-5">
								<button
									className="btn btn-sm btn-outline btn-outline-danger w-100px"
									type="button"
									data-bs-toggle="modal"
									data-bs-target="#discardModal"
								>
									Discard
								</button>
								<button
									className="btn btn-sm btn-outline btn-outline-primary w-100px"
									type="button"
									data-bs-toggle="modal"
									data-bs-target="#draftModal"
									onClick={() => setAction('save')}
								>
									Save Draft
								</button>
								<button
									className="btn btn-sm btn-primary w-100px"
									type="button"
									onClick={() => {
										setOnStep(2);
									}}
								>
									Prev
								</button>
								<button
									className="btn btn-sm btn-primary w-100px"
									type="button"
									data-bs-toggle="modal"
									data-bs-target="#submitModal"
									onClick={() => setAction('submit')}
								>
									Submit
								</button>
							</div>
							<ModalConfirmation
								typeModal="discard"
								idModal="discardModal"
								menu="Audit Preparation"
							/>
							<ModalConfirmation
								typeModal="submit"
								idModal="submitModal"
								menu="Audit Preparation"
							/>
							<ModalConfirmation
								typeModal="draft"
								idModal="draftModal"
								menu="Audit Preparation"
							/>
						</div>
					</Form>
				)}
			</Formik>
		</div>
	);
};

export default FormThird;
