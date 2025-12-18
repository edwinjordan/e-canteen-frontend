import { Base64 } from 'js-base64';
import React from 'react';
import { Tab, TabList, TabPanel, Tabs } from 'react-tabs';
import CkEditor from '../../../../Helper/CkEditor/CkEditor';

interface Props {
	procedures: any;
	processId: string;
	riskId: string;
	controlId: string;
	createProgramProcedure: (newProcedure: any) => void;
	updateProgramProcedure: (procedureId: string, newProcedure: any) => void;
	deleteProgramProcedure: (procedureId: string, parentIds: any) => void;
	setModalOption: (params: any) => void;
}

const TabProcedure: React.FC<Props> = ({
	procedures,
	processId,
	riskId,
	controlId,
	createProgramProcedure,
	updateProgramProcedure,
	deleteProgramProcedure,
	setModalOption,
}) => {
	return (
		<React.Fragment>
			<div>
				<h4 className={'text-left w-100 pb-0'}>Procedure</h4>
				{procedures?.length === 0 && (
					<p className="text-danger">Required!</p>
				)}
			</div>
			<Tabs className={'w-100'}>
				<TabList className={'w-100 ps-0'}>
					{procedures?.map(
						(procedure: any, procedureIndex: number) => (
							<Tab
								key={`procedure-${procedureIndex}`}
								className="w-100 fs-6 cursor-pointer border rounded-0 border-1 d-flex justify-content-between px-5 opacity-50 my-1 gap-3 fw-semibold py-3"
								selectedClassName="bg-light opacity-100"
							>
								<small className="d-flex flex-center">
									<div
										className={
											'badge badge-success rounded-circle d-flex flex-center me-3'
										}
										style={{
											height: '25px',
											width: '25px',
											aspectRatio: '1/1',
										}}
									>
										{procedureIndex + 1}
									</div>
									<CkEditor
										value={procedure.deskripsi}
										isDisable={true}
										fitContent={true}
									/>
								</small>
								<div className="dropdown w-30px d-flex justify-content-center">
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
													id: procedure?.id,
													parentIds: {
														processId,
														riskId,
														controlId,
													},
													name: 'Procedure',
													data: procedure,
													handler:
														updateProgramProcedure,
												})
											}
										>
											Edit
										</button>
										<div className="dropdown-divider"></div>
										<li
											className={
												'dropdown-item text-danger'
											}
											onClick={() =>
												deleteProgramProcedure(
													procedure.id,
													{
														processId,
														riskId,
														controlId,
													}
												)
											}
										>
											Delete
										</li>
									</ul>
								</div>
							</Tab>
						)
					)}
				</TabList>
				{procedures?.map((procedure: any, procedureIndex: number) => (
					<TabPanel
						className={'d-none'}
						key={procedureIndex}
					></TabPanel>
				))}
			</Tabs>
			<button
				className={
					'btn btn-sm btn-light w-100 h-35px d-flex flex-center text-dark rounded-0'
				}
				type="button"
				data-bs-toggle="modal"
				data-bs-target="#modalProcess"
				onClick={() =>
					setModalOption({
						id: controlId,
						parentIds: { processId, riskId, controlId },
						name: 'Procedure',
						data: null,
						handler: createProgramProcedure,
					})
				}
			>
				<i className="bi bi-plus-circle-fill text-success fs-6" />
				Add Procedure
			</button>
		</React.Fragment>
	);
};

export default TabProcedure;
