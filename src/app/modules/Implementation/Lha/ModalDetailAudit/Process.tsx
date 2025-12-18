import React, { useState } from 'react';
import AddRiskBar from '.';
import CkEditor from '../../../Helper/CkEditor/CkEditor';
import AccordionRisk from './resiko/AccordionRisk';

interface Props {
	process: ProcessType;
	preparation?: any;
	indexKey: number;
	isLeader?: boolean;
	isApproval?: boolean;
	approvalStatus?: string | null;
	approvalKKAStatus?: string | null;
}

const AccordionProcess: React.FC<Props> = ({
	process,
	indexKey,
	isLeader = false,
	isApproval = false,
	approvalStatus,
	approvalKKAStatus,
}) => {
	return (
		<>
			<div className="accordion-item rounded-0">
				<h2
					className="accordion-header d-flex"
					id={`proses_header_${process?.prosesId}`}
				>
					<button
						className="w-100 accordion-button collapsed btn py-3 pe-5 btn-sm rounded-0"
						type="button"
						data-bs-toggle="collapse"
						data-bs-target={`#proses_body_${process?.prosesId}`}
						aria-expanded="false"
						aria-controls={`proses_body_${process?.prosesId}`}
					>
						<div className="d-flex justify-content-between">
							<div className="pe-5">{indexKey + 1}. </div>
							<div className="w-100">
								<div className="row pb-5">
									<CkEditor
										value={process.deskripsi}
										isDisable={true}
										fitContent={true}
									/>
								</div>
								<div className="d-flex gap-6 fw-semibold">
									<div className="gap-3">
										<label className="form-label-sm text-muted pe-3">
											Auditor
										</label>
										<p className="m-0">
											{process?.pegawaiName}
										</p>
									</div>
									<div className="gap-3">
										<label className="form-label-sm text-muted pe-3">
											Auditee
										</label>
										<p className="m-0">
											{process?.auditeName}
										</p>
									</div>
								</div>
							</div>
						</div>
					</button>
				</h2>
				<div
					id={`proses_body_${process?.prosesId}`}
					className="accordion-collapse collapse show pe-0 pb-0"
					aria-labelledby={`proses_header_${process?.prosesId}`}
					data-bs-parent="#kt_accordion_1"
				>
					<div className="accordion-body py-4 px-10 pe-0">
						<div className="w-100 d-flex align-items-center justify-content-between mb-4 pe-13">
							<span className="fs-4 fw-bold">Risk</span>
						</div>
						<div
							className="accordion mt-0"
							id={`proses-${process?.prosesId}`}
						>
							{process?.resiko?.map(
								(risk: any, index: number) => {
									return (
										<AccordionRisk
											key={index}
											risk={risk}
											indexRisk={index}
											isLeader={isLeader}
											isApproval={isApproval}
											pegawaiId={
												process.pegawaiId as string
											}
											approvalStatus={approvalStatus}
										/>
									);
								}
							)}
							{process?.resiko?.length === 0 && (
								<p className="px-7 mb-0">No data available</p>
							)}
						</div>
					</div>
				</div>
			</div>
		</>
	);
};

export default AccordionProcess;
