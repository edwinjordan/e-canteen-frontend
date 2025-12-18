import React, { useEffect, useState } from 'react';
import ApproverListItem from './ApproverListItem';
type Props = {
	data?: { data: Approver[] };
	isLoading?: boolean;
};

const ModalApproverList: React.FC<Props> = ({ data, isLoading = true }) => {
	const approverData = data?.data || [];
	return (
		<div className="modal fade" tabIndex={-1} id="approver">
			<div className="modal-dialog modal-lg modal-dialog-centered ">
				<div className="modal-content h-500px">
					<div className="modal-header d-flex justify-content-between">
						<h3 className="modal-title">
							<i className="fi fi-rs-time-past fs-6 me-2" />
							<span>Approver List</span>
						</h3>
						<div
							className="btn btn-icon btn-sm btn-active-light-primary ms-2"
							data-bs-dismiss="modal"
							aria-label="Close"
						>
							<i className="fi fi-rs-cross fs-6" />
						</div>
					</div>
					<div className="modal-body py-2 mx-3 overflow-auto">
						<div className="card-body pt-5 ">
							{approverData.length > 0 ? (
								!isLoading &&
								approverData.map(
									(approver: Approver, key: number) => {
										return (
											<ApproverListItem
												key={key}
												index={key}
												statusName={approver.statusName}
												date={approver.date}
												time={approver.time}
												penyetuju={approver.penyetuju}
												position={approver.position}
											/>
										);
									}
								)
							) : (
								<h4 className="text-center text-muted">
									No data available.
								</h4>
							)}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ModalApproverList;
