import React from 'react';
import AccordionProcess from './proses/AccordionProcess';
import ModalProses from './proses/ModalProcess';

type Props = {
	processes: ProcessType[];
	modalOption: any;
	setModalOption: (params: any) => void;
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

const Inspection: React.FC<Props> = ({
	processes,
	modalOption,
	setModalOption,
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
}) => {
	return (
		<div className="card rounded-3">
			<div className="card-header border-bottom border-2 d-flex justify-content-between align-items-center">
				<div className="d-flex flex-row align-items-center">
					<i
						className="fi fi-rs-clipboard-list fs-6 pt-1 me-2"
						style={{ color: '#133C69' }}
					/>
					<h3 className="mt-2 pl-4">Inspection</h3>
				</div>
			</div>
			<div className="card-body px-0 py-4 rounded-bottom overflow-hidden">
				<div className="row">
					<div className="w-100 d-flex align-items-center justify-content-between px-10 mb-4 pe-13">
						<div>
							<span className="fs-4 fw-bold">Process</span>
							{processes?.length === 0 && (
								<p className="text-danger">Required!</p>
							)}
						</div>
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
									handler: createProgramProcess,
								})
							}
						>
							<i className="fi fi-rs-plus fs-6" />
						</button>
						<ModalProses
							id={modalOption.id}
							parentIds={modalOption.parentIds}
							name={modalOption.name}
							data={modalOption.data}
							handler={modalOption.handler}
						/>
					</div>
				</div>
				<div className="col-12">
					<div className="accordion" id="kt_accordion_1">
						{processes?.map(
							(process: ProcessType, index: number) => (
								<div key={process.id}>
									<AccordionProcess
										indexKey={index}
										process={process}
										setModalOption={setModalOption}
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
							)
						)}
						{processes?.length === 0 && (
							<p className="px-7 mb-0">No data available</p>
						)}
					</div>
				</div>
			</div>
		</div>
	);
};

export default Inspection;
