import React from 'react';
import TableDetail from './TableDetail';
import Team from './Team';
import Process from './Process';
import { useNavigate } from 'react-router-dom';
import ModalHistory from '../../../Helper/History/ModalHistory';
import LoaderFormDetail from '../../../Helper/LoaderComponents/LoaderFormDetail';
import ModalApproverList from '../../../Helper/ApproverList/ModalApproverList';

type Props = {
	dataAuditReal: AuditReal;
	auditors: TeamAndMember[];
	approveHandler: (e: any) => void;
	rejectHandler: (e: any) => void;
	proses: any;
	isLoading: boolean;
	historiesData?: { data: History[] };
	historiesDataLoading?: boolean;
	approverData?: { data: Approver[] };
	approverDataLoading?: boolean;
};

const View = ({
	dataAuditReal,
	approveHandler,
	auditors,
	rejectHandler,
	proses,
	isLoading,
	historiesData,
	historiesDataLoading,
	approverData,
	approverDataLoading,
}: Props) => {
	const navigateTo = useNavigate();
	return (
		<React.Fragment>
			<div className="container-fluid px-0">
				<div className="row">
					<div className="col-12">
						{isLoading ? (
							<LoaderFormDetail />
						) : (
							<div className="card">
								<div className="card-header d-flex align-items-center px-5">
									<h4>
										<button
											onClick={() => navigateTo(-1)}
											className="btn btn-icon btn-sm btn-outline btn-outline-primary me-5"
										>
											<i className="bi bi-chevron-left"></i>
										</button>
										Detail Audit Preparation
									</h4>
								</div>
								<div className="card-body p-0">
									<TableDetail data={dataAuditReal} />
									<Team
										audit={dataAuditReal}
										auditors={auditors}
									/>
									<h5 className="py-5 px-5 mb-0 border border-top-0 border-bottom-0 border-left-0 border-right-0">
										Proses
									</h5>
									<div
										className="accordion"
										id="kt_accordion_1"
									>
										{proses?.proses?.map(
											(
												itemProses: ProcessType,
												indexProses: number
											) => {
												return (
													<Process
														key={indexProses}
														process={itemProses}
														indexKey={indexProses}
													/>
												);
											}
										)}
									</div>
								</div>
								<div className="card-footer py-5">
									<div className="col-12 d-flex justify-content-end align-items-center gap-3">
										<button
											className="btn btn-sm btn-outline btn-primary btn-outline-primary"
											data-bs-toggle="modal"
											data-bs-target="#approver"
										>
											<span className="pt-2">
												<i className="fi fi-rs-time-past" />
												Approver List
											</span>
										</button>
										<button
											className="btn btn-sm btn-outline btn-primary btn-outline-primary"
											data-bs-toggle="modal"
											data-bs-target="#history"
										>
											<span className="pt-2">
												<i className="fi fi-rs-time-past" />
												History
											</span>
										</button>
									</div>
								</div>
							</div>
						)}
					</div>
				</div>
			</div>
			<ModalApproverList
				data={approverData}
				isLoading={approverDataLoading}
			/>
			<ModalHistory
				data={historiesData}
				isLoading={historiesDataLoading}
			/>
		</React.Fragment>
	);
};

export default View;
