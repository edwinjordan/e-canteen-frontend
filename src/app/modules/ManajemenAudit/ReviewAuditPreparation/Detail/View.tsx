import React from 'react';
import TableDetail from './TableDetail';
import Team from './Team';
import Process from './Process';
import StickyNavApproval from './StickyNavApproval';
import ModalConfirmation from '../../../Helper/Modal/ModalConfirmation';
import LoaderFormDetail from '../../../Helper/LoaderComponents/LoaderFormDetail';
import { useNavigate } from 'react-router-dom';
import ModalHistory from '../../../Helper/History/ModalHistory';
import Details from './Details';

type Props = {
	dataAuditReal: any;
	auditors: any;
	approveHandler: (e: any) => void;
	rejectHandler: (e: any) => void;
	proses: any;
	isLoading: boolean;
	historiesData?: any;
	historiesDataLoading?: boolean;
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
											onClick={() =>
												navigateTo(
													'/audit-management/review-preparation'
												)
											}
											className="btn btn-icon btn-sm btn-outline btn-outline-primary me-5"
										>
											<i className="bi bi-chevron-left fs-6" />
										</button>
										Detail Audit Preparation
									</h4>
								</div>
								<div className="card-body p-0">
									<TableDetail data={dataAuditReal} />
									<div
										className="accordion"
										// id="kt_accordion_1"
									>
										<Details
											// key={indexProses}
											process={proses}
											dataAudit={dataAuditReal}
											auditors={auditors}
											// indexKey={indexProses}
										/>
									</div>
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
									<StickyNavApproval
										review={proses?.isApproval}
									/>
									<ModalConfirmation
										typeModal="discard"
										idModal="discard"
										selectedName={dataAuditReal?.judul}
									/>
									<ModalConfirmation
										typeModal="approve"
										idModal="approve"
										handlerApprove={approveHandler}
										selectedName={dataAuditReal?.judul}
									/>
									<ModalConfirmation
										typeModal="reject"
										idModal="reject"
										handlerReject={rejectHandler}
										selectedName={dataAuditReal?.judul}
										textArea
									/>
								</div>
							</div>
						)}
					</div>
				</div>
			</div>
			<ModalHistory
				data={historiesData}
				isLoading={historiesDataLoading}
			/>
		</React.Fragment>
	);
};

export default View;
