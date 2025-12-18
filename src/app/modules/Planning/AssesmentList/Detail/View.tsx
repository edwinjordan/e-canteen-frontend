import React from 'react';
import NoData from '../../../Helper/404/NoData';
import LoaderDetailRiskAssessment from '../../../Helper/LoaderComponents/LoaderDetailRiskAssessment';

type Props = {
	unitAudite: any;
	riskAssessment: any;
	isLoading: boolean;
	navigateTo: any;
};
function colorize(lvName: string) {
	switch (lvName) {
		case 'Very Low':
			return 'badge-light-success';
		case 'Low':
			return 'badge-light-success';
		case 'Medium':
			return 'badge-light-warning';
		case 'High':
			return 'badge-light-danger';
		default:
			return 'badge-light-warning';
	}
}

const View = ({ unitAudite, riskAssessment, navigateTo, isLoading }: Props) =>
	isLoading ? (
		<LoaderDetailRiskAssessment />
	) : unitAudite !== null ? (
		<div className="container-fluid">
			<div className="row">
				<div className="col-lg-12">
					<div className="card">
						<div className="card-header d-flex align-items-center">
							<h4 className="">
								<i
									className="fi fi-rs-clipboard-list fs-6 pe-2"
									style={{ color: '#133C69' }}
								/>
								{unitAudite.auditeName}
							</h4>
						</div>
						<div className="card-body px-0">
							<div className="row h-100px text-center px-0 mx-1">
								<div className="col-lg-3 border border-1 p-5">
									<h5>Unit Name</h5>
									{unitAudite.auditeName}
								</div>
								<div className="col-lg-3 border border-1 p-5">
									<h5>Period</h5>
									{unitAudite.tahun}
								</div>
								<div className="col-lg-3 border border-1 p-5">
									<h5>Previous Audit</h5>
									{unitAudite.auditeAuditLast
										? unitAudite.auditeAuditLast
										: '-'}
								</div>
								<div className="col-lg-3 border border-1 p-5">
									<h5>Next Audit</h5>
									{unitAudite.auditeAuditNow
										? unitAudite.auditeAuditNow
										: '-'}
								</div>
							</div>
							<div className="row my-5">
								<div className="col-lg-12 px-">
									<h5 className="ms-5">Risk Assesment : </h5>
									<table className="table border border-1 my-5">
										<thead>
											<tr className="border border-1 text-center">
												<th className="w-50px">No.</th>
												<th className="w-150px">
													Criteria
												</th>
												<th className="w-100px">
													Evaluation
												</th>
												<th className="w-100px">
													Risk(%)
												</th>
												<th className="w-100px">
													Total
												</th>
												<th className="w-250px">
													Notes
												</th>
											</tr>
										</thead>
										<tbody>
											{unitAudite?.detail?.map(
												(detail: any, num: number) => (
													<tr
														className="border border-1 text-center"
														key={detail.id}
													>
														<td>{num + 1}</td>
														<td>
															{
																detail.kriteriaName
															}
														</td>
														<td>{detail.nilai}</td>
														<td>{detail.bobot}</td>
														<td>
															{(
																(parseInt(
																	detail.nilai
																) *
																	parseInt(
																		detail.bobot
																	)) /
																100
															).toFixed(1)}
														</td>
														<td>
															{detail?.keterangan}
														</td>
													</tr>
												)
											)}
										</tbody>
										<tfoot>
											<tr>
												<td></td>
											</tr>
										</tfoot>
									</table>
									<div className="container">
										<div className="row align-items-center text-center mx-1">
											<div className="col-lg-4">
												<h5>Total Risk Resiko</h5>
											</div>
											<div className="col-lg-1 ms-5">
												<h5>{unitAudite.nilai}</h5>
											</div>
											<div className="col-lg-1">
												<span
													className={`badge ${colorize(
														unitAudite.lvName
													)} `}
												>
													{unitAudite.lvName}
												</span>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
						<div className="card-footer">
							<button
								onClick={() => navigateTo(-1)}
								className="btn btn-sm btn-outline btn-outline-danger float-end me-5 w-100px"
							>
								Back
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	) : (
		<div>
			<NoData message="Data Risk Assessment Not Found" />
		</div>
	);

export default View;
