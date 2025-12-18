import React, { useEffect, useState } from 'react';
import AddRiskBar from '../resiko/AddRiskBar';
import AccordionRisk from '../resiko/AccordionRisk';
import CkEditor from '../../../../Helper/CkEditor/CkEditor';

interface Props {
	process: ProcessType;
	preparation?: any;
	indexKey: number;
	setModalOption: (params: any) => void;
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
}

const AccordionProcess: React.FC<Props> = ({
	process,
	preparation = null,
	indexKey,
	setModalOption,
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
}) => {
	const [auditor, setAuditor] = useState(
		preparation?.auditors
			?.findIndex(
				(auditor: any) => auditor.pegawaiId === process?.pegawaiId
			)
			.toString()
	);
	const [auditee, setAuditee] = useState(
		preparation?.auditees
			?.findIndex((auditee: any) => auditee.id === process?.auditeId)
			.toString()
	);

	useEffect(() => {
		if (process?.pegawaiId === null) {
			setAuditor('-1');
		}
		if (process?.auditeId === null) {
			setAuditee('-1');
		}
	}, [process || preparation]);

	return (
		<>
			<div
				className="accordion-item rounded-0"
				key={`proses-${process?.id}`}
			>
				<div
					className="accordion-header d-flex"
					id={`proses_header_${process?.id}`}
				>
					<button
						className="w-100 accordion-button collapsed btn py-3 pe-5 btn-sm rounded-0"
						type="button"
						data-bs-toggle="collapse"
						data-bs-target={`#proses_body_${process?.id}`}
						aria-expanded="false"
						aria-controls={`proses_body_${process?.id}`}
					>
						<div
							className={
								'border-end text-end w-50px h-100 m-0 d-flex align-items-center justify-content-end pe-3'
							}
						>
							{indexKey + 1}
						</div>
						<div
							className={
								'border border-0 w-100 h-100 m-0 d-flex align-items-center ps-3'
							}
						>
							<CkEditor
								value={process.deskripsi}
								isDisable={true}
								fitContent={true}
							/>
						</div>
					</button>
					<div className="dropup-center dropup w-30px d-flex justify-content-center">
						<button
							className="btn btn-icon btn-close-white rounded-0 h-100"
							type="button"
							data-bs-toggle="dropdown"
							aria-expanded="false"
						>
							<i className="bi bi-three-dots"></i>
						</button>
						<ul className="dropdown-menu">
							<button
								className={'dropdown-item'}
								type="button"
								data-bs-toggle="modal"
								data-bs-target="#modalProcess"
								onClick={() =>
									setModalOption({
										id: null,
										parentIds: null,
										name: 'Process',
										data: process,
										handler: updateProgramProcess,
									})
								}
							>
								Edit
							</button>
							<div className="dropdown-divider"></div>
							<li
								className={'dropdown-item text-danger'}
								data-bs-toggle="modal"
								data-bs-target="#deleteModal"
								onClick={() => deleteProgramProcess(process.id)}
							>
								Delete
							</li>
						</ul>
					</div>
				</div>
				<div
					id={`proses_body_${process?.id}`}
					className={`accordion-collapse collapse pe-0 pb-0 ${
						indexKey === 0 ? 'show' : ''
					}`}
					aria-labelledby={`proses_header_${process?.id}`}
					data-bs-parent="#kt_accordion_1"
				>
					{preparation && (
						<div className="row m-5">
							<div className="col-lg-6">
								<label
									htmlFor="auditor"
									className="form-label text-dark"
								>
									Auditor
								</label>
								{(process?.pegawaiId == null ||
									auditor === '' ||
									auditor === '-1') && (
									<p className="text-danger small">
										Required!
									</p>
								)}
								<select
									name="auditor"
									className="form-select form-select-sm form-select-solid w-100 border border-1"
									onChange={(
										event: React.ChangeEvent<HTMLSelectElement>
									) => {
										setAuditor(event.target.value);
										preparation.setProcesses(
											(
												currentProcesses: ProcessType[]
											) => {
												currentProcesses[
													indexKey
												].pegawaiId =
													preparation.auditors[
														event.target.value
													]?.pegawaiId || '';
												return (currentProcesses = [
													...currentProcesses,
												]);
											}
										);
									}}
									value={auditor}
								>
									<option value="-1">Select Auditor</option>
									{preparation?.auditors
										?.filter(
											(auditor: any) =>
												auditor.pegawaiName !==
												auditor.auditTeamLeadName
										)
										.map((auditor: any, index: number) => (
											<option
												key={auditor.pegawaiId}
												value={index}
											>
												{auditor.pegawaiName}
											</option>
										))}
								</select>
							</div>
							<div className="col-lg-6">
								<label
									htmlFor="auditee"
									className="form-label text-dark"
								>
									Auditee
								</label>
								{(process?.auditeId === null ||
									auditee === '' ||
									auditee === '-1') && (
									<p className="text-danger small">
										Required!
									</p>
								)}
								<select
									name="auditee"
									className="form-select form-select-sm form-select-solid w-100 border border-1"
									onChange={(
										event: React.ChangeEvent<HTMLSelectElement>
									) => {
										setAuditee(event.target.value);
										preparation.setProcesses(
											(
												currentProcesses: ProcessType[]
											) => {
												currentProcesses[
													indexKey
												].auditeId =
													preparation.auditees[
														event.target.value
													]?.id || '';
												return (currentProcesses = [
													...currentProcesses,
												]);
											}
										);
									}}
									value={auditee}
								>
									<option value="-1">Select Auditee</option>
									{preparation?.auditees?.map(
										(auditee: any, index: number) => (
											<option
												key={auditee.id}
												value={index}
											>
												{auditee.name}
											</option>
										)
									)}
								</select>
							</div>
						</div>
					)}
					<div className="accordion-body pe-0">
						<AddRiskBar
							processId={process?.id}
							setModalOption={setModalOption}
							createProgramRisk={createProgramRisk}
							resiko={process?.resiko}
						/>
						<div
							className="accordion mt-0"
							id={`proses-${process?.id}`}
						>
							{process?.resiko?.map(
								(risk: any, index: number) => {
									return (
										<AccordionRisk
											key={index}
											risk={risk}
											processId={process?.id}
											indexRisk={index}
											setModalOption={setModalOption}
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
									);
								}
							)}
							{process?.resiko?.length === 0 && (
								<p className="px-7 mb-0">No data available</p>
							)}
						</div>
					</div>
				</div>
			</div>
		</>
	);
};

export default AccordionProcess;
