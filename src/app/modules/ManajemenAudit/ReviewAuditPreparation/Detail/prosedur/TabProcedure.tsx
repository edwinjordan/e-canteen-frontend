import React from 'react';
import CkEditor from '../../../../Helper/CkEditor/CkEditor';
import './index.scss';

interface Props {
	procedures: any;
	controlId: string;
	isLeader: boolean;
	isApproval: boolean;
	pegawaiId: string;
	approvalStatus?: string | null;
	approvalKKAStatus?: string | null;
}

const TabProcedure: React.FC<Props> = ({
	procedures,
	isLeader,
	isApproval,
	pegawaiId,
	approvalStatus,
	approvalKKAStatus,
}) => {
	return (
		<div className="w-100">
			<span className="fs-5 fw-bold">Procedur</span>
			{procedures?.map((procedure: any, procedureIndex: number) => (
				<div className="row" key={`procedure-${procedureIndex}`}>
					<div className="mt-3 min-h-40px d-flex align-items-center px-5 gap-3 fw-semibold col-12">
						<small className="d-flex flex-center">
							<div
								className={
									'badge badge-success rounded-circle d-flex flex-center align-self-start me-3'
								}
								style={{
									height: 25,
									width: 25,
									aspectRatio: '1/1',
								}}
							>
								{procedureIndex + 1}
							</div>
						</small>
						<CkEditor
							value={procedure.deskripsi}
							fitContent
							isDisable
						/>
					</div>
				</div>
			))}
		</div>
	);
};

export default TabProcedure;
