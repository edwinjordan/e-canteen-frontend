import React, { useState } from 'react';
import { useMutation, useQuery } from 'react-query';
import { useNavigate, useParams } from 'react-router-dom';
import programApi from '../../../Helper/services/api/programApi';
import { FormAuditDetails } from './InitValues';
import View from './View';
import { alertAfterAction } from '../../../Helper/Alert/alertAfterAction';

const EditProgramTemplatePage = () => {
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
				if (response?.success) {
					navigate(-1);
					alertAfterAction(
						'Edit Template',
						'Successfully edited data',
						true
					);
				}
			},
			onError: (error: any) => {
				alertAfterAction('Edit Template', 'Failed edited data', false);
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

	return (
		<View
			formValues={formValues}
			modalOption={modalOption}
			handleSubmit={handleSubmit}
			handleDiscard={handleDiscard}
			createProgramProcess={createProgramProcess}
			updateProgramProcess={updateProgramProcess}
			deleteProgramProcess={deleteProgramProcess}
			createProgramRisk={createProgramRisk}
			updateProgramRisk={updateProgramRisk}
			deleteProgramRisk={deleteProgramRisk}
			createProgramControl={createProgramControl}
			updateProgramControl={updateProgramControl}
			deleteProgramControl={deleteProgramControl}
			createProgramProcedure={createProgramProcedure}
			updateProgramProcedure={updateProgramProcedure}
			deleteProgramProcedure={deleteProgramProcedure}
			setModalOption={setModalOption}
			processes={processes}
		/>
	);
};

export default EditProgramTemplatePage;
