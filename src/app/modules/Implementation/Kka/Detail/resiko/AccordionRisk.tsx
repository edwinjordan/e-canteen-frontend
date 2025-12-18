import React from 'react';
import { Link } from 'react-router-dom';
import TabControl from '../control/TabControl';
import { isEncoded } from '../../../../Helper/CkEditor/CheckIsEncode';
import { Base64 } from 'js-base64';

interface Props {
	risk: any;
	indexRisk: number;
	isLeader: boolean;
	isApproval: boolean;
	isAuditor: boolean;
	approvalStatus?: string | null;
	pegawaiId: string;
	approvalKKAStatus: string | null;
	approvalKKAStatusName: string | null;
	setAction: (action: string) => void;
	buttonModalReff: any
	rejectedList: number[]
	approvalValues: {}
	setModalId: number
	handleReject: (isRejected: string, id: number, pegawaiId: string) => void
	setMessageList: any
}

const AccordionRisk: React.FC<Props> = ({
	risk,
	indexRisk,
	isLeader,
	isApproval,
	isAuditor,
	approvalStatus,
	pegawaiId,
	approvalKKAStatus,
	approvalKKAStatusName,
	setAction,
	buttonModalReff,
	rejectedList,
	approvalValues,
	setModalId,
	handleReject,
	setMessageList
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
							dangerouslySetInnerHTML={
								isEncoded(`${risk?.deskripsi}`) ?
									{ __html: Base64.decode(`${risk?.deskripsi}`) } :
									{ __html: `${risk?.deskripsi}` }
							}
						>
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
							isAuditor={isAuditor}
							approvalStatus={approvalStatus}
							pegawaiId={pegawaiId}
							approvalKKAStatus={approvalKKAStatus}
							approvalKKAStatusName={approvalKKAStatusName}
							setAction={setAction}
							buttonModalReff={buttonModalReff}
							rejectedList={rejectedList}
							approvalValues={approvalValues}
							setModalId={setModalId}
							handleReject={handleReject}
							setMessageList={setMessageList}
						/>
					</div>
				</div>
			</div>
		</>
	);
};

export default AccordionRisk;
