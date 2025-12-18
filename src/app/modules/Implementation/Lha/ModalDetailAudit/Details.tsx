import React, { useState } from 'react';
import AddRiskBar from '.';
import CkEditor from '../../../Helper/CkEditor/CkEditor';
import AccordionRisk from './resiko/AccordionRisk';

interface Props {
	process: ProcessType;
	preparation?: any;
	// indexKey: number;
	isLeader?: boolean;
	isApproval?: boolean;
	approvalStatus?: string | null;
	approvalKKAStatus?: string | null;
}

const Details: React.FC<Props> = ({
	process,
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
						<div className="row col-lg-12 d-flex align-items-center pt-3">
							<p className="col-3 fw-semibold text-muted">
								Goals
							</p>
							<CkEditor
								value={process ? process.tujuan : ''}
								isDisable
								fitContent
							/>
						</div>
					</div>
					<div className="col-6">
						<div className="row d-flex align-items-center pt-3">
							<p className="fw-semibold text-muted">
								Prelimenary
							</p>
							<CkEditor
								value={process ? process.pendahuluan : ''}
								isDisable
								fitContent
							/>
						</div>
					</div>
					<div className="col-6">
						<div className="row d-flex align-items-center pt-3">
							<p className="fw-semibold text-muted">Criteria</p>
							<CkEditor
								value={process ? process.kriteria : ''}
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
