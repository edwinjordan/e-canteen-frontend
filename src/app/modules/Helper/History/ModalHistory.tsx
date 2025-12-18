import React, { useEffect, useState } from 'react';
import HistoryItem from './HistoryItem';
type Props = {
	data?: { data: History[] };
	isLoading?: boolean;
};

const ModalHistory: React.FC<Props> = ({ data, isLoading = true }) => {
	const historyData = data?.data || [];
	return (
		<div className="modal fade" tabIndex={-1} id="history">
			<div className="modal-dialog modal-lg modal-dialog-centered ">
				<div className="modal-content h-500px">
					<div className="modal-header d-flex justify-content-between">
						<h3 className="modal-title">
							<i className="fi fi-rs-time-past fs-6 me-2" />
							<span>Approval History</span>
						</h3>
						<div
							className="btn btn-icon btn-sm btn-active-light-primary ms-2"
							data-bs-dismiss="modal"
							aria-label="Close"
						>
							<i className="fi fi-rs-cross fs-6" />
						</div>
					</div>
					<div className="modal-body ps-0 mx-3 overflow-auto">
						<div className="card-body pt-5 ">
							{historyData.length > 0 ? (
								!isLoading &&
								historyData.map((history: History) => {
									return (
										<HistoryItem
											category={history.category}
											key={history.id}
											type={history.type}
											date={history.date}
											time={history.time}
											name={history.name}
											message={history.message}
											penyetuju={history?.penyetuju}
											pegawai={history?.pegawai}
											pegawaiPp={history?.pegawaiPp}
										/>
									);
								})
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

export default ModalHistory;
