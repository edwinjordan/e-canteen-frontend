import React, { useState } from 'react';
import CkEditor from '../../../Helper/CkEditor/CkEditor';
import Team from './Team';

interface Props {
	process: any;
	preparation?: any;
	// indexKey: number;
	isLeader?: boolean;
	isApproval?: boolean;
	approvalStatus?: string | null;
	approvalKKAStatus?: string | null;
	dataAudit?: any;
	auditors?: Array<TeamAndMember>;
}

const Details: React.FC<Props> = ({
	process,
	dataAudit,
	auditors,
	// indexKey,
	isLeader = false,
	isApproval = false,
	approvalStatus,
	approvalKKAStatus,
}) => {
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
							<p className="fw-semibold">{process?.judul}</p>
						</div>
					</div>
					<div className="col-12">
						<div className="row col-lg-8 d-flex align-items-center pt-3">
							<p className="col-3 fw-semibold text-muted">
								Inspection Scope
							</p>
							<CkEditor
								value={dataAudit?.lingkup}
								isDisable
								fitContent
							/>
						</div>
					</div>
				</div>
			</div>
			<Team audit={dataAudit} auditors={auditors} />
			<h5 className="py-5 px-5 border border-top-0 border-left-0 border-right-0">
				Audit Program
			</h5>
			<div className="col-12 mb-5">
				<div className="row px-10 min-h-80px d-flex border border-top-0 border-left-0 border-right-0">
					<div className="col-12">
						<div className="row col-lg-12 d-flex align-items-center pt-3">
							<div className="col-3 fw-semibold text-muted py-2">
								Goals
							</div>
							<CkEditor
								value={process?.tujuan}
								isDisable
								fitContent
							/>
						</div>
					</div>
					<div className="col-6">
						<div className="row d-flex align-items-center pt-3">
							<div className="fw-semibold text-muted py-2">
								Prelimenary
							</div>
							<CkEditor
								value={process?.pendahuluan}
								isDisable
								fitContent
							/>
						</div>
					</div>
					<div className="col-6">
						<div className="row d-flex align-items-center pt-3">
							<div className="fw-semibold text-muted py-2">
								Criteria
							</div>
							<CkEditor
								value={process?.kriteria}
								isDisable
								fitContent
							/>
						</div>
					</div>
				</div>
			</div>
		</>
	);
};

export default Details;
