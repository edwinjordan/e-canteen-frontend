import React from 'react';
import CkEditor from '../../../../Helper/CkEditor/CkEditor';
import TabControl from '../control/TabControl';

interface Props {
	risk: any;
	indexRisk: number;
	processId: string;
	setModalOption: (params: any) => void;
	updateProgramRisk: (riskId: string, newRisk: any) => void;
	deleteProgramRisk: (riskId: string, processId: string) => void;
	createProgramControl: (newControl: any) => void;
	updateProgramControl: (controlId: string, newControl: any) => void;
	deleteProgramControl: (controlId: string, parentIds: any) => void;
	createProgramProcedure: (newProcedure: any) => void;
	updateProgramProcedure: (procedureId: string, newProcedure: any) => void;
	deleteProgramProcedure: (procedureId: string, parentIds: any) => void;
}

const AccordionRisk: React.FC<Props> = ({
	risk,
	indexRisk,
	processId,
	setModalOption,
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
		<>
			<div className="accordion-item rounded-0" key={`risk-${risk?.id}`}>
				<h2
					className="accordion-header d-flex"
					id={`risk_header_${risk.id}`}
				>
					<button
						className="w-100 accordion-button collapsed btn py-3 pe-5 btn-sm rounded-0"
						type="button"
						data-bs-toggle="collapse"
						data-bs-target={`#risk_body_${risk?.id}`}
						aria-expanded="false"
						aria-controls={`risk_body_${risk?.id}`}
					>
						<div
							className={
								'border-end text-end w-50px h-100 m-0 d-flex align-items-center justify-content-end pe-3'
							}
						>
							{indexRisk + 1}
						</div>
						<div
							className={
								'border border-0 w-100 h-100 m-0 d-flex align-items-center ps-3'
							}
						>
							<CkEditor
								value={risk.deskripsi}
								isDisable={true}
								fitContent={true}
							/>
						</div>
					</button>
					<div className="dropup-center dropup w-30px d-flex justify-content-center">
						<button
							className="btn btn-icon btn-close-white rounded-0"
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
										id: risk?.id,
										parentIds: { processId },
										name: 'Risk',
										data: risk,
										handler: updateProgramRisk,
									})
								}
							>
								Edit
							</button>
							<div className="dropdown-divider"></div>
							<li
								className={'dropdown-item text-danger'}
								onClick={() =>
									deleteProgramRisk(risk.id, processId)
								}
							>
								Delete
							</li>
						</ul>
					</div>
				</h2>
				<div
					id={`risk_body_${risk?.id}`}
					className={`accordion-collapse collapse ${
						indexRisk === 0 ? 'show' : ''
					}`}
					aria-labelledby={`risk${risk?.id}`}
					data-bs-parent={`proses-${risk?.id}`}
				>
					<div className="accordion-body py-4">
						<TabControl
							controls={risk.control}
							processId={processId}
							riskId={risk.id}
							createProgramControl={createProgramControl}
							updateProgramControl={updateProgramControl}
							deleteProgramControl={deleteProgramControl}
							createProgramProcedure={createProgramProcedure}
							updateProgramProcedure={updateProgramProcedure}
							deleteProgramProcedure={deleteProgramProcedure}
							setModalOption={setModalOption}
						/>
					</div>
				</div>
			</div>
		</>
	);
};

export default AccordionRisk;
