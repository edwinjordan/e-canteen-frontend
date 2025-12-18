import { Form, Formik } from 'formik';
import React, { useState } from 'react';
import { useMutation, useQuery } from 'react-query';
import { useNavigate, useParams } from 'react-router-dom';
import LoaderCardComponent from '../../../Helper/LoaderComponents/LoaderCardComponent';
import programApi from '../../../Helper/services/api/programApi';
import AuditDetails from './AuditDetails';
import Inspection from './Inspection';
import { ValidationForm, FormAuditDetails, InitialValues } from './InitValues';
import ModalCancel from './ModalCancel';
import ModalConfirmation from '../../../Helper/Modal/ModalConfirmation';

const EditTemplate = () => {
	const { id: programId } = useParams() as { id: string };
	const navigate = useNavigate();
	const [formValues, setFormValues] = useState<FormAuditDetails>({
		judul: '',
		tujuan: '',
		pendahuluan: '',
		kriteria: '',
	});
	const [processes, setProcesses] = useState<ProcessType[]>([]);
	const [modalOption, setModalOption] = useState<any>({
		id: null,
		parentIds: null,
		name: 'Process',
		data: null,
		handler: () => {},
	});

	const { data: program, isLoading: programLoading } = useQuery(
		['program', programId],
		() => programApi.getProgram(programId),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				if (response.success) {
					setProcesses(response.data.proses);
					setFormValues({
						judul: response.data.judul,
						tujuan: response.data.tujuan,
						pendahuluan: response.data.pendahuluan,
						kriteria: response.data.kriteria,
					});
				}
			},
		}
	);

	const { isLoading: updateProgramLoading, mutate: updateProgram } =
		useMutation((data: any) => programApi.updateProgram(programId, data), {
			onSuccess: (response) => {
				if (response.success) {
					navigate(-1);
					alert('Program updated successfully');
				}
			},
			onError: (error: any) => {
				alert(error.response.data.message);
			},
		});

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
				{
					...newProcedure,
					id: `${+new Date()}`,
				},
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

	const handleSubmit = ({
		judul,
		pendahuluan,
		tujuan,
		kriteria,
	}: FormAuditDetails) => {
		updateProgram({
			judul,
			pendahuluan,
			tujuan,
			kriteria,
			proses: processes,
		});
	};

	const handleDiscard = () => {
		navigate(-1);
	};

	if (programLoading)
		return <LoaderCardComponent headerTitle="Audit Detail" />;

	return (
		<div className="container-fluid px-0">
			<div className="row">
				<div className="col-lg-12">
					<Formik
						initialValues={formValues}
						validationSchema={ValidationForm}
						enableReinitialize
						onSubmit={handleSubmit}
					>
						{({ errors, touched }) => (
							<Form className="row">
								<div className="col-lg-12">
									<AuditDetails
										handleDiscard={handleDiscard}
										errors={errors}
										touched={touched}
									/>
								</div>
								<div className="col-lg-12 mt-10">
									<Inspection
										processes={processes}
										modalOption={modalOption}
										setModalOption={setModalOption}
										createProgramProcess={
											createProgramProcess
										}
										updateProgramProcess={
											updateProgramProcess
										}
										deleteProgramProcess={
											deleteProgramProcess
										}
										createProgramRisk={createProgramRisk}
										updateProgramRisk={updateProgramRisk}
										deleteProgramRisk={deleteProgramRisk}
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
								<nav className="navbar fixed-bottom navbar-expand-lg bg-white pe-10">
									<div className="w-100 d-flex justify-content-end gap-7 pe-10">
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
									<ModalConfirmation
										menu="Edit Program Template"
										idModal="submitModal"
										typeModal="submit"
									/>
									<ModalCancel
										handleDiscard={handleDiscard}
									/>
								</nav>
							</Form>
						)}
					</Formik>
				</div>
			</div>
		</div>
	);
};

export default EditTemplate;
