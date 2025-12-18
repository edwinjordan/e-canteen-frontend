import React from 'react';
import { TabList, Tabs, Tab, TabPanel } from 'react-tabs';
import CkEditor from '../../../../Helper/CkEditor/CkEditor';
import TabProcedure from '../prosedur/TabProcedure';

interface Props {
	controls: any;
	processId: string;
	riskId: string;
	createProgramControl: (newControl: any) => void;
	updateProgramControl: (controlId: string, newControl: any) => void;
	deleteProgramControl: (controlId: string, parentIds: any) => void;
	createProgramProcedure: (newProcedure: any) => void;
	updateProgramProcedure: (procedureId: string, newProcedure: any) => void;
	deleteProgramProcedure: (procedureId: string, parentIds: any) => void;
	setModalOption: (params: any) => void;
}
const TabControl: React.FC<Props> = ({
	controls,
	processId,
	riskId,
	createProgramControl,
	updateProgramControl,
	deleteProgramControl,
	createProgramProcedure,
	updateProgramProcedure,
	deleteProgramProcedure,
	setModalOption,
}) => {
	return (
		<Tabs>
			<div className="row w-100">
				<div className="col-lg-5 d-flex align-items-start pe-3">
					<TabList className="w-100 text-left p-0 m-0">
						<div>
							<span className="fs-4 fw-bold">Control</span>
							{controls?.length == 0 && (
								<p className="text-danger">Required!</p>
							)}
						</div>
						{controls?.map((control: any, controlIndex: number) => (
							<Tab
								className="w-100 border rounded-0 p-3 border-1 d-flex ps-5 opacity-50 my-1 text-start gap-3 fs-6 fw-semibold align-items-center justify-content-between cursor-default"
								selectedClassName="bg-light opacity-100"
								key={`kontrol-${control.sort}`}
							>
								<small className="d-flex flex-center">
									<div
										className={
											' badge badge-success rounded-circle d-flex flex-center me-3'
										}
										style={{
											height: '25px',
											width: '25px',
											aspectRatio: '1/1',
										}}
									>
										{controlIndex + 1}
									</div>
									<CkEditor
										value={control.deskripsi}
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
													id: control?.id,
													parentIds: {
														processId,
														riskId,
													},
													name: 'Control',
													data: control,
													handler:
														updateProgramControl,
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
												deleteProgramControl(
													control.id,
													{
														processId,
														riskId,
													}
												)
											}
										>
											Delete
										</li>
									</ul>
								</div>
							</Tab>
						))}
						<button
							className={
								'btn btn-sm btn-light h-35px d-flex flex-center text-dark w-100 rounded-0 my-3'
							}
							type="button"
							data-bs-toggle="modal"
							data-bs-target="#modalProcess"
							onClick={() =>
								setModalOption({
									id: riskId,
									parentIds: { processId, riskId },
									name: 'Control',
									data: null,
									handler: createProgramControl,
								})
							}
						>
							<i className="bi bi-plus-circle-fill fs-6 text-success" />
							Add Control
						</button>
					</TabList>
				</div>

				<div className="col-lg-7 d-flex flex-column justify-content-start align-items-start ps-3">
					{controls?.map((control: any) => (
						<TabPanel
							key={`kontrol-${control.sort}`}
							className={'w-100'}
						>
							<TabProcedure
								procedures={control.prosedur}
								processId={processId}
								riskId={riskId}
								controlId={control.id}
								createProgramProcedure={createProgramProcedure}
								updateProgramProcedure={updateProgramProcedure}
								deleteProgramProcedure={deleteProgramProcedure}
								setModalOption={setModalOption}
							/>
						</TabPanel>
					))}
				</div>
			</div>
		</Tabs>
	);
};

export default TabControl;
