import React from 'react';
import { Link } from 'react-router-dom';
import CkEditor from '../../../../Helper/CkEditor/CkEditor';
import TabControl from '../control/TabControl';

interface Props {
	risk: any;
	indexRisk: number;
	isLeader: boolean;
	isApproval: boolean;
	approvalStatus?: string | null;
	pegawaiId: string;
	// approvalKKAStatus: string | null;
}

const AccordionRisk: React.FC<Props> = ({
	risk,
	indexRisk,
	isLeader,
	isApproval,
	approvalStatus,
	pegawaiId,
	// approvalKKAStatus,
}) => {
	return (
		<>
			<div className="accordion-item rounded-0">
				<h2
					className="accordion-header d-flex"
					id={`risk_header_${risk.id}`}
				>
					<button
						className="w-100 accordion-button collapsed btn py-3 pe-5 btn-sm rounded-0"
						type="button"
						data-bs-toggle="collapse"
						data-bs-target={`#risk_body_${risk?.id}`}
						aria-expanded="false"
						aria-controls={`risk_body_${risk?.id}`}
					>
						<div
							className={
								'border-end text-end w-50px h-100 m-0 d-flex align-items-center justify-content-end pe-3'
							}
						>
							{indexRisk + 1}
						</div>
						<div
							className={
								'border border-0 w-100 h-100 m-0 d-flex align-items-center ps-3'
							}
						>
							<CkEditor
								value={risk.deskripsi}
								isDisable
								fitContent
							/>
						</div>
					</button>
				</h2>
				<div
					id={`risk_body_${risk?.id}`}
					className="accordion-collapse collapse show"
					aria-labelledby={`risk${risk?.id}`}
					data-bs-parent={`proses-${risk?.id}`}
				>
					<div className="accordion-body py-4">
						<TabControl
							controls={risk.control}
							riskId={risk.id}
							isLeader={isLeader}
							isApproval={isApproval}
							approvalStatus={approvalStatus}
							pegawaiId={pegawaiId}
							// approvalKKAStatus={approvalKKAStatus}
						/>
					</div>
				</div>
			</div>
		</>
	);
};

export default AccordionRisk;
