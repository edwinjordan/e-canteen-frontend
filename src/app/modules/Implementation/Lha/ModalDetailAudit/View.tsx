import React from 'react';
import TableDetail from './TableDetail';
import Team from './Team';
import Process from './Process';
import LoaderFormDetail from '../../../Helper/LoaderComponents/LoaderFormDetail';
import { useNavigate } from 'react-router-dom';
import Details from './Details';

type Props = {
	dataAuditReal: any;
	auditors: any;
	proses: any;
	isLoading: boolean;
};

const View = ({ dataAuditReal, auditors, proses, isLoading }: Props) => {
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
									<h4>Detail Audit Preparation</h4>
									<div
										className="float-end btn btn-icon btn-sm btn-active-light-primary ms-2"
										data-bs-dismiss="modal"
										aria-label="Close"
									>
										<i className="fi fi-rs-cross fs-6" />
									</div>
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
											// indexKey={indexProses}
										/>
									</div>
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
							</div>
						)}
					</div>
				</div>
			</div>
		</React.Fragment>
	);
};

export default View;
