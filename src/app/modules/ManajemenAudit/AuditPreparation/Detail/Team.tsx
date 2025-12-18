import React from 'react';
import CkEditor from '../../../Helper/CkEditor/CkEditor';

type Props = {
	audit?: any;
	auditors?: Array<TeamAndMember>;
};

const Team: React.FC<Props> = ({ audit, auditors }) => {
	return (
		<>
			<h5 className="py-5 px-5 border border-top-0 border-left-0 border-right-0">
				Audit Details
			</h5>
			<div className="col-12 mb-5">
				<div className="row px-10 min-h-80px d-flex align-items-center border border-top-0 border-left-0 border-right-0">
					<div className="col-12">
						<div className="row col-lg-8 d-flex align-items-center pt-3">
							<p className="col-3 fw-semibold text-muted">
								Audit Name
							</p>
							<p className="fw-semibold">{audit.auditeName}</p>
						</div>
					</div>
					<div className="col-12">
						<div className="row col-lg-8 d-flex align-items-center pt-3">
							<p className="col-3 fw-semibold text-muted">
								Inspection Scope
							</p>
							<CkEditor
								value={audit.lingkup}
								isDisable
								fitContent
							/>
						</div>
					</div>
				</div>
			</div>
			<h5 className="py-5 px-5 border border-top-0 border-left-0 border-right-0">
				Team & Authority
			</h5>
			<div className="gap-8 px-10 min-h-80px d-flex align-items-center border border-top-0 border-left-0 border-right-0">
				<div>
					<div className="d-flex align-items-center gap-6 pt-3 offset-0">
						<p className="m-0 fw-semibold text-muted">
							Team Leader
						</p>
						<div className="m-0 fw-semibold">
							{audit?.teamLeadName}
						</div>
					</div>
				</div>
				<div>
					{auditors
						?.sort(
							(firstAuditor: any, secondAuditor: any) =>
								Number(firstAuditor.sort) -
								Number(secondAuditor.sort)
						)
						?.map((item: any, index: number) => {
							if (item?.sort != 0) {
								return (
									<div
										key={index}
										className={
											item?.sort > 2
												? `d-flex align-items-center pt-3 gap-6 offset-4`
												: `d-flex align-items-center pt-3 gap-6 offset-0`
										}
									>
										<p className="m-0 fw-semibold text-muted">
											Team Member {index}
										</p>
										<div className="fw-semibold">
											{item?.pegawaiName}
										</div>
									</div>
								);
							}
						})}
				</div>
			</div>
		</>
	);
};

export default Team;
